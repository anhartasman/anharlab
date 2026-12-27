// Runner Python lokal untuk aplikasi desktop Anhar Lab.
// Memakai Python 3 yang terpasang di komputer pengguna (PATH / lokasi umum / folder toolchain aplikasi).

use crate::process::run_with_timeout;
use serde_json::{json, Value};
use std::collections::HashSet;
use std::fs;
use std::path::{Path, PathBuf};
use std::time::Duration;
use tauri::{AppHandle, Manager};

const OUTPUT_LIMIT: usize = 64 * 1024;
const PYTHON_RUN_TIMEOUT: Duration = Duration::from_secs(15);
const PYTHON_VERSION_TIMEOUT: Duration = Duration::from_secs(8);

fn exe_name(name: &str) -> String {
    if cfg!(windows) {
        format!("{name}.exe")
    } else {
        name.to_string()
    }
}

fn add_candidate(candidates: &mut Vec<PathBuf>, seen: &mut HashSet<PathBuf>, path: PathBuf) {
    if !path.is_file() {
        return;
    }
    let key = fs::canonicalize(&path).unwrap_or_else(|_| path.clone());
    if seen.insert(key) {
        candidates.push(path);
    }
}

fn add_home_candidate(candidates: &mut Vec<PathBuf>, seen: &mut HashSet<PathBuf>, home: &Path) {
    if cfg!(windows) {
        add_candidate(candidates, seen, home.join("bin").join(exe_name("python3")));
        add_candidate(candidates, seen, home.join("bin").join(exe_name("python")));
        add_candidate(candidates, seen, home.join(exe_name("python")));
        add_candidate(candidates, seen, home.join("Scripts").join(exe_name("python")));
    } else {
        add_candidate(candidates, seen, home.join("bin").join("python3"));
        add_candidate(candidates, seen, home.join("bin").join("python"));
    }
}

fn path_dirs() -> Vec<PathBuf> {
    match std::env::var_os("PATH") {
        Some(paths) => std::env::split_paths(&paths).collect(),
        None => Vec::new(),
    }
}

#[cfg(target_os = "windows")]
fn scan_python_windows_dir(candidates: &mut Vec<PathBuf>, seen: &mut HashSet<PathBuf>, parent: &Path) {
    let Ok(entries) = fs::read_dir(parent) else {
        return;
    };
    let mut dirs: Vec<PathBuf> = entries
        .flatten()
        .map(|entry| entry.path())
        .filter(|path| path.is_dir())
        .collect();
    // Versi terbaru (mis. Python313) dicoba lebih dulu.
    dirs.sort();
    dirs.reverse();
    for dir in dirs {
        add_candidate(candidates, seen, dir.join("python.exe"));
        add_candidate(candidates, seen, dir.join("python3.exe"));
    }
}

/// Kumpulkan kandidat executable Python dari env, folder toolchain, PATH, dan lokasi umum.
fn python_candidates(extra_homes: &[PathBuf]) -> Vec<PathBuf> {
    let mut candidates = Vec::new();
    let mut seen = HashSet::new();

    for var in ["ANHARLAB_PYTHON_HOME", "PYTHON_HOME"] {
        if let Some(home) = std::env::var_os(var) {
            add_home_candidate(&mut candidates, &mut seen, &PathBuf::from(home));
        }
    }
    if let Some(bin) = std::env::var_os("PYTHON_BIN") {
        add_candidate(&mut candidates, &mut seen, PathBuf::from(bin));
    }
    for home in extra_homes {
        add_home_candidate(&mut candidates, &mut seen, home);
    }

    for dir in path_dirs() {
        if cfg!(windows) {
            add_candidate(&mut candidates, &mut seen, dir.join("python.exe"));
            add_candidate(&mut candidates, &mut seen, dir.join("python3.exe"));
        } else {
            add_candidate(&mut candidates, &mut seen, dir.join("python3"));
            add_candidate(&mut candidates, &mut seen, dir.join("python"));
        }
    }

    #[cfg(target_os = "windows")]
    {
        if let Some(local) = std::env::var_os("LOCALAPPDATA") {
            scan_python_windows_dir(
                &mut candidates,
                &mut seen,
                &PathBuf::from(local).join("Programs").join("Python"),
            );
        }
        if let Some(pf) = std::env::var_os("ProgramFiles") {
            scan_python_windows_dir(&mut candidates, &mut seen, &PathBuf::from(pf));
        }
    }

    #[cfg(not(target_os = "windows"))]
    {
        for bin in ["/opt/homebrew/bin/python3", "/usr/local/bin/python3", "/usr/bin/python3"] {
            add_candidate(&mut candidates, &mut seen, PathBuf::from(bin));
        }
    }

    candidates
}

