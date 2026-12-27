mod go_runner;
mod java_runner;
mod process;
mod python_runner;

use serde::Serialize;
use serde_json::{json, Value};

const MAX_CODE_BYTES: usize = 128 * 1024;
const MAX_STDIN_BYTES: usize = 64 * 1024;

#[derive(Debug, Serialize)]
struct ApiResponse {
    status: u16,
    body: Value,
}

impl ApiResponse {
    fn ok(body: Value) -> Self {
        Self { status: 200, body }
    }

    fn err(status: u16, message: impl Into<String>) -> Self {
        Self {
            status,
            body: json!({ "ok": false, "error": message.into() }),
        }
    }
}

fn text_field(body: &Option<Value>, key: &str) -> Option<String> {
    body.as_ref()
        .and_then(|value| value.get(key))
        .and_then(|value| value.as_str())
        .map(str::to_string)
}

fn read_code(body: &Option<Value>) -> Result<String, ApiResponse> {
    let code = text_field(body, "code").unwrap_or_default();
    if code.trim().is_empty() {
        return Err(ApiResponse::err(400, "Kode tidak boleh kosong."));
    }
    if code.len() > MAX_CODE_BYTES {
        return Err(ApiResponse::err(413, "Kode terlalu besar (maksimal 128 KB)."));
    }
    Ok(code)
}

/// Command tunggal yang dipanggil runtime.js lewat `invoke("api_request", ...)`.
/// Meniru endpoint server.py, tetapi semua eksekusi terjadi di komputer pengguna.
#[tauri::command]
async fn api_request(
    app: tauri::AppHandle,
    method: String,
    path: String,
    body: Option<Value>,
) -> ApiResponse {
    let method = method.to_ascii_uppercase();
    let clean_path = path.split('?').next().unwrap_or("").to_string();

    match (method.as_str(), clean_path.as_str()) {
        ("GET", "/api/health") => ApiResponse::ok(go_runner::health(&app)),
        ("GET", "/api/java/health") => ApiResponse::ok(java_runner::health(&app)),
        ("GET", "/api/python/health") => ApiResponse::ok(python_runner::health(&app)),
        ("GET", "/api/version") => ApiResponse::ok(json!({
            "ok": true,
            "version": env!("CARGO_PKG_VERSION"),
            "platform": "desktop"
        })),

        ("POST", "/api/run") => {
            let code = match read_code(&body) {
                Ok(code) => code,
                Err(response) => return response,
            };
            let app_for_task = app.clone();
            match tauri::async_runtime::spawn_blocking(move || go_runner::run(&app_for_task, &code))
                .await
            {
                Ok(result) => ApiResponse::ok(result),
                Err(err) => ApiResponse::err(500, format!("Gagal menjalankan runner Go: {err}")),
            }
        }

        ("POST", "/api/fmt") => {
            let code = match read_code(&body) {
                Ok(code) => code,
                Err(response) => return response,
            };
            let app_for_task = app.clone();
            match tauri::async_runtime::spawn_blocking(move || {
                go_runner::format(&app_for_task, &code)
            })
            .await
            {
                Ok(result) => ApiResponse::ok(result),
                Err(err) => ApiResponse::err(500, format!("Gagal menjalankan gofmt: {err}")),
            }
        }

        ("POST", "/api/java/run") => {
            let code = match read_code(&body) {
                Ok(code) => code,
                Err(response) => return response,
            };
            let stdin = text_field(&body, "stdin").unwrap_or_default();
            if stdin.len() > MAX_STDIN_BYTES {
                return ApiResponse::err(413, "Input terlalu besar (maksimal 64 KB).");
            }
            let app_for_task = app.clone();
            match tauri::async_runtime::spawn_blocking(move || {
                java_runner::run(&app_for_task, &code, &stdin)
            })
            .await
            {
                Ok(result) => ApiResponse::ok(result),
                Err(err) => ApiResponse::err(500, format!("Gagal menjalankan runner Java: {err}")),
            }
        }

        ("POST", "/api/python/run") => {
            let code = match read_code(&body) {
                Ok(code) => code,
                Err(response) => return response,
            };
            let stdin = text_field(&body, "stdin").unwrap_or_default();
            if stdin.len() > MAX_STDIN_BYTES {
                return ApiResponse::err(413, "Input terlalu besar (maksimal 64 KB).");
            }
            let app_for_task = app.clone();
            match tauri::async_runtime::spawn_blocking(move || {
                python_runner::run(&app_for_task, &code, &stdin)
            })
            .await
            {
                Ok(result) => ApiResponse::ok(result),
                Err(err) => ApiResponse::err(500, format!("Gagal menjalankan runner Python: {err}")),
            }
        }

        _ => ApiResponse::err(404, "Endpoint tidak ditemukan."),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![api_request])
        .run(tauri::generate_context!())
        .expect("gagal menjalankan aplikasi Anhar Lab");
}
