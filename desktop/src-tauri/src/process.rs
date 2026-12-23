// Utilitas menjalankan proses eksternal (go, gofmt, javac, java) dengan batas waktu,
// pembersihan process tree, dan pembatasan output.

use std::io::{Read, Write};
use std::path::Path;
use std::process::{Child, Command, Stdio};
use std::thread;
use std::time::Duration;
use wait_timeout::ChildExt;

#[derive(Debug, Default)]
pub struct ProcessOutput {
    pub exit_code: Option<i32>,
    pub stdout: String,
    pub stderr: String,
    pub timed_out: bool,
    /// Error saat spawn/wait (bukan error program yang dijalankan).
    pub error: Option<String>,
}

fn read_limited<R: Read>(mut reader: R, limit: usize) -> String {
    let mut kept: Vec<u8> = Vec::with_capacity(limit.min(64 * 1024));
    let mut truncated = false;
    let mut buf = [0u8; 8192];

    loop {
        match reader.read(&mut buf) {
            Ok(0) => break,
            Ok(n) => {
                if kept.len() < limit {
                    let remaining = limit - kept.len();
                    let take = n.min(remaining);
                    kept.extend_from_slice(&buf[..take]);
                    if take < n {
                        truncated = true;
                    }
                } else {
                    truncated = true;
                }
            }
            Err(_) => break,
        }
    }

    let mut text = String::from_utf8_lossy(&kept).into_owned();
    if truncated {
        text.push_str("\n… output dipotong karena terlalu panjang.");
    }
    text
}

#[cfg(unix)]
fn configure_process_group(cmd: &mut Command) {
    use std::os::unix::process::CommandExt;
    // setsid() membuat process group baru; saat timeout seluruh grup bisa di-SIGKILL.
    unsafe {
        cmd.pre_exec(|| {
            libc::setsid();
            Ok(())
        });
    }
}

#[cfg(windows)]
fn configure_process_group(cmd: &mut Command) {
    use std::os::windows::process::CommandExt;
    const CREATE_NEW_PROCESS_GROUP: u32 = 0x0000_0200;
    cmd.creation_flags(CREATE_NEW_PROCESS_GROUP);
}

#[cfg(not(any(unix, windows)))]
fn configure_process_group(_cmd: &mut Command) {}

#[cfg(unix)]
fn kill_tree(child: &mut Child) {
    let pid = child.id() as i32;
    unsafe {
        // Grup dibuat oleh setsid(); id grup == pid anak.
        libc::kill(-pid, libc::SIGKILL);
    }
    let _ = child.kill();
}

#[cfg(windows)]
fn kill_tree(child: &mut Child) {
    let pid = child.id().to_string();
    let _ = Command::new("taskkill")
        .args(["/PID", &pid, "/T", "/F"])
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .status();
    let _ = child.kill();
}

#[cfg(not(any(unix, windows)))]
fn kill_tree(child: &mut Child) {
    let _ = child.kill();
}

/// Jalankan program dengan timeout. `stdin_data = None` berarti stdin langsung EOF (null).
pub fn run_with_timeout(
    program: &Path,
    args: &[String],
    cwd: &Path,
    stdin_data: Option<&str>,
    timeout: Duration,
    envs: &[(&str, &str)],
    output_limit: usize,
) -> ProcessOutput {
    let mut cmd = Command::new(program);
    cmd.args(args)
        .current_dir(cwd)
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .stdin(if stdin_data.is_some() { Stdio::piped() } else { Stdio::null() });

    for (key, value) in envs {
        cmd.env(key, value);
    }

    configure_process_group(&mut cmd);

    let mut child = match cmd.spawn() {
        Ok(child) => child,
        Err(err) => {
            return ProcessOutput {
                error: Some(format!("{}: {err}", program.display())),
                ..Default::default()
            };
        }
    };

    let stdout_pipe = child.stdout.take();
    let stderr_pipe = child.stderr.take();
    let stdout_handle = stdout_pipe.map(|pipe| thread::spawn(move || read_limited(pipe, output_limit)));
    let stderr_handle = stderr_pipe.map(|pipe| thread::spawn(move || read_limited(pipe, output_limit)));

    // Tulis stdin di thread terpisah supaya pipe besar tidak memblokir penantian timeout.
    if let Some(data) = stdin_data {
        if let Some(mut stdin) = child.stdin.take() {
            let bytes = data.as_bytes().to_vec();
            thread::spawn(move || {
                let _ = stdin.write_all(&bytes);
                let _ = stdin.flush();
            });
        }
    }

    let mut timed_out = false;
    let mut error: Option<String> = None;
    let status = match child.wait_timeout(timeout) {
        Ok(Some(status)) => Some(status),
        Ok(None) => {
            timed_out = true;
            kill_tree(&mut child);
            let _ = child.wait();
            None
        }
        Err(err) => {
            error = Some(format!("Gagal menunggu proses: {err}"));
            kill_tree(&mut child);
            let _ = child.wait();
            None
        }
    };

    let stdout = stdout_handle.and_then(|h| h.join().ok()).unwrap_or_default();
    let stderr = stderr_handle.and_then(|h| h.join().ok()).unwrap_or_default();

    ProcessOutput {
        exit_code: status.and_then(|s| s.code()),
        stdout,
        stderr,
        timed_out,
        error,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[cfg(unix)]
    #[test]
    fn captures_stdin_and_stdout() {
        let dir = tempfile::tempdir().unwrap();
        let args = vec!["-c".to_string(), "cat".to_string()];
        let out = run_with_timeout(
            Path::new("/bin/sh"),
            &args,
            dir.path(),
            Some("halo dari stdin\n"),
            Duration::from_secs(3),
            &[],
            64 * 1024,
        );
        assert!(out.error.is_none(), "error: {:?}", out.error);
        assert!(!out.timed_out);
        assert_eq!(out.exit_code, Some(0));
        assert_eq!(out.stdout, "halo dari stdin\n");
    }

    #[cfg(unix)]
    #[test]
    fn timeout_kills_process_tree() {
        let dir = tempfile::tempdir().unwrap();
        let args = vec!["-c".to_string(), "sleep 10".to_string()];
        let started = std::time::Instant::now();
        let out = run_with_timeout(
            Path::new("/bin/sh"),
            &args,
            dir.path(),
            None,
            Duration::from_millis(250),
            &[],
            4096,
        );
        assert!(out.timed_out);
        assert!(out.error.is_none());
        assert!(started.elapsed() < Duration::from_secs(4));
    }

    #[test]
    fn reports_spawn_error() {
        let dir = tempfile::tempdir().unwrap();
        let out = run_with_timeout(
            Path::new("/tidak/ada/program-ini"),
            &[],
            dir.path(),
            None,
            Duration::from_secs(2),
            &[],
            4096,
        );
        assert!(out.error.is_some());
        assert!(!out.timed_out);
    }
}
