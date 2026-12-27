# Anhar Lab Desktop (Tauri v2 + Rust)

Aplikasi desktop yang membungkus seluruh konten web Anhar Lab (Golang, Java, Python, Matematika, mode slide) dan menjalankan kode **Go, Java & Python langsung di komputer pengguna**.

## Cara kerja singkat

```text
desktop/dist/  ← salinan konten web (index.html, download.html, assets/, golang/, java/, python/, matematika/)
      │  dibundel Tauri (frontendDist: ../dist)
      ▼
WebView (window.__TAURI__ tersedia karena withGlobalTauri: true)
      │  assets/runtime.js mendeteksi desktop →
      │  fetch("/api/...") → invoke("api_request", { method, path, body })
      ▼
Rust (src-tauri/src/lib.rs)
      ├── GET  /api/health          → go_runner::health
      ├── POST /api/run             → go_runner::run       (go run main.go)
      ├── POST /api/fmt             → go_runner::format    (gofmt via stdin)
      ├── GET  /api/java/health     → java_runner::health
      ├── POST /api/java/run        → java_runner::run     (javac + java)
      ├── GET  /api/python/health   → python_runner::health
      ├── POST /api/python/run      → python_runner::run   (python3 main.py)
      └── GET  /api/version
```

Di browser web (bukan Tauri), `assets/runtime.js` tidak memakai bridge. Untuk origin **localhost** (`localhost`, `*.localhost`, `127.0.0.0/8`, `[::1]`), gate dilewati dan `fetch("/api/...")` memakai backend lokal `server.py`. Untuk origin remote lainnya, semua hal yang menjalankan kode diarahkan ke `download.html`.

## Struktur

```text
desktop/
├── app-icon.svg                 # sumber ikon (dipakai `npx tauri icon`)
├── package.json                 # script npm + @tauri-apps/cli
├── scripts/build-frontend.mjs   # salin konten web root ke desktop/dist
└── src-tauri/
    ├── Cargo.toml
    ├── build.rs
    ├── tauri.conf.json
    ├── capabilities/default.json
    ├── icons/                   # ikon hasil `npx tauri icon app-icon.svg`
    └── src/
        ├── main.rs
        ├── go_runner.rs
        ├── java_runner.rs
        ├── python_runner.rs
        ├── lib.rs               # command api_request + routing
        ├── go_runner.rs         # deteksi Go, run, gofmt, health
        ├── java_runner.rs       # deteksi JDK, javac, java, health
        └── process.rs           # spawn, timeout, process-tree kill, batas output
```

## Prasyarat pengembangan

