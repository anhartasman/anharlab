# Anhar Lab

Web pendidikan interaktif berbahasa Indonesia yang bisa diakses dalam **dua bentuk**:

- **Versi web** — materi, kuis, latihan, alat peraga, dan slide bisa dibuka di browser. Di web publik, fitur yang menjalankan kode diarahkan ke halaman unduh aplikasi desktop. Di **localhost** (peserta menjalankan `server.py` di komputernya), fitur menjalankan kode tetap bisa dipakai lewat browser.
- **Versi desktop (Tauri + Rust)** — membungkus seluruh konten web dan menjalankan kode **Go, Java & Python langsung di komputer pengguna** (tanpa server, tanpa mengirim kode ke luar).

Tanpa framework untuk versi web. Versi desktop memakai Tauri v2 (Rust) dan tetap memakai konten web yang sama.

## Kelas

| Folder | Kelas | Isi |
| --- | --- | --- |
| [`golang/`](golang/) | Golang | Situs materi (`index.html`) dan deck mengajar 45 slide (`slides.html`) dengan tab Materi/Praktikum/Ujian, susun blok, dan live coding Go. |
| [`java/`](java/) | Java Dasar | Situs materi (`index.html`), playground, 13 materi, kuis, latihan, dan slide (`slides.html`). |
| [`python/`](python/) | Python Dasar | Situs materi (`index.html`) dengan 13 materi ramah awam, penjelasan per baris, 39 kuis, 8 latihan, playground, dan 21 slide interaktif (`slides.html`) berisi simulasi, kuis, praktikum susun kode, serta live coding. |
| [`matematika/`](matematika/) | Matematika Dasar (kelas 1 SD) | 13 topik dengan tab Materi, Praktikum, Latihan, dan Kuis Campuran. Satu file mandiri. |

## Menjalankan versi web

### Mode lokal lengkap (browser di localhost)

```bash
python3 server.py
```

Buka **http://localhost:8000**. Di origin localhost, gate dilewati dan tombol **Jalankan** / **Rapikan** / Live Coding memakai backend `server.py`:

- Go → diteruskan ke Go Playground resmi (butuh internet).
- Java → dijalankan dengan JDK 11+ yang terpasang di komputer itu.
- Python → dijalankan dengan interpreter Python 3 yang sedang menjalankan `server.py`.

Butuh Python 3.10+; untuk kelas Java butuh JDK 11+.

### Mode statis saja

```bash
python3 -m http.server 8000
```

Materi, kuis, dan slide tetap jalan, tetapi tombol Jalankan akan melaporkan runner offline karena tidak ada backend `/api/*`. Untuk mengaktifkan eksekusi kode di localhost, gunakan `server.py`, bukan `http.server`.

### Halaman

- `index.html` — beranda Anhar Lab
- `golang/`, `java/`, dan `python/` — kelas pemrograman
- `matematika/` — kelas Matematika
- `download.html` — halaman unduh aplikasi desktop

### Gate web vs desktop — `assets/runtime.js`

Script kecil ini dimuat di semua halaman kelas dan slide:

- **Di browser remote** (bukan localhost, tanpa `window.__TAURI__`):
  - rute `#/playground` dan `#/latihan` → redirect ke `download.html?from=playground`.
  - tombol Live Coding / Praktikum / Ujian di slide, pintasan `E`, dan panggilan `fetch("/api/...")` → redirect ke `download.html`.
  - materi, kuis, dan slide tetap bisa dibaca/dinavigasi.
- **Di browser localhost** (`localhost`, `*.localhost`, `127.0.0.0/8`, `[::1]`):
  - gate dilewati; `fetch("/api/...")` tetap memakai backend lokal `server.py`.
  - peserta bisa membuka Playground, Latihan, dan Live Coding tanpa aplikasi desktop.
- **Di dalam aplikasi Tauri** (`window.__TAURI__` tersedia):
  - `fetch("/api/...")` dibelokkan ke command Rust `api_request`.
  - Go dijalankan dengan `go run` / `gofmt`; Java dengan `javac` + `java`; Python dengan `python3` di komputer pengguna.
  - tidak ada redirect gate.

Halaman `download.html` mengambil daftar aset dari rilis GitHub terbaru (`anhartasman/anharlab`) dan mencocokkannya dengan OS pengguna (Windows `.exe`/`.msi`, macOS `.dmg`, Linux `.AppImage`/`.deb`). Installer tidak membundel toolchain; halaman unduh menyediakan tautan resmi Go SDK, JDK, dan Python 3 beserta panduan pemasangannya.

## Versi desktop (Tauri)

Source ada di [`desktop/`](desktop/):

```text
desktop/
├── app-icon.svg
├── package.json
├── scripts/build-frontend.mjs   # menyalin konten web ke desktop/dist
└── src-tauri/
    ├── Cargo.toml
    ├── tauri.conf.json
    ├── capabilities/default.json
    └── src/
        ├── lib.rs               # command api_request (router)
        ├── go_runner.rs         # deteksi + eksekusi Go/gofmt lokal
        ├── java_runner.rs       # deteksi JDK + javac/java lokal
        ├── python_runner.rs     # deteksi Python 3 + eksekusi skrip lokal
        └── process.rs           # timeout, kill process tree, batas output
```

