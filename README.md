# Anhar Lab

Web pendidikan interaktif berbahasa Indonesia. Tanpa framework dan tanpa proses build: cukup HTML, CSS, JavaScript, dan Python standar.

## Kelas

| Folder | Kelas | Isi |
| --- | --- | --- |
| [`golang/`](golang/) | Golang | Situs materi (`index.html`) dan deck mengajar 45 slide (`slides.html`) dengan tab Materi/Praktikum/Ujian, susun blok, dan live coding Go asli. Lihat [golang/README.md](golang/README.md). |
| [`matematika/`](matematika/) | Matematika Dasar (kelas 1 SD) | 13 topik, masing-masing dengan tab **Materi** (contoh langkah demi langkah), **Praktikum** (alat peraga interaktif), dan **Latihan** (soal acak + pembahasan), ditambah **Kuis Campuran**. Satu file mandiri. |

## Menjalankan

```bash
cd kelasGO
python3 server.py
```

Buka **http://localhost:8000** untuk beranda.

- `server.py` menyajikan seluruh situs dan meneruskan `/api/run` + `/api/fmt` ke Go Playground. Server ini hanya dibutuhkan oleh tombol **Jalankan** di kelas Golang.
- Kelas Matematika bisa dibuka tanpa server (langsung buka `matematika/index.html`).

## Menambah kelas baru

1. Buat folder baru, misalnya `fisika/`, berisi `index.html`.
2. Tambahkan kartu kelas di `index.html` root, pada bagian `#kelas` (salin salah satu `<article class="course">`).
3. Beri tautan kembali ke beranda (`href="../"`) dari halaman kelas.