fn candidate_homes(app: &AppHandle) -> Vec<PathBuf> {
    let mut extra: Vec<PathBuf> = Vec::new();
    if let Ok(dir) = app.path().app_data_dir() {
        extra.push(dir.join("toolchains").join("python"));
    }
    if let Ok(dir) = app.path().resource_dir() {
        extra.push(dir.join("toolchains").join("python"));
    }
    extra
}

fn python_version(path: &Path) -> Option<String> {
    let dir = tempfile::tempdir().ok()?;
    let out = run_with_timeout(
        path,
        &["--version".to_string()],
        dir.path(),
        None,
        PYTHON_VERSION_TIMEOUT,
        &[],
        4096,
    );
    if out.error.is_some() {
        return None;
    }
    let text = if !out.stderr.trim().is_empty() { out.stderr } else { out.stdout };
    let line = text.lines().map(str::trim).find(|line| !line.is_empty())?;
    let version = line.strip_prefix("Python ")?;
    let mut parts = version.split('.');
    let major: u32 = parts.next()?.parse().ok()?;
    let minor: u32 = parts.next()?.parse().ok()?;
    if major > 3 || (major == 3 && minor >= 8) {
        Some(format!("Python {version}"))
    } else {
        None
    }
}

fn locate_python(app: &AppHandle) -> Option<(PathBuf, String)> {
    let homes = candidate_homes(app);
    for path in python_candidates(&homes) {
        if let Some(version) = python_version(&path) {
            return Some((path, version));
        }
    }
    None
}

pub fn health(app: &AppHandle) -> Value {
    match locate_python(app) {
        Some((_, version)) => json!({
            "ok": true,
            "service": "anharlab-python",
            "version": version,
            "platform": "desktop"
        }),
        None => json!({
            "ok": false,
            "service": "anharlab-python",
            "version": "",
            "platform": "desktop",
            "error": "Python 3.10+ belum ditemukan. Pasang Python dari python.org/downloads, lalu buka ulang aplikasi."
        }),
    }
}

fn python_failure(message: &str) -> Value {
    json!({
        "ok": false,
        "stdout": "",
        "stderr": "",
        "errors": message,
        "exit": Value::Null
    })
}

pub fn run(app: &AppHandle, code: &str, stdin: &str) -> Value {
    let Some((python, _)) = locate_python(app) else {
        return python_failure(
            "Python 3 belum ditemukan. Pasang Python 3.10+ dari python.org/downloads, lalu buka ulang aplikasi Anhar Lab.",
        );
    };
    run_with_python(&python, code, stdin)
}