### Prasyarat pengembangan

- Node.js 20+ dan npm
- Rust (rustup) + toolchain Cargo
- Dependency Tauri untuk OS-mu (di macOS: Xcode Command Line Tools; di Linux: `libwebkit2gtk-4.1-dev`, `libappindicator3-dev`, `librsvg2-dev`, dll.)

### Menjalankan & membangun

```bash
cd desktop
npm install
npm run dev      # build frontend ke desktop/dist lalu tauri dev
npm run build    # installer untuk OS saat ini (NSIS/MSI, dmg, AppImage/deb)
```

`npm run build:frontend` saja akan menyusun `desktop/dist` dari konten web di root (tanpa `server.py`, dokumentasi, atau source Tauri).

### Toolchain di komputer pengguna

Aplikasi **tidak** mengunduh toolchain secara otomatis pada versi ini. Aplikasi mendeteksi toolchain yang sudah terpasang:

- **Go SDK** — `go` di PATH, `/usr/local/go/bin`, `/opt/homebrew/bin`, `Program Files\Go\bin`, atau folder `toolchains/go/bin` di data aplikasi. `gofmt` dicari di folder yang sama.
- **JDK 11+** — `JAVA_HOME` / `ANHARLAB_JAVA_HOME`, PATH, `/usr/libexec/java_home`, lokasi umum Homebrew/macOS/Linux, `Program Files\Java` dll., atau folder `toolchains/jdk` di data aplikasi.
- **Python 3** — `ANHARLAB_PYTHON_HOME` / `PYTHON_HOME` / `PYTHON_BIN`, PATH (`python3` atau `python`), lokasi umum macOS/Linux, folder instalasi Python di Windows, atau `toolchains/python` di data aplikasi. Minimal Python 3.8 (disarankan 3.10+).

Override untuk pengembangan:

```bash
ANHARLAB_GO_HOME=/path/ke/go ANHARLAB_JAVA_HOME=/path/ke/jdk ANHARLAB_PYTHON_HOME=/path/ke/python npm run dev
```

Jika toolchain tidak ditemukan, aplikasi tetap terbuka; halaman Playground menampilkan status runner offline beserta petunjuk pemasangan. Materi, kuis, dan slide tetap berfungsi.

### Batas eksekusi lokal

- Go: `go run main.go`, timeout 30 detik, output maks. 64 KB, `GOTOOLCHAIN=local` (tidak mengunduh toolchain dari internet).
- `gofmt`: stdin → stdout, timeout 10 detik.
- Java: `javac` timeout 30 detik + `java` timeout 15 detik, heap `-Xmx256m`, output maks. 64 KB, stdin didukung.
- Python: `python3 -I -B -X utf8 main.py` di folder temp, timeout 15 detik, output maks. 64 KB, stdin didukung.
- Timeout mematikan seluruh process group (Unix: `setsid` + `kill(-pid)`; Windows: `taskkill /T /F`).
- Kode ditulis ke folder sementara (dibersihkan otomatis) dan dijalankan sebagai user biasa — **bukan sandbox keamanan penuh**. Kode yang dijalankan adalah kode yang ditulis pengguna di komputernya sendiri.

Detail lain, termasuk nama aset rilis yang dicari halaman unduh, ada di [`desktop/README.md`](desktop/README.md).

## Menambah kelas baru

1. Buat folder baru, misalnya `fisika/`, berisi `index.html`.
2. Tambahkan kartu kelas di `index.html` root, pada bagian `#kelas`.
3. Jika kelas menjalankan kode dan ingin memakai gate + bridge desktop, tambahkan `<script src="../assets/runtime.js"></script>` di `<head>` halaman kelas/slide dan daftarkan entri folder di `desktop/scripts/build-frontend.mjs` (`ENTRIES`).
4. Beri tautan kembali ke beranda (`href="../"`) dari halaman kelas.

## Lisensi

Kode dan konten proyek ini dirilis di bawah lisensi **MIT** — lihat file [`LICENSE`](LICENSE).

Kamu bebas memakai, menyalin, mengubah, menggabungkan, menerbitkan, mendistribusikan, dan menjual salinan proyek ini, dengan kewajiban menyertakan pemberitahuan hak cipta dan izin MIT pada semua salinan atau bagian substansialnya.

Komponen pihak ketiga (misalnya Tauri, crate Rust, dan font Google Fonts) tetap mengikuti lisensi masing-masing. Go dan logo gopher adalah milik The Go Authors; Java dan logo terkait adalah milik Oracle; Python dan logo terkait adalah milik Python Software Foundation. Proyek ini adalah proyek edukasi tidak resmi dan tidak berafiliasi dengan Google, Oracle, maupun Python Software Foundation.
