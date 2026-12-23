// Runner Java lokal untuk aplikasi desktop Anhar Lab.
// Mencari JDK 11+ di komputer pengguna, mengompilasi dengan javac, lalu menjalankan java.

use crate::process::run_with_timeout;
use regex::Regex;
use serde_json::{json, Value};
use std::fs;
use std::path::{Path, PathBuf};
use std::sync::OnceLock;
use std::time::Duration;
use tauri::{AppHandle, Manager};

const OUTPUT_LIMIT: usize = 64 * 1024;
const JAVA_COMPILE_TIMEOUT: Duration = Duration::from_secs(30);
const JAVA_RUN_TIMEOUT: Duration = Duration::from_secs(15);
const JAVA_VERSION_TIMEOUT: Duration = Duration::from_secs(8);

#[derive(Debug, Clone)]
struct Jdk {
    java: PathBuf,
    javac: PathBuf,
}

fn exe_name(name: &str) -> String {
    if cfg!(windows) {
        format!("{name}.exe")
    } else {
        name.to_string()
    }
}

fn jdk_from_bin(bin: &Path) -> Option<Jdk> {
    let java = bin.join(exe_name("java"));
    let javac = bin.join(exe_name("javac"));
    if java.is_file() && javac.is_file() {
        Some(Jdk { java, javac })
    } else {
        None
    }
}

fn jdk_from_home(home: &Path) -> Option<Jdk> {
    jdk_from_bin(&home.join("bin"))
}

fn scan_jvm_parent(dir: &Path) -> Option<Jdk> {
    let entries = fs::read_dir(dir).ok()?;
    let mut paths: Vec<PathBuf> = entries.flatten().map(|entry| entry.path()).collect();
    paths.sort();
    for path in paths {
        // Layout Linux: /usr/lib/jvm/<jdk>/bin
        if let Some(jdk) = jdk_from_home(&path) {
            return Some(jdk);
        }
        // Layout macOS: /Library/Java/JavaVirtualMachines/<jdk>.jdk/Contents/Home/bin
        if let Some(jdk) = jdk_from_home(&path.join("Contents").join("Home")) {
            return Some(jdk);
        }
    }
    None
}

fn path_dirs() -> Vec<PathBuf> {
    match std::env::var_os("PATH") {
        Some(paths) => std::env::split_paths(&paths).collect(),
        None => Vec::new(),
    }
}

/// Cari JDK (java + javac) dari env, folder toolchain tambahan, PATH, dan lokasi umum.
fn locate_jdk_in(extra_homes: &[PathBuf]) -> Option<Jdk> {
    let mut homes: Vec<PathBuf> = Vec::new();
    for var in ["ANHARLAB_JAVA_HOME", "JAVA_HOME"] {
        if let Some(value) = std::env::var_os(var) {
            homes.push(PathBuf::from(value));
        }
    }
    homes.extend(extra_homes.iter().cloned());
    for home in &homes {
        if let Some(jdk) = jdk_from_home(home) {
            return Some(jdk);
        }
    }

    // macOS: /usr/libexec/java_home tahu lokasi JDK yang terdaftar.
    #[cfg(target_os = "macos")]
    {
        if let Ok(output) = std::process::Command::new("/usr/libexec/java_home").output() {
            if output.status.success() {
                let home = String::from_utf8_lossy(&output.stdout).trim().to_string();
                if !home.is_empty() {
                    if let Some(jdk) = jdk_from_home(Path::new(&home)) {
                        return Some(jdk);
                    }
                }
            }
        }
    }

    for dir in path_dirs() {
        if let Some(jdk) = jdk_from_bin(&dir) {
            return Some(jdk);
        }
    }

    #[cfg(unix)]
    {
        for bin in [
            "/opt/homebrew/opt/openjdk/bin",
            "/opt/homebrew/opt/openjdk@21/bin",
            "/opt/homebrew/opt/openjdk@17/bin",
            "/usr/local/opt/openjdk/bin",
            "/usr/bin",
            "/usr/local/bin",
        ] {
            if let Some(jdk) = jdk_from_bin(Path::new(bin)) {
                return Some(jdk);
            }
        }
    }

    #[cfg(target_os = "macos")]
    {
        if let Some(jdk) = scan_jvm_parent(Path::new("/Library/Java/JavaVirtualMachines")) {
            return Some(jdk);
        }
    }

    #[cfg(target_os = "linux")]
    {
        if let Some(jdk) = scan_jvm_parent(Path::new("/usr/lib/jvm")) {
            return Some(jdk);
        }
    }

    #[cfg(target_os = "windows")]
    {
        let mut parents: Vec<PathBuf> = Vec::new();
        if let Some(pf) = std::env::var_os("ProgramFiles") {
            for vendor in ["Java", "Eclipse Adoptium", "Microsoft", "Zulu", "Amazon Corretto"] {
                parents.push(PathBuf::from(&pf).join(vendor));
            }
        }
        if let Some(local) = std::env::var_os("LOCALAPPDATA") {
            for vendor in ["Eclipse Adoptium", "Microsoft"] {
                parents.push(PathBuf::from(&local).join("Programs").join(vendor));
            }
        }
        for parent in parents {
            if let Some(jdk) = scan_jvm_parent(&parent) {
                return Some(jdk);
            }
        }
    }

    None
}