fn run_with_python(python: &Path, code: &str, stdin: &str) -> Value {
    let dir = match tempfile::Builder::new().prefix("anharlab-python-").tempdir() {
        Ok(dir) => dir,
        Err(err) => return python_failure(&format!("Gagal membuat folder sementara: {err}")),
    };

    if let Err(err) = fs::write(dir.path().join("main.py"), code) {
        return python_failure(&format!("Gagal menulis kode ke folder sementara: {err}"));
    }

    let stdin_data = if stdin.is_empty() {
        None
    } else if stdin.ends_with('\n') {
        Some(stdin.to_string())
    } else {
        Some(format!("{stdin}\n"))
    };

    let args = vec![
        "-I".to_string(),
        "-B".to_string(),
        "-X".to_string(),
        "utf8".to_string(),
        "main.py".to_string(),
    ];
    let out = run_with_timeout(
        python,
        &args,
        dir.path(),
        stdin_data.as_deref(),
        PYTHON_RUN_TIMEOUT,
        &[],
        OUTPUT_LIMIT,
    );

    let tmp_prefix = format!("{}{}", dir.path().display(), std::path::MAIN_SEPARATOR);
    let stdout = out.stdout;
    let stderr = out
        .stderr
        .replace(&tmp_prefix, "")
        .replace(&dir.path().display().to_string(), "main.py");
    let mut errors = String::new();

    if let Some(err) = &out.error {
        errors = format!("Gagal menjalankan Python: {err}");
    } else if out.timed_out {
        errors = "Waktu eksekusi habis (lebih dari 15 detik). Cek perulangan tanpa akhir atau input() yang menunggu ketikan."
            .to_string();
    } else if out.exit_code != Some(0) {
        errors = if stderr.trim().is_empty() {
            format!(
                "Program Python keluar dengan kode {}.",
                out.exit_code
                    .map(|code| code.to_string())
                    .unwrap_or_else(|| "?".to_string())
            )
        } else {
            stderr.clone()
        };
    }

    let ok = errors.is_empty() && !out.timed_out && out.error.is_none() && out.exit_code == Some(0);

    json!({
        "ok": ok,
        "stdout": stdout,
        "stderr": if out.exit_code == Some(0) { stderr } else { String::new() },
        "errors": errors,
        "exit": out.exit_code
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn available_python() -> Option<PathBuf> {
        let homes: Vec<PathBuf> = Vec::new();
        python_candidates(&homes)
            .into_iter()
            .find(|path| python_version(path).is_some())
    }

    #[test]
    fn detects_python_version() {
        let Some(python) = available_python() else {
            eprintln!("SKIP: Python 3 tidak tersedia di mesin ini");
            return;
        };
        let version = python_version(&python).expect("versi Python");
        assert!(version.starts_with("Python 3."), "versi: {version}");
    }

    #[test]
    fn runs_python_with_stdin() {
        let Some(python) = available_python() else {
            eprintln!("SKIP: Python 3 tidak tersedia di mesin ini");
            return;
        };
        let code = "nama = input()\numur = int(input())\nprint(f\"Halo {nama}, {umur + 1}\")\n";
        let out = run_with_python(&python, code, "Budi\n16");
        assert_eq!(out["ok"].as_bool(), Some(true), "output: {out}");
        assert_eq!(out["stdout"].as_str(), Some("Halo Budi, 17\n"));
        assert_eq!(out["errors"].as_str(), Some(""));
    }

    #[test]
    fn syntax_error_is_reported_in_errors() {
        let Some(python) = available_python() else {
            eprintln!("SKIP: Python 3 tidak tersedia di mesin ini");
            return;
        };
        let code = "print(\"Halo\"\n";
        let out = run_with_python(&python, code, "");
        assert_eq!(out["ok"].as_bool(), Some(false));
        assert!(out["errors"].as_str().unwrap_or("").contains("SyntaxError"), "output: {out}");
    }

    #[test]
    fn runtime_error_is_reported_in_errors() {
        let Some(python) = available_python() else {
            eprintln!("SKIP: Python 3 tidak tersedia di mesin ini");
            return;
        };
        let code = "print(10 / 0)\n";
        let out = run_with_python(&python, code, "");
        assert_eq!(out["ok"].as_bool(), Some(false));
        let errors = out["errors"].as_str().unwrap_or("");
        assert!(errors.contains("ZeroDivisionError"), "output: {out}");
        assert!(errors.contains("main.py"), "path sementara tidak boleh bocor: {out}");
        assert!(!errors.contains("anharlab-python-"), "path sementara tidak boleh bocor: {out}");
    }
}
