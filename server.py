#!/usr/bin/env python3
"""
Anhar Lab local server (GopherLab + JavaLab + PythonLab).

Serves the static site, proxies Go execution/formatting to the official
Go Playground API, runs Java code with the local JDK (javac + java,
JDK 11+), and runs Python code with the local Python 3 interpreter.
No third-party dependencies required.

Usage:
    python3 server.py
    open http://localhost:8000

The site still works as a static learning site without this server, but the
"Jalankan" (run) and "Rapikan" (format) buttons need it.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
GO_COMPILE_URL = "https://go.dev/_/compile"
GO_FMT_URL = "https://go.dev/_/fmt"
MAX_BODY = 128 * 1024
REQUEST_TIMEOUT = 40
JAVA_TIMEOUT = 15
PYTHON_TIMEOUT = 15
MAX_OUTPUT = 64 * 1024


def post_form(url: str, fields: dict[str, str]) -> dict:
    """POST form-urlencoded ke Go Playground API dan kembalikan JSON."""
    data = urllib.parse.urlencode(fields).encode("utf-8")
    request = urllib.request.Request(
        url,
        data=data,
        headers={
            "Content-Type": "application/x-www-form-urlencoded",
            "User-Agent": "AnharLab/1.0 (local learning project)",
        },
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=REQUEST_TIMEOUT) as response:
        return json.loads(response.read().decode("utf-8", errors="replace"))


def find_java() -> str | None:
    """Cari perintah java: JAVA_BIN, JAVA_HOME, lalu PATH."""
    candidates = [os.environ.get("JAVA_BIN")]
    if os.environ.get("JAVA_HOME"):
        candidates.append(os.path.join(os.environ["JAVA_HOME"], "bin", "java"))
    candidates.append(shutil.which("java"))
    for c in candidates:
        if c and os.path.isfile(c) and os.access(c, os.X_OK):
            return c
    return None


_java_info: dict | None = None


def java_info() -> dict:
    """Periksa sekali apakah java bisa dipakai (minimal Java 11 untuk 'java File.java')."""
    global _java_info
    if _java_info is not None:
        return _java_info
    path = find_java()
    info = {"ok": False, "path": path, "version": ""}
    if path:
        try:
            r = subprocess.run([path, "-version"], capture_output=True, text=True, timeout=15)
            text = (r.stderr or r.stdout).strip()
            first = text.splitlines()[0] if text else ""
            m = re.search(r'version "(\d+)', first)
            major = int(m.group(1)) if m else 0
            if major == 1:  # Java 8 dan sebelumnya: "1.8.0"
                major = 8
            info.update(ok=r.returncode == 0 and major >= 11, version=first, major=major)
        except (OSError, subprocess.TimeoutExpired):
            pass
    _java_info = info
    return info


def java_class_name(code: str) -> str:
    """Nama file harus sama dengan nama public class; default Main."""
    m = re.search(r"\bpublic\s+(?:final\s+|abstract\s+)*class\s+([A-Za-z_$][\w$]*)", code)
    if m:
        return m.group(1)
    m = re.search(r"\bclass\s+([A-Za-z_$][\w$]*)", code)
    return m.group(1) if m else "Main"


def java_main_class(code: str) -> str:
    """Class yang berisi method main: class terakhir yang dideklarasikan sebelum main."""
    m = re.search(r"\bstatic\s+void\s+main\s*\(", code)
    if m:
        names = re.findall(r"\bclass\s+([A-Za-z_$][\w$]*)", code[: m.start()])
        if names:
            return names[-1]
    return java_class_name(code)


def _decode(out) -> str:
    if out is None:
        return ""
    if isinstance(out, bytes):
        return out.decode("utf-8", "replace")
    return out


def find_python() -> str | None:
    """Cari interpreter Python 3: PYTHON_BIN, venv/ANHARLAB_PYTHON_HOME, lalu PATH."""
    candidates = [os.environ.get("PYTHON_BIN")]
    for var in ("ANHARLAB_PYTHON_HOME", "PYTHON_HOME"):
        home = os.environ.get(var)
        if home:
            candidates.extend([
                os.path.join(home, "bin", "python3"),
                os.path.join(home, "bin", "python"),
                os.path.join(home, "python.exe"),
                os.path.join(home, "Scripts", "python.exe"),
            ])
    candidates.extend([sys.executable, shutil.which("python3"), shutil.which("python")])
    for candidate in candidates:
        if candidate and os.path.isfile(candidate) and os.access(candidate, os.X_OK):
            return candidate
    return None


_python_info: dict | None = None


def python_info() -> dict:
    """Periksa sekali apakah Python 3 bisa dipakai (minimal 3.8)."""
    global _python_info
    if _python_info is not None:
        return _python_info
    path = find_python()
    info = {"ok": False, "path": path, "version": "", "major": 0, "minor": 0}
    if path:
        try:
            r = subprocess.run([path, "--version"], capture_output=True, text=True, timeout=10)
            text = (r.stdout or r.stderr).strip()
            m = re.search(r"Python\s+(\d+)\.(\d+)(?:\.(\d+))?", text)
            if m:
                major, minor = int(m.group(1)), int(m.group(2))
                info.update(
                    ok=r.returncode == 0 and (major > 3 or (major == 3 and minor >= 8)),
                    version=f"Python {m.group(0).split()[-1]}",
                    major=major,
                    minor=minor,
                )
        except (OSError, subprocess.TimeoutExpired):
            pass
    _python_info = info
    return info


def run_python(code: str, stdin: str = "") -> dict:
    info = python_info()
    if not info["ok"]:
        return {"ok": False, "error": "Python 3 (minimal 3.8) tidak ditemukan di komputer ini."}
    python = info["path"]
    with tempfile.TemporaryDirectory(prefix="anharlab-python-") as tmp:
        src = os.path.join(tmp, "main.py")
        with open(src, "w", encoding="utf-8") as fh:
            fh.write(code)
        try:
            r = subprocess.run(
                [python, "-I", "-B", "-X", "utf8", src],
                input=stdin,
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=PYTHON_TIMEOUT,
                cwd=tmp,
            )
        except subprocess.TimeoutExpired as exc:
            return {
                "ok": False,
                "stdout": _decode(exc.stdout)[:MAX_OUTPUT],
                "stderr": "",
                "errors": f"Program dihentikan: lebih dari {PYTHON_TIMEOUT} detik. "
                          "Cek perulangan tanpa akhir atau input() yang menunggu ketikan.",
                "exit": None,
            }
        stdout = (r.stdout or "")[:MAX_OUTPUT]
        stderr = (r.stderr or "")[:MAX_OUTPUT].replace(tmp + os.sep, "").replace(tmp, "main.py")
        if r.returncode != 0:
            message = stderr.strip() or f"Program keluar dengan kode {r.returncode}."
            return {
                "ok": False,
                "stdout": stdout,
                "stderr": "",
                "errors": message,
                "exit": r.returncode,
            }
        return {
            "ok": True,
            "stdout": stdout,
            "stderr": stderr,
            "errors": "",
            "exit": 0,
        }


def run_java(code: str, stdin: str = "") -> dict:
    info = java_info()
    if not info["ok"]:
        return {"ok": False, "error": "Java (JDK 11+) tidak ditemukan di komputer ini."}
    java = info["path"]
    javac = os.path.join(os.path.dirname(java), "javac")
    if not os.path.isfile(javac):
        javac = shutil.which("javac") or ""
    name = java_class_name(code)
    with tempfile.TemporaryDirectory(prefix="anharlab-java-") as tmp:
        src = os.path.join(tmp, name + ".java")
        with open(src, "w", encoding="utf-8") as fh:
            fh.write(code)
        jflags = ["-Xmx256m", "-XX:+UseSerialGC", "-XX:TieredStopAtLevel=1",
                  "-Dfile.encoding=UTF-8", "-Dstdout.encoding=UTF-8", "-Dstderr.encoding=UTF-8",
                  "-Duser.language=en", "-Duser.country=US"]
        if javac:
            # 1) kompilasi; 2) jalankan class yang punya main.
            try:
                c = subprocess.run(
                    [javac, "-encoding", "UTF-8", "-J-XX:TieredStopAtLevel=1", "-J-Duser.language=en",
                     "-d", tmp, src],
                    capture_output=True, text=True, encoding="utf-8", errors="replace",
                    timeout=JAVA_TIMEOUT * 2, cwd=tmp,
                )
            except subprocess.TimeoutExpired:
                return {"ok": False, "stdout": "", "stderr": "", "errors": "Kompilasi terlalu lama."}
            if c.returncode != 0:
                errs = (c.stderr or c.stdout).replace(tmp + os.sep, "")
                return {"ok": False, "stdout": "", "stderr": "", "errors": errs[:MAX_OUTPUT], "exit": c.returncode}
            cmd = [java, *jflags, "-cp", tmp, java_main_class(code)]
        else:
            cmd = [java, *jflags, src]
        try:
            r = subprocess.run(
                cmd, input=stdin, capture_output=True, text=True, encoding="utf-8",
                errors="replace", timeout=JAVA_TIMEOUT, cwd=tmp,
            )
        except subprocess.TimeoutExpired as exc:
            return {
                "ok": False, "stdout": _decode(exc.stdout)[:MAX_OUTPUT], "stderr": "",
                "errors": f"Program dihentikan: lebih dari {JAVA_TIMEOUT} detik. "
                          "Cek perulangan tanpa akhir atau Scanner yang menunggu input.",
            }
        stdout = r.stdout[:MAX_OUTPUT]
        stderr = r.stderr[:MAX_OUTPUT].replace(tmp + os.sep, "")
        compile_failed = r.returncode != 0 and "error: compilation failed" in stderr
        return {
            "ok": r.returncode == 0,
            "stdout": stdout,
            "stderr": "" if compile_failed else stderr,
            "errors": stderr if compile_failed else "",
            "exit": r.returncode,
        }


class GopherLabHandler(SimpleHTTPRequestHandler):
    server_version = "GopherLab/1.0"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def log_message(self, fmt: str, *args) -> None:
        if "/api/" in (args[0] if args else ""):
            sys.stderr.write("[gopherlab] %s\n" % (fmt % args))
        elif self.command != "GET":
            sys.stderr.write("[gopherlab] %s\n" % (fmt % args))

    def send_json(self, payload: dict, status: int = 200) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json(self) -> dict | None:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.send_json({"ok": False, "error": "Content-Length tidak valid."}, 400)
            return None

        if length <= 0:
            self.send_json({"ok": False, "error": "Body kosong."}, 400)
            return None
        if length > MAX_BODY:
            self.send_json({"ok": False, "error": "Kode terlalu besar (maksimal 128 KB)."}, 413)
            return None

        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self.send_json({"ok": False, "error": "JSON tidak valid."}, 400)
            return None

        if not isinstance(data, dict):
            self.send_json({"ok": False, "error": "Format request tidak valid."}, 400)
            return None
        return data

    def do_GET(self) -> None:
        path = urllib.parse.urlparse(self.path).path
        if path == "/api/health":
            self.send_json(
                {
                    "ok": True,
                    "service": "gopherlab-runner",
                    "compile": "go.dev playground",
                }
            )
            return
        if path == "/api/java/health":
            info = java_info()
            self.send_json({"ok": info["ok"], "service": "anharlab-java", "version": info["version"]})
            return
        if path == "/api/python/health":
            info = python_info()
            self.send_json({"ok": info["ok"], "service": "anharlab-python", "version": info["version"]})
            return
        if path == "/api/version":
            self.send_json({"ok": True, "version": "1.0.0"})
            return
        super().do_GET()

    def do_POST(self) -> None:
        path = urllib.parse.urlparse(self.path).path
        if path == "/api/run":
            self.handle_run()
        elif path == "/api/fmt":
            self.handle_fmt()
        elif path == "/api/java/run":
            self.handle_java_run()
        elif path == "/api/python/run":
            self.handle_python_run()
        else:
            self.send_json({"ok": False, "error": "Endpoint tidak ditemukan."}, 404)

    def handle_run(self) -> None:
        payload = self.read_json()
        if payload is None:
            return

        code = payload.get("code", "")
        if not isinstance(code, str) or not code.strip():
            self.send_json({"ok": False, "error": "Kode tidak boleh kosong."}, 400)
            return
        if len(code.encode("utf-8")) > MAX_BODY:
            self.send_json({"ok": False, "error": "Kode terlalu besar."}, 413)
            return

        try:
            result = post_form(
                GO_COMPILE_URL,
                {"version": "2", "body": code, "withVet": "true"},
            )
        except urllib.error.HTTPError as exc:
            self.send_json(
                {"ok": False, "error": f"Go Playground API menolak request (HTTP {exc.code})."},
                502,
            )
            return
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
            self.send_json(
                {
                    "ok": False,
                    "error": "Tidak bisa menghubungi Go Playground API. Periksa koneksi internet."
                    f" ({type(exc).__name__})",
                },
                502,
            )
            return

        events = result.get("Events") or []
        stdout_parts: list[str] = []
        stderr_parts: list[str] = []
        for event in events:
            if not isinstance(event, dict):
                continue
            message = event.get("Message") or ""
            kind = event.get("Kind") or "stdout"
            if kind == "stderr":
                stderr_parts.append(message)
            else:
                stdout_parts.append(message)

        errors = result.get("Errors") or ""
        vet = result.get("VetErrors") or ""
        response = {
            "ok": not bool(errors),
            "stdout": "".join(stdout_parts),
            "stderr": "".join(stderr_parts),
            "errors": errors,
            "vet": vet,
            "events": events,
        }
        self.send_json(response)

    def handle_java_run(self) -> None:
        payload = self.read_json()
        if payload is None:
            return
        code = payload.get("code", "")
        stdin = payload.get("stdin", "") or ""
        if not isinstance(code, str) or not code.strip():
            self.send_json({"ok": False, "error": "Kode tidak boleh kosong."}, 400)
            return
        if not isinstance(stdin, str):
            stdin = ""
        if len(code.encode("utf-8")) > MAX_BODY:
            self.send_json({"ok": False, "error": "Kode terlalu besar."}, 413)
            return
        result = run_java(code, stdin)
        if result.get("error"):
            self.send_json(result, 503)
            return
        self.send_json(result)

    def handle_python_run(self) -> None:
        payload = self.read_json()
        if payload is None:
            return
        code = payload.get("code", "")
        stdin = payload.get("stdin", "") or ""
        if not isinstance(code, str) or not code.strip():
            self.send_json({"ok": False, "error": "Kode tidak boleh kosong."}, 400)
            return
        if not isinstance(stdin, str):
            stdin = ""
        if len(code.encode("utf-8")) > MAX_BODY:
            self.send_json({"ok": False, "error": "Kode terlalu besar."}, 413)
            return
        result = run_python(code, stdin)
        if result.get("error"):
            self.send_json(result, 503)
            return
        self.send_json(result)

    def handle_fmt(self) -> None:
        payload = self.read_json()
        if payload is None:
            return

        code = payload.get("code", "")
        if not isinstance(code, str) or not code.strip():
            self.send_json({"ok": False, "error": "Kode tidak boleh kosong."}, 400)
            return
        if len(code.encode("utf-8")) > MAX_BODY:
            self.send_json({"ok": False, "error": "Kode terlalu besar."}, 413)
            return

        try:
            result = post_form(GO_FMT_URL, {"body": code})
        except urllib.error.HTTPError as exc:
            self.send_json({"ok": False, "error": f"Formatter API error (HTTP {exc.code})."}, 502)
            return
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
            self.send_json(
                {
                    "ok": False,
                    "error": "Tidak bisa menghubungi formatter Go. Periksa koneksi internet."
                    f" ({type(exc).__name__})",
                },
                502,
            )
            return

        self.send_json(
            {
                "ok": not bool(result.get("Error")),
                "body": result.get("Body") or "",
                "error": result.get("Error") or "",
            }
        )


def main() -> None:
    parser = argparse.ArgumentParser(description="Jalankan GopherLab secara lokal.")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8000")))
    # Runner Java mengeksekusi kode di komputer ini, jadi default hanya localhost.
    parser.add_argument("--host", default="127.0.0.1")
    args = parser.parse_args()

    if not os.path.isfile(os.path.join(ROOT, "index.html")):
        print("index.html tidak ditemukan. Jalankan server.py dari folder proyek.", file=sys.stderr)
        raise SystemExit(1)

    server = ThreadingHTTPServer((args.host, args.port), GopherLabHandler)
    print()
    print("  GopherLab siap ✦")
    print(f"  Buka http://localhost:{args.port}")
    print("  Runner Go: aktif (via Go Playground API)")
    jinfo = java_info()
    print("  Runner Java: " + (f"aktif ({jinfo['version']})" if jinfo["ok"] else "tidak aktif (pasang JDK 11+)"))
    pinfo = python_info()
    print("  Runner Python: " + (f"aktif ({pinfo['version']})" if pinfo["ok"] else "tidak aktif (pasang Python 3)"))
    print("  Tekan Ctrl+C untuk berhenti.")
    print()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nSampai jumpa!")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
