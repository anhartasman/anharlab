// Runner Go lokal untuk aplikasi desktop Anhar Lab.
// Memakai Go SDK yang terpasang di komputer pengguna (PATH / lokasi umum / folder toolchain aplikasi).

use crate::process::run_with_timeout;
use serde_json::{json, Value};
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;
use tauri::{AppHandle, Manager};

const OUTPUT_LIMIT: usize = 64 * 1024;
const GO_RUN_TIMEOUT: Duration = Duration::from_secs(30);
const GO_FMT_TIMEOUT: Duration = Duration::from_secs(10);
const GO_VERSION_TIMEOUT: Duration = Duration::from_secs(6);

fn exe_name(name: &str) -> String {
    if cfg!(windows) {
        format!("{name}.exe")
    } else {
        name.to_string()
    }
}

fn search_path(binary: &str) -> Option<PathBuf> {
    let target = exe_name(binary);
    let paths = std::env::var_os("PATH")?;
    std::env::split_paths(&paths)
        .map(|dir| dir.join(&target))
        .find(|candidate| candidate.is_file())
}

/// Cari executable `go` dari beberapa sumber, berurutan dari yang paling spesifik.
fn locate_go_in(extra_homes: &[PathBuf]) -> Option<PathBuf> {
    let go = exe_name("go");
    let mut candidates: Vec<PathBuf> = Vec::new();

    if let Some(home) = std::env::var_os("ANHARLAB_GO_HOME") {
        candidates.push(PathBuf::from(home).join("bin").join(&go));
    }
    for home in extra_homes {
        candidates.push(home.join("bin").join(&go));
    }

    #[cfg(target_os = "windows")]
    {
        if let Some(pf) = std::env::var_os("ProgramFiles") {
            candidates.push(PathBuf::from(pf).join("Go").join("bin").join(&go));
        }
        if let Some(local) = std::env::var_os("LOCALAPPDATA") {
            candidates.push(PathBuf::from(local).join("Programs").join("Go").join("bin").join(&go));
        }
    }

    #[cfg(not(target_os = "windows"))]
    {
        candidates.push(PathBuf::from("/usr/local/go/bin").join(&go));
        candidates.push(PathBuf::from("/opt/homebrew/bin").join(&go));
        candidates.push(PathBuf::from("/usr/local/bin").join(&go));
        candidates.push(PathBuf::from("/usr/bin").join(&go));
    }

    if let Some(from_path) = search_path("go") {
        candidates.push(from_path);
    }

    candidates.into_iter().find(|path| path.is_file())
}

fn locate_go(app: &AppHandle) -> Option<PathBuf> {
    let mut extra: Vec<PathBuf> = Vec::new();
    if let Ok(dir) = app.path().app_data_dir() {
        extra.push(dir.join("toolchains").join("go"));
    }
    if let Ok(dir) = app.path().resource_dir() {
        extra.push(dir.join("toolchains").join("go"));
    }
    locate_go_in(&extra)
}

fn locate_gofmt(go: &Path) -> Option<PathBuf> {
    if let Some(dir) = go.parent() {
        let candidate = dir.join(exe_name("gofmt"));
        if candidate.is_file() {
            return Some(candidate);
        }
    }
    search_path("gofmt")
}

fn go_version(go: &Path) -> Option<String> {
    let dir = tempfile::tempdir().ok()?;
    let out = run_with_timeout(
        go,
        &["version".to_string()],
        dir.path(),
        None,
        GO_VERSION_TIMEOUT,
        &[("GOTOOLCHAIN", "local")],
        4096,
    );
    if out.error.is_some() {
        return None;
    }
    out.stdout
        .lines()
        .find(|line| !line.trim().is_empty())
        .map(|line| line.trim().to_string())
}

pub fn health(app: &AppHandle) -> Value {
    let Some(go) = locate_go(app) else {
        return json!({
            "ok": false,
            "service": "gopherlab-runner",
            "compile": "local Go toolchain",
            "platform": "desktop",
            "error": "Go SDK belum ditemukan. Pasang Go dari go.dev/dl, lalu buka ulang aplikasi."
        });
    };

    let version = go_version(&go).unwrap_or_else(|| "Go".to_string());
    json!({
        "ok": true,
        "service": "gopherlab-runner",
        "compile": "local Go toolchain",
        "platform": "desktop",
        "version": version
    })
}

fn go_failure(message: &str) -> Value {
    json!({
        "ok": false,
        "stdout": "",
        "stderr": "",
        "errors": message,
        "vet": "",
        "events": []
    })
}

pub fn run(app: &AppHandle, code: &str) -> Value {
    let Some(go) = locate_go(app) else {
        return go_failure(
            "Go SDK belum ditemukan. Pasang Go dari go.dev/dl, lalu buka ulang aplikasi Anhar Lab.",
        );
    };
    run_with_go(&go, code)
}

