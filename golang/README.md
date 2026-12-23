> **Catatan arsitektur (versi terbaru):** repo ini sekarang memiliki **versi web** dan **aplikasi desktop Tauri** di folder [`desktop/`](../desktop/). Di browser remote, fitur yang menjalankan kode (Playground, Latihan, Live Coding) diarahkan ke `download.html`; di **localhost** dengan `python3 server.py`, fitur tersebut tetap bisa dipakai lewat browser. Aplikasi desktop menjalankan Go secara lokal di komputer pengguna. Panduan di bawah adalah dokumentasi kelas Golang; lihat [README utama](../README.md) untuk arsitektur terbaru.

# GopherLab — Belajar Go dari Nol

Situs kursus **Go (Golang) interaktif berbahasa Indonesia** untuk pemula. Materi disusun dari pengenalan bahasa sampai proyek CLI pertama, lengkap dengan kuis, latihan kode, dan playground yang benar-benar menjalankan Go.

![Go](https://img.shields.io/badge/Go-00ADD8?logo=go&logoColor=white)
![HTML](https://img.shields.io/badge/HTML-single--page-E34F26?logo=html5&logoColor=white)
![Tanpa dependency](https://img.shields.io/badge/dependencies-0-5eead4)

## Apa yang ada di dalamnya

- **13 materi terstruktur** dalam 4 modul:
  1. Fondasi Wajib — pengenalan, instalasi, variabel, operator & input
  2. Alur Program — percabangan, perulangan, fungsi
  3. Struktur Data — array/slice/map, struct & method
  4. Level Berikutnya — pointer, error, interface, package, proyek CLI
- **39 kuis** dengan pembahasan jawaban.
- **Latihan interaktif**: isi kode kosong, susun urutan kode, dan 6 tantangan dengan pengecekan output otomatis.
- **Playground Go asli** — kode dikompilasi dan dijalankan lewat Go Playground API, bukan simulasi.
- **Cheatsheet** sintaks dan perintah `go`.
- **Progres belajar** tersimpan di `localStorage` browser.
- Pencarian materi (`⌘K` / `Ctrl+K` / `/`), tema terang–gelap, dan tampilan responsif.
- **Mode Slide (`slides.html`)** — deck presentasi interaktif 45 slide (satu topik per slide) dengan navigasi keyboard, overview, catatan pengajar, live coding dengan Go asli (E), pena (D), laser (L), timer (T), pemilih peserta acak (P), dan mode tebak output (R). Jalankan lewat `python3 server.py` lalu buka `/golang/slides.html`.
- Proyek ini **tanpa framework dan tanpa dependency** — cukup HTML, CSS, JavaScript, dan Python standar.

## Menjalankan

### Cara terbaik (dengan runner Go)

Butuh **Python 3.10+**. Tidak perlu memasang Go di komputer.

```bash
cd kelasGO   # folder root Anhar Lab, tempat server.py berada
python3 server.py
```

Buka **http://localhost:8000/golang/** (beranda Anhar Lab ada di http://localhost:8000).

Perintah di atas menyajikan situs sekaligus mengaktifkan tombol **Jalankan** dan **Rapikan**. Kode dikirim ke API resmi Go Playground (`go.dev/_/compile`), jadi diperlukan koneksi internet saat menjalankan kode.

```bash
# port lain
python3 server.py --port 8080

# hanya bisa diakses dari mesin ini (default 127.0.0.1)
python3 server.py --host 0.0.0.0
```

### Mode statis

Situs juga bisa dibuka sebagai file statis:

```bash
python3 -m http.server 8000
```

atau buka `index.html` langsung. Semua materi, kuis, latihan, dan progres tetap berfungsi. Hanya tombol **Jalankan**/**Rapikan** yang nonaktif karena tidak ada proxy API. Kamu masih bisa menyalin kode ke [go.dev/play](https://go.dev/play/).

## Struktur proyek

```text
kelasGO/                  # root Anhar Lab
├── index.html            # beranda Anhar Lab
├── server.py             # static server + proxy Go Playground API (untuk seluruh situs)
├── matematika/           # kelas Matematika Dasar
└── golang/
    ├── index.html        # kerangka aplikasi
    ├── slides.html       # deck presentasi interaktif (45 slide, mandiri)
    ├── assets/
    │   ├── app.js        # router, kuis, editor, progres, pencarian
    │   ├── lessons.js    # seluruh konten materi, tantangan, cheatsheet
    │   ├── styles.css    # design system + responsive layout
    │   └── favicon.svg
    └── README.md
```

Tidak ada proses build. Edit file lalu refresh browser.

### Mode slide

Buka **http://localhost:8000/golang/slides.html** (atau klik **Mode Slide** di sidebar). Deck bisa dinavigasi dengan:

- `←` / `→` / `Space` — pindah slide
- `O` — overview semua slide
- `N` — catatan pengajar
- `F` — layar penuh
- `?` — bantuan shortcut

`slides.html` adalah satu file mandiri: CSS, JavaScript, dan seluruh isi presentasi tertanam di dalamnya. Tidak bergantung pada `assets/` kecuali tautan untuk kembali ke materi lengkap.

## Menambah materi

Semua konten berada di `assets/lessons.js`.

```js
{
  id: "materi-baru",
  module: "fondasi",
  order: 14,
  title: "Judul Materi",
  subtitle: "Ringkasan singkat.",
  duration: 10,
  level: "Pemula",
  goals: ["Tujuan pertama", "Tujuan kedua"],
  blocks: [
    { t: "lead", html: "Paragraf pembuka." },
    { t: "h2", text: "Subjudul" },
    { t: "p", html: "Penjelasan dengan <code>inline code</code>." },
    { t: "code", file: "main.go", code: `package main`, out: "output" },
    { t: "quiz", questions: [/* ... */] }
  ]
}
```

Tipe blok yang tersedia: `lead`, `h2`, `p`, `list`, `note`/`tip`/`warning`, `table`, `terminal`, `code`, `quiz`, `fill`, `order`.

Untuk menambah tantangan, tambahkan objek baru ke `DATA.challenges`:

```js
{
  id: "tantangan-baru",
  title: "Judul",
  level: "Mudah",
  topic: "Dasar",
  minutes: 5,
  prompt: "Instruksi...",
  detail: "Penjelasan tambahan...",
  expect: "output yang diharapkan",
  starter: `package main\n...`,
  hint: "Petunjuk...",
  solution: `package main\n...`
}
```

`expect` dibandingkan persis setelah spasi di akhir baris dipangkas. Tambahkan juga ke bagian navigasi jika perlu — jumlah materi dihitung otomatis dari data.

## Catatan teknis

- **Runner**: `server.py` mem-proxy request ke `https://go.dev/_/compile` dan `https://go.dev/_/fmt` memakai Python standard library. Tidak ada API key.
- **Batas kode**: 128 KB per request.
- **Input terminal**: program yang menunggu `fmt.Scan`/`bufio` tidak bisa interaktif di playground karena API tidak menyediakan stdin. Jalankan program seperti itu secara lokal dengan Go.
- **Privasi**: progres hanya disimpan di browser. Kode yang dijalankan dikirim ke Go Playground API, jadi jangan menulis data rahasia.
- **Server** hanya mendengarkan `127.0.0.1` secara default. Jangan mengekspos ke internet tanpa memahami risikonya.
- **Font**: memakai Google Fonts (Plus Jakarta Sans & JetBrains Mono) dengan fallback sistem saat offline.

## Lisensi & kredit

Proyek ini dirilis di bawah lisensi MIT — lihat [`../LICENSE`](../LICENSE). Dibuat sebagai proyek pembelajaran. Go dan logo gopher adalah milik The Go Authors. Situs ini adalah proyek edukasi tidak resmi.

Selamat belajar — dan selamat menulis Go! 🐹