fn locate_jdk(app: &AppHandle) -> Option<Jdk> {
    let mut extra: Vec<PathBuf> = Vec::new();
    if let Ok(dir) = app.path().app_data_dir() {
        extra.push(dir.join("toolchains").join("jdk"));
        extra.push(dir.join("toolchains").join("java"));
    }
    if let Ok(dir) = app.path().resource_dir() {
        extra.push(dir.join("toolchains").join("jdk"));
    }
    locate_jdk_in(&extra)
}

fn java_version(jdk: &Jdk) -> Option<String> {
    let dir = tempfile::tempdir().ok()?;
    let out = run_with_timeout(
        &jdk.java,
        &["-version".to_string()],
        dir.path(),
        None,
        JAVA_VERSION_TIMEOUT,
        &[],
        4096,
    );
    if out.error.is_some() {
        return None;
    }
    let text = if !out.stderr.trim().is_empty() { out.stderr } else { out.stdout };
    text.lines()
        .map(str::trim)
        .find(|line| !line.is_empty())
        .map(str::to_string)
}

pub fn health(app: &AppHandle) -> Value {
    let Some(jdk) = locate_jdk(app) else {
        return json!({
            "ok": false,
            "service": "anharlab-java",
            "version": "",
            "platform": "desktop",
            "error": "JDK 11+ belum ditemukan. Pasang JDK (mis. Temurin 17/21), lalu buka ulang aplikasi."
        });
    };

    match java_version(&jdk) {
        Some(version) => json!({
            "ok": true,
            "service": "anharlab-java",
            "version": version,
            "platform": "desktop"
        }),
        None => json!({
            "ok": false,
            "service": "anharlab-java",
            "version": "",
            "platform": "desktop",
            "error": "JDK ditemukan, tetapi `java -version` gagal dijalankan."
        }),
    }
}