fn run_with_go(go: &Path, code: &str) -> Value {
    let dir = match tempfile::Builder::new().prefix("anharlab-go-").tempdir() {
        Ok(dir) => dir,
        Err(err) => return go_failure(&format!("Gagal membuat folder sementara: {err}")),
    };

    if let Err(err) = fs::write(dir.path().join("main.go"), code) {
        return go_failure(&format!("Gagal menulis kode ke folder sementara: {err}"));
    }

    let args = vec!["run".to_string(), "main.go".to_string()];
    let out = run_with_timeout(
        go,
        &args,
        dir.path(),
        None,
        GO_RUN_TIMEOUT,
        &[("GOTOOLCHAIN", "local")],
        OUTPUT_LIMIT,
    );

    let mut errors = String::new();
    let stdout = out.stdout;
    let mut stderr = out.stderr;

    if let Some(err) = &out.error {
        errors = format!("Gagal menjalankan Go: {err}");
    } else if out.timed_out {
        errors = "Waktu eksekusi habis (lebih dari 30 detik). Cek perulangan tanpa akhir atau program yang menunggu input."
            .to_string();
    } else if out.exit_code != Some(0) {
        let runtime_error = stderr.contains("panic:")
            || stderr.contains("fatal error:")
            || stderr.contains("goroutine ");
        if !runtime_error && stdout.trim().is_empty() {
            errors = if stderr.trim().is_empty() {
                format!(
                    "Program Go keluar dengan kode {}.",
                    out.exit_code
                        .map(|code| code.to_string())
                        .unwrap_or_else(|| "?".to_string())
                )
            } else {
                std::mem::take(&mut stderr)
            };
        }
    }

    let ok = errors.is_empty()
        && !out.timed_out
        && out.error.is_none()
        && out.exit_code == Some(0);

    let mut events: Vec<Value> = Vec::new();
    if !stdout.is_empty() {
        events.push(json!({ "Kind": "stdout", "Message": stdout.clone() }));
    }
    if !stderr.is_empty() {
        events.push(json!({ "Kind": "stderr", "Message": stderr.clone() }));
    }

    json!({
        "ok": ok,
        "stdout": stdout,
        "stderr": stderr,
        "errors": errors,
        "vet": "",
        "events": events
    })
}

pub fn format(app: &AppHandle, code: &str) -> Value {
    let Some(go) = locate_go(app) else {
        return json!({
            "ok": false,
            "body": "",
            "error": "Go SDK belum ditemukan. Pasang Go dari go.dev/dl, lalu buka ulang aplikasi."
        });
    };

    let Some(gofmt) = locate_gofmt(&go) else {
        return json!({
            "ok": false,
            "body": "",
            "error": "Perintah gofmt tidak ditemukan di samping instalasi Go."
        });
    };
    format_with_gofmt(&gofmt, code)
}

fn format_with_gofmt(gofmt: &Path, code: &str) -> Value {
    let dir = match tempfile::Builder::new().prefix("anharlab-gofmt-").tempdir() {
        Ok(dir) => dir,
        Err(err) => {
            return json!({ "ok": false, "body": "", "error": format!("Gagal membuat folder sementara: {err}") })
        }
    };

    let out = run_with_timeout(
        gofmt,
        &[],
        dir.path(),
        Some(code),
        GO_FMT_TIMEOUT,
        &[],
        OUTPUT_LIMIT,
    );

    if let Some(err) = &out.error {
        return json!({ "ok": false, "body": "", "error": format!("Gagal menjalankan gofmt: {err}") });
    }
    if out.timed_out {
        return json!({ "ok": false, "body": "", "error": "gofmt melebihi batas waktu." });
    }
    if out.exit_code != Some(0) {
        let message = if !out.stderr.trim().is_empty() {
            out.stderr
        } else {
            "Gagal merapikan kode Go.".to_string()
        };
        return json!({ "ok": false, "body": "", "error": message });
    }

    json!({ "ok": true, "body": out.stdout, "error": "" })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn available_go() -> Option<PathBuf> {
        locate_go_in(&[])
    }

    #[test]
    fn runs_go_program_and_returns_output() {
        let Some(go) = available_go() else {
            eprintln!("SKIP: Go SDK tidak tersedia di mesin ini");
            return;
        };
        let code = "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfmt.Println(\"Halo dari Go\")\n}\n";
        let out = run_with_go(&go, code);
        assert_eq!(out["ok"].as_bool(), Some(true), "output: {out}");
        assert_eq!(out["stdout"].as_str(), Some("Halo dari Go\n"));
        assert_eq!(out["errors"].as_str(), Some(""));
        assert_eq!(out["events"].as_array().map(|a| a.len()), Some(1));
    }

    #[test]
    fn compile_error_goes_to_errors_field() {
        let Some(go) = available_go() else {
            eprintln!("SKIP: Go SDK tidak tersedia di mesin ini");
            return;
        };
        let out = run_with_go(&go, "package main\n\nfunc main() {\n\tx := \n}\n");
        assert_eq!(out["ok"].as_bool(), Some(false));
        assert_eq!(out["stdout"].as_str(), Some(""));
        let errors = out["errors"].as_str().unwrap_or("");
        assert!(!errors.is_empty(), "errors harus berisi pesan kompiler: {out}");
    }

    #[test]
    fn runtime_panic_stays_in_stderr() {
        let Some(go) = available_go() else {
            eprintln!("SKIP: Go SDK tidak tersedia di mesin ini");
            return;
        };
        let code = "package main\n\nfunc main() {\n\tpanic(\"boom\")\n}\n";
        let out = run_with_go(&go, code);
        assert_eq!(out["ok"].as_bool(), Some(false));
        assert_eq!(out["errors"].as_str(), Some(""));
        assert!(out["stderr"].as_str().unwrap_or("").contains("panic: boom"));
    }

    #[test]
    fn gofmt_formats_code() {
        let Some(go) = available_go() else {
            eprintln!("SKIP: Go SDK tidak tersedia di mesin ini");
            return;
        };
        let Some(gofmt) = locate_gofmt(&go) else {
            eprintln!("SKIP: gofmt tidak tersedia");
            return;
        };
        let out = format_with_gofmt(&gofmt, "package main\nimport \"fmt\"\nfunc main(){fmt.Println(\"x\")}");
        assert_eq!(out["ok"].as_bool(), Some(true), "output: {out}");
        assert!(out["body"].as_str().unwrap_or("").contains("func main() {"));
    }
}