- Node.js 20+ dan npm
- Rust stable via [rustup](https://rustup.rs)
- Dependency sistem Tauri v2:
  - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
  - **Windows**: Microsoft C++ Build Tools + WebView2 (sudah ada di Windows 10/11 modern)
  - **Linux (Debian/Ubuntu)**: `libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev`
- Untuk menguji fitur Jalankan kode di mesin pengembang: **Go SDK** dan **JDK 11+** (Temurin 17/21 disarankan).

## Perintah

```bash
cd desktop
npm install

npm run dev              # build frontend → tauri dev
npm run build            # build frontend → installer OS saat ini
npm run build:frontend   # hanya menyusun desktop/dist
npx tauri icon app-icon.svg   # regenerate semua ikon dari SVG
```

Contoh build saja tanpa bundling:

```bash
npm run build:frontend
cd src-tauri && cargo build --release
# binary: src-tauri/target/release/anharlab-desktop(.exe)
```

Installer dari `npm run build`:

| OS | Keluaran umum (di `src-tauri/target/release/bundle/`) |
| --- | --- |
| Windows | `nsis/AnharLab_<versi>_x64-setup.exe`, `msi/AnharLab_<versi>_x64_en-US.msi` |
| macOS | `dmg/AnharLab_<versi>_<arch>.dmg`, `macos/AnharLab.app` |
| Linux | `appimage/AnharLab_<versi>_amd64.AppImage`, `deb/AnharLab_<versi>_amd64.deb` |

Untuk macOS universal (Apple Silicon + Intel), build di runner macOS dengan target `universal-apple-darwin` (mis. `npx tauri build --target universal-apple-darwin`); nama berkasnya mengandung `universal` sehingga dikenali halaman unduh.

## Deteksi toolchain

### Go

Urutan pencarian `go`:

1. `ANHARLAB_GO_HOME` (env) → `<home>/bin/go`
2. Data aplikasi → `toolchains/go/bin/go`
3. Resource aplikasi → `toolchains/go/bin/go` (cadangan bila toolchain dibundel manual)
4. Lokasi umum: `/usr/local/go/bin`, `/opt/homebrew/bin`, `/usr/local/bin`, `/usr/bin`, `Program Files\Go\bin`, `%LOCALAPPDATA%\Programs\Go\bin`
5. `PATH`

`gofmt` dicari di folder yang sama dengan `go`, lalu di `PATH`.

Eksekusi `go run main.go` memakai `GOTOOLCHAIN=local` supaya Go tidak mencoba mengunduh toolchain lain dari internet. Program yang membutuhkan input terminal (`fmt.Scan`, `bufio`) akan menunggu sampai timeout 30 detik karena runner Go tidak menyediakan stdin.

### Java

Urutan pencarian JDK (`java` **dan** `javac` harus ada di `bin` yang sama):

1. `ANHARLAB_JAVA_HOME`, lalu `JAVA_HOME`
2. Data/resource aplikasi → `toolchains/jdk` atau `toolchains/java`
3. macOS: `/usr/libexec/java_home`
4. `PATH`
5. Lokasi umum Homebrew (`/opt/homebrew/opt/openjdk*/bin`, `/usr/local/opt/openjdk/bin`), `/usr/bin`, `/usr/local/bin`
6. Scan `/Library/Java/JavaVirtualMachines` (macOS), `/usr/lib/jvm` (Linux), `Program Files\{Java,Eclipse Adoptium,Microsoft,Zulu,Amazon Corretto}` dan `%LOCALAPPDATA%\Programs\...` (Windows)

### Python

Urutan pencarian Python 3 (minimal 3.8, disarankan 3.10+):

1. `ANHARLAB_PYTHON_HOME` / `PYTHON_HOME` (folder instalasi/venv) atau `PYTHON_BIN`
2. Data/resource aplikasi → `toolchains/python`
3. `PATH` → `python3` (Unix) atau `python`/`python3` (Windows)
4. Lokasi umum: `/opt/homebrew/bin/python3`, `/usr/local/bin/python3`, `/usr/bin/python3`, atau `%LOCALAPPDATA%\Programs\Python\Python*` dan `Program Files\Python*` (Windows)
5. Setiap kandidat diuji dengan `--version`; kandidat yang tidak bisa dijalankan dilewati.

Override untuk pengujian:

```bash
ANHARLAB_GO_HOME=/path/ke/go ANHARLAB_JAVA_HOME=/Library/Java/JavaVirtualMachines/temurin-17.jdk/Contents/Home ANHARLAB_PYTHON_HOME=/path/ke/python npm run dev
```

Jika toolchain tidak ditemukan:

- Aplikasi tetap terbuka; materi/kuis/slide tetap normal.
- Playground menampilkan **Runner offline** + petunjuk pemasangan.
- `/api/health`, `/api/java/health`, atau `/api/python/health` mengembalikan `{ "ok": false, ... }`.

## Detail runner

- **Go run**: `go run main.go` di folder temp, timeout 30 detik, output 64 KB. Compile error masuk `errors`; panic runtime masuk `stderr` + `events` (kompatibel dengan slide live coding).
- **gofmt**: stdin → stdout, timeout 10 detik.
- **Python run**: `python3 -I -B -X utf8 main.py` di folder temp, timeout 15 detik, output 64 KB, stdin didukung. Traceback disaring agar path folder temp tidak membingungkan pengguna.
- **Java run**:
  - Nama file diambil dari `public class` (komentar/string diabaikan); jika tidak ada, `Main`.
  - Class yang dijalankan dicari dari deklarasi `class` terakhir sebelum `static void main(`.
  - `javac -encoding UTF-8 -J-Xmx512m -d . <Public>.java` timeout 30 detik.
  - `java -Xmx256m -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -Dfile.encoding=UTF-8 -cp . <MainClass>` timeout 15 detik, stdin didukung.
- **Kill process tree**: Unix memakai `setsid` + `kill(-pid, SIGKILL)`; Windows memakai `taskkill /PID <pid> /T /F`.
- **Batas ukuran** (sama dengan web): kode 128 KB, stdin 64 KB, output 64 KB.

### Keamanan

Ini adalah runner lokal untuk kode yang ditulis pengguna di komputernya sendiri — **bukan sandbox keamanan** untuk menjalankan kode jahat dari pihak lain. Kode berjalan sebagai user biasa dan bisa mengakses file yang boleh diakses user tersebut (hanya dibatasi folder kerja sementara, timeout, dan batas output/memori JVM). Jangan gunakan aplikasi ini untuk menjalankan kode yang tidak dipercaya.

## Pengujian

```bash
cd desktop/src-tauri
cargo test
```

Tes mencakup:

- `process`: stdin/stdout, timeout + kill process tree, spawn error.
- `go_runner`: run sukses, compile error → `errors`, panic → `stderr`, `gofmt`.
- `java_runner`: deteksi `public class` di tengah komentar, class main bukan public class, stdin, compile error, runtime exception, versi JDK.
- `python_runner`: deteksi versi Python, stdin, syntax error, runtime error (traceback tanpa path temp bocor).

Tes Go/Java/Python akan dilewati otomatis bila toolchain tidak tersedia di mesin.

## Rilis & halaman unduh

`download.html` + `assets/download.js` mengambil rilis terbaru dari:

```text
https://api.github.com/repos/anhartasman/anharlab/releases/latest
```

dan mencocokkan nama aset:

| Tombol | Pola nama aset |
| --- | --- |
| Windows | berakhiran `.exe` (utama) atau `.msi`; hindari `arm64` |
| macOS | `.dmg`; `universal` diprioritaskan, lalu `aarch64`/`arm64`, `x64`/`x86_64`/`intel` sebagai alternatif |
| Linux | `.AppImage` (utama) dan `.deb` |

Berkas `.sig` dan `.json` diabaikan. Jika rilis/aset belum ada, tombol menampilkan **Belum tersedia** dan mengarah ke halaman rilis GitHub.

Langkah rilis manual:

1. Ubah `version` di `desktop/package.json` (opsional) dan `desktop/src-tauri/tauri.conf.json` + `desktop/src-tauri/Cargo.toml` — samakan versinya.
2. Build di tiap OS (disarankan lewat GitHub Actions matrix `.github/workflows/release.yml`): `npm ci && npm run build`.
3. Tanda tangani installer (Authenticode di Windows, Developer ID + notarization di macOS) bila sertifikat sudah tersedia.
4. Push tag `v<versi>`; workflow membuat draf release dan mengunggah installer dari `target/release/bundle/`. Periksa aset lalu publish.
5. Jika runner macOS GitHub sedang antre, build lokal dengan `npx tauri build --target universal-apple-darwin --bundles dmg` lalu unggah DMG ke release dengan `gh release upload v<versi> <dmg> --clobber`.
6. Toolchain Go/JDK/Python tidak dibundel. Halaman unduh mengarahkan pengguna ke tautan resmi dan panduan setup masing-masing kelas.

> Auto-update Tauri belum dikonfigurasi di versi ini.