fn strip_java_noise(code: &str) -> String {
    static NOISE_RE: OnceLock<Regex> = OnceLock::new();
    let re = NOISE_RE.get_or_init(|| {
        Regex::new(r#"(?s)//[^\n]*|/\*.*?\*/|""".*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'"#)
            .expect("regex noise Java tidak valid")
    });
    re.replace_all(code, " ").into_owned()
}

fn public_class_name(cleaned: &str) -> Option<String> {
    static PUBLIC_CLASS_RE: OnceLock<Regex> = OnceLock::new();
    let re = PUBLIC_CLASS_RE.get_or_init(|| {
        Regex::new(
            r"\bpublic\s+(?:(?:final|abstract|strictfp)\s+)*class\s+([A-Za-z_$][\w$]*)",
        )
        .expect("regex public class tidak valid")
    });
    re.captures(cleaned)
        .and_then(|caps| caps.get(1))
        .map(|m| m.as_str().to_string())
}

fn main_class(cleaned: &str, fallback: &str) -> String {
    static MAIN_RE: OnceLock<Regex> = OnceLock::new();
    static CLASS_RE: OnceLock<Regex> = OnceLock::new();
    let main_re = MAIN_RE.get_or_init(|| {
        Regex::new(r"\bstatic\s+void\s+main\s*\(").expect("regex main tidak valid")
    });
    let class_re = CLASS_RE.get_or_init(|| {
        Regex::new(r"\bclass\s+([A-Za-z_$][\w$]*)").expect("regex class tidak valid")
    });

    if let Some(found) = main_re.find(cleaned) {
        let prefix = &cleaned[..found.start()];
        let last = class_re
            .captures_iter(prefix)
            .filter_map(|caps| caps.get(1))
            .map(|m| m.as_str().to_string())
            .last();
        if let Some(name) = last {
            return name;
        }
    }
    fallback.to_string()
}

fn java_failure(message: &str) -> Value {
    json!({
        "ok": false,
        "stdout": "",
        "stderr": "",
        "errors": message,
        "exit": Value::Null
    })
}

pub fn run(app: &AppHandle, code: &str, stdin: &str) -> Value {
    let Some(jdk) = locate_jdk(app) else {
        return java_failure(
            "JDK 11+ belum ditemukan. Pasang JDK (mis. Temurin 17/21 dari adoptium.net), lalu buka ulang aplikasi Anhar Lab.",
        );
    };
    run_with_jdk(&jdk, code, stdin)
}

fn run_with_jdk(jdk: &Jdk, code: &str, stdin: &str) -> Value {
    let cleaned = strip_java_noise(code);
    let public_class = public_class_name(&cleaned).unwrap_or_else(|| "Main".to_string());
    let run_class = main_class(&cleaned, &public_class);
    let file_name = format!("{public_class}.java");

    let dir = match tempfile::Builder::new().prefix("anharlab-java-").tempdir() {
        Ok(dir) => dir,
        Err(err) => return java_failure(&format!("Gagal membuat folder sementara: {err}")),
    };

    if let Err(err) = fs::write(dir.path().join(&file_name), code) {
        return java_failure(&format!("Gagal menulis kode ke folder sementara: {err}"));
    }

    // 1) Kompilasi
    let compile_args = vec![
        "-encoding".to_string(),
        "UTF-8".to_string(),
        "-J-Duser.language=en".to_string(),
        "-J-Duser.country=US".to_string(),
        "-J-Xmx512m".to_string(),
        "-d".to_string(),
        ".".to_string(),
        file_name.clone(),
    ];
    let compile = run_with_timeout(
        &jdk.javac,
        &compile_args,
        dir.path(),
        None,
        JAVA_COMPILE_TIMEOUT,
        &[],
        OUTPUT_LIMIT,
    );

    if let Some(err) = &compile.error {
        return java_failure(&format!("Gagal menjalankan javac: {err}"));
    }
    if compile.timed_out {
        return java_failure("Kompilasi Java melebihi 30 detik.");
    }
    if compile.exit_code != Some(0) {
        let message = if !compile.stderr.trim().is_empty() {
            compile.stderr
        } else if !compile.stdout.trim().is_empty() {
            compile.stdout
        } else {
            "Kompilasi Java gagal.".to_string()
        };
        return json!({
            "ok": false,
            "stdout": "",
            "stderr": "",
            "errors": message,
            "exit": compile.exit_code
        });
    }

    // 2) Jalankan
    let stdin_data = if stdin.is_empty() {
        None
    } else if stdin.ends_with('\n') {
        Some(stdin.to_string())
    } else {
        Some(format!("{stdin}\n"))
    };

    let run_args = vec![
        "-Xmx256m".to_string(),
        "-XX:+UseSerialGC".to_string(),
        "-XX:TieredStopAtLevel=1".to_string(),
        "-Dfile.encoding=UTF-8".to_string(),
        "-Dstdout.encoding=UTF-8".to_string(),
        "-Dstderr.encoding=UTF-8".to_string(),
        "-Duser.language=en".to_string(),
        "-Duser.country=US".to_string(),
        "-cp".to_string(),
        ".".to_string(),
        run_class,
    ];
    let out = run_with_timeout(
        &jdk.java,
        &run_args,
        dir.path(),
        stdin_data.as_deref(),
        JAVA_RUN_TIMEOUT,
        &[],
        OUTPUT_LIMIT,
    );

    let mut errors = String::new();
    let stdout = out.stdout;
    let stderr = out.stderr;

    if let Some(err) = &out.error {
        errors = format!("Gagal menjalankan Java: {err}");
    } else if out.timed_out {
        errors = "Waktu eksekusi habis (lebih dari 15 detik). Cek perulangan tanpa akhir atau Scanner yang menunggu input."
            .to_string();
    } else if out.exit_code != Some(0) && stderr.trim().is_empty() && stdout.trim().is_empty() {
        errors = format!(
            "Program Java keluar dengan kode {}.",
            out.exit_code
                .map(|code| code.to_string())
                .unwrap_or_else(|| "?".to_string())
        );
    }

    let ok = errors.is_empty() && !out.timed_out && out.error.is_none() && out.exit_code == Some(0);

    json!({
        "ok": ok,
        "stdout": stdout,
        "stderr": stderr,
        "errors": errors,
        "exit": out.exit_code
    })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn available_jdk() -> Option<Jdk> {
        locate_jdk_in(&[])
    }

    #[test]
    fn detects_public_class_and_main_class() {
        let code = "public class Program { static int x = 1; }\nclass Helper { public static void main(String[] a) { System.out.println(\"Helper\"); } }";
        let cleaned = strip_java_noise(code);
        assert_eq!(public_class_name(&cleaned).as_deref(), Some("Program"));
        assert_eq!(main_class(&cleaned, "Program"), "Helper");

        let commented = "// public class Palsu {}\npublic class Asli { public static void main(String[] a) {} }";
        let cleaned = strip_java_noise(commented);
        assert_eq!(public_class_name(&cleaned).as_deref(), Some("Asli"));
    }

    #[test]
    fn runs_java_with_public_class_and_stdin() {
        let Some(jdk) = available_jdk() else {
            eprintln!("SKIP: JDK tidak tersedia di mesin ini");
            return;
        };
        assert!(java_version(&jdk).is_some());
        let code = "import java.util.*;\npublic class Halo {\n  public static void main(String[] args) {\n    Scanner s = new Scanner(System.in);\n    System.out.println(\"Halo \" + s.nextLine());\n  }\n}\n";
        let out = run_with_jdk(&jdk, code, "Budi");
        assert_eq!(out["ok"].as_bool(), Some(true), "output: {out}");
        assert_eq!(out["stdout"].as_str(), Some("Halo Budi\n"));
        assert_eq!(out["errors"].as_str(), Some(""));
    }

    #[test]
    fn runs_main_class_that_is_not_public_class() {
        let Some(jdk) = available_jdk() else {
            eprintln!("SKIP: JDK tidak tersedia di mesin ini");
            return;
        };
        let code = "public class Program { static int x = 1; }\nclass Helper { public static void main(String[] a) { System.out.println(\"Helper\"); } }";
        let out = run_with_jdk(&jdk, code, "");
        assert_eq!(out["ok"].as_bool(), Some(true), "output: {out}");
        assert_eq!(out["stdout"].as_str(), Some("Helper\n"));
    }

    #[test]
    fn compile_error_is_reported_in_errors() {
        let Some(jdk) = available_jdk() else {
            eprintln!("SKIP: JDK tidak tersedia di mesin ini");
            return;
        };
        let code = "public class Main { public static void main(String[] a) { int x = ; } }";
        let out = run_with_jdk(&jdk, code, "");
        assert_eq!(out["ok"].as_bool(), Some(false));
        assert_eq!(out["stdout"].as_str(), Some(""));
        assert!(out["errors"].as_str().unwrap_or("").contains("error"), "output: {out}");
    }

    #[test]
    fn runtime_exception_is_reported_in_stderr() {
        let Some(jdk) = available_jdk() else {
            eprintln!("SKIP: JDK tidak tersedia di mesin ini");
            return;
        };
        let code = "public class Main { public static void main(String[] a) { System.out.println(1 / 0); } }";
        let out = run_with_jdk(&jdk, code, "");
        assert_eq!(out["ok"].as_bool(), Some(false));
        assert_eq!(out["errors"].as_str(), Some(""));
        assert!(out["stderr"].as_str().unwrap_or("").contains("ArithmeticException"));
    }
}
