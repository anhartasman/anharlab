/* Panduan setup Python — dipakai halaman #/setup dan slide Persiapan. */
window.SETUP = {
 "lang": "Python",
 "title": "Panduan Setup Python",
 "lead": "Sebelum menulis program Python di komputermu sendiri, siapkan beberapa alat berikut. Pilih sistem operasimu, lalu ikuti langkahnya dari atas ke bawah. Totalnya sekitar 10–15 menit—dan banyak komputer sudah memiliki Python!",
 "needs": [
  {
   "icon": "🐍",
   "name": "Python 3.10+",
   "level": "wajib",
   "why": "<b>Python 3</b> adalah penerjemah yang membaca dan menjalankan kode Python. Installer resmi sudah membawa <code>pip</code> untuk memasang library tambahan. Aplikasi Anhar Lab memakai Python yang sudah terpasang di komputermu.",
   "url": "https://www.python.org/downloads/",
   "link": "python.org/downloads"
  },
  {
   "icon": "⌨️",
   "name": "Terminal",
   "level": "wajib",
   "why": "Sudah ada di komputermu: <b>PowerShell</b> di Windows, aplikasi <b>Terminal</b> di macOS dan Linux. Semua perintah di panduan ini diketik di sini.",
   "url": "",
   "link": ""
  },
  {
   "icon": "🧩",
   "name": "VS Code + ekstensi Python",
   "level": "disarankan",
   "why": "Editor gratis. Ekstensi <b>Python</b> dari Microsoft memberi pewarnaan, saran otomatis, dan tombol Run. IDLE bawaan Python juga bisa dipakai untuk mencoba.",
   "url": "https://code.visualstudio.com/",
   "link": "code.visualstudio.com"
  },
  {
   "icon": "🌿",
   "name": "Git",
   "level": "opsional",
   "why": "Menyimpan riwayat perubahan kode dan mengunduh proyek dari GitHub. Belum perlu di minggu pertama.",
   "url": "https://git-scm.com/downloads",
   "link": "git-scm.com"
  }
 ],
 "os": {
  "windows": {
   "label": "Windows",
   "prompt": "PS>",
   "steps": [
    {
     "title": "Unduh installer Python 3",
     "html": "Buka <a href=\"https://www.python.org/downloads/\" target=\"_blank\" rel=\"noopener\">python.org/downloads</a> lalu klik tombol <b>Download Python 3.x</b>. Di layar pertama installer, <b>centang kotak “Add python.exe to PATH”</b>—ini penting agar perintah <code>python</code> dikenali. Setelah itu klik <b>Install Now</b>. Kalau lebih suka terminal, jalankan <code>winget</code> di bawah.",
     "short": "Unduh dari python.org, centang <b>Add python.exe to PATH</b>",
     "cmds": [
      "winget install Python.Python.3.12"
     ]
    },
    {
     "title": "Selesaikan instalasi",
     "html": "Tunggu sampai selesai, lalu klik <b>Close</b>. Tutup semua jendela PowerShell dan VS Code supaya perubahan PATH terbaca.",
     "short": "Tutup installer, lalu buka terminal baru",
     "cmds": []
    },
    {
     "title": "Buka PowerShell baru lalu cek",
     "html": "Ketik perintah di bawah. Kalau muncul nomor versi (misalnya <code>Python 3.12.4</code>), Python sudah siap. Di Windows, kalau <code>python</code> tidak dikenali, coba <code>py --version</code>.",
     "short": "Buka PowerShell <b>baru</b>, cek versi Python",
     "cmds": [
      "python --version",
      "py --version"
     ]
    }
   ]
  },
  "macos": {
   "label": "macOS",
   "prompt": "$",
   "steps": [
    {
     "title": "Unduh installer Python 3",
     "html": "Buka <a href=\"https://www.python.org/downloads/\" target=\"_blank\" rel=\"noopener\">python.org/downloads</a> dan unduh installer <b>macOS 64-bit universal2</b> (berjalan di Apple Silicon maupun Intel). Pengguna Homebrew cukup menjalankan perintah di bawah.",
     "short": "Unduh installer <b>.pkg</b> dari python.org (atau Homebrew)",
     "cmds": [
      "brew install python"
     ]
    },
    {
     "title": "Jalankan installer",
     "html": "Buka file <code>.pkg</code> dan ikuti petunjuknya. Setelah selesai, Python bisa dipanggil dengan perintah <code>python3</code>.",
     "short": "Buka file .pkg, ikuti petunjuk",
     "cmds": []
    },
    {
     "title": "Buka Terminal baru lalu cek",
     "html": "Tutup Terminal lama, buka lagi, lalu cek versinya. Di macOS, gunakan <code>python3</code> (bukan <code>python</code>).",
     "short": "Buka Terminal <b>baru</b>, cek versi Python",
     "cmds": [
      "python3 --version"
     ]
    }
   ]
  },
  "linux": {
   "label": "Linux",
   "prompt": "$",
   "steps": [
    {
     "title": "Pasang lewat package manager",
     "html": "Kebanyakan Linux sudah memiliki Python 3. Kalau belum, Ubuntu/Debian memakai perintah pertama dan Fedora memakai perintah kedua. Pastikan yang terpasang adalah <b>python3</b> beserta <b>pip</b>.",
     "short": "Pasang paket <b>python3</b> (biasanya sudah ada)",
     "cmds": [
      "sudo apt update && sudo apt install python3 python3-pip",
      "sudo dnf install python3 python3-pip"
     ]
    },
    {
     "title": "Cek versi",
     "html": "Kalau muncul nomor versi 3.10 atau lebih baru, Python sudah siap dipakai.",
     "short": "Cek versi Python",
     "cmds": [
      "python3 --version"
     ]
    }
   ]
  }
 },
 "verify": [
  {
   "prompt": "$",
   "text": "python3 --version"
  },
  {
   "output": "Python 3.12.x   ← angka versi bisa berbeda"
  },
  {
   "prompt": "$",
   "text": "python3 -m pip --version"
  },
  {
   "output": "pip 24.x from ... (python 3.12)"
  }
 ],
 "editor": [
  "Pasang <a href=\"https://code.visualstudio.com/\" target=\"_blank\" rel=\"noopener\">Visual Studio Code</a>.",
  "Buka menu <b>Extensions</b> (Ctrl/⌘ + Shift + X), cari <b>Python</b>, lalu pasang ekstensi dari <b>Microsoft</b>.",
  "Buat file dengan akhiran <code>.py</code>, misalnya <code>main.py</code>, lalu pilih interpreter Python yang baru dipasang bila diminta.",
  "Jalankan lewat tombol <b>▷ Run Python File</b> di kanan atas, atau lewat terminal dengan perintah <code>python3 main.py</code>."
 ],
 "first": {
  "cmds": [
   "mkdir halo-python",
   "cd halo-python"
  ],
  "file": "main.py",
  "code": "print(\"Halo, Python!\")\nprint(\"Saya siap belajar coding! 🐍\")",
  "out": "Halo, Python!\nSaya siap belajar coding! 🐍",
  "run": [
   "python3 main.py"
  ],
  "note": "Di Windows, jalankan dengan <code>python main.py</code> atau <code>py main.py</code>. Nama file bebas selama berakhiran <code>.py</code>; <code>main.py</code> hanya kebiasaan yang rapi."
 },
 "site": {
  "path": "python/",
  "html": "Situs kelas ini bisa dibuka langsung, tetapi tombol <b>Jalankan</b> butuh server kecil. Di folder proyek (yang berisi <code>server.py</code>), jalankan perintah di bawah lalu buka <code>http://localhost:8000/python/</code>. Di Windows, ganti <code>python3</code> dengan <code>py</code> bila perlu.",
  "need": "Runner Python memakai Python 3 di komputermu sendiri, jadi tidak butuh internet. Pastikan <code>python3 --version</code> (atau <code>python --version</code> di Windows) sudah berjalan sebelum memulai server."
 },
 "trouble": [
  {
   "q": "<code>'python' is not recognized</code> / <code>command not found: python3</code>",
   "a": "Di Windows, coba <code>py --version</code>. Kalau itu berhasil, gunakan <code>py</code> untuk menjalankan file. Kalau keduanya gagal, pasang ulang Python dari python.org dan pastikan opsi <b>Add python.exe to PATH</b> dicentang. Di macOS/Linux, gunakan <code>python3</code>."
  },
  {
   "q": "<code>IndentationError: unexpected indent</code>",
   "a": "Python memakai <b>indentasi</b> (spasi di awal baris) untuk menandai blok kode. Gunakan 4 spasi secara konsisten di dalam <code>if</code>, <code>for</code>, <code>def</code>, dan jangan mencampur tab dengan spasi."
  },
  {
   "q": "<code>ModuleNotFoundError: No module named ...</code>",
   "a": "Kamu memakai library yang belum terpasang. Pasang dengan <code>python3 -m pip install nama-library</code> (Windows: <code>py -m pip install nama-library</code>), lalu jalankan lagi."
  },
  {
   "q": "Situs kelas menulis “Runner Python belum aktif”",
   "a": "Pastikan Python 3 sudah terpasang dan perintah <code>python3 --version</code> berjalan. Setelah itu jalankan ulang <code>python3 server.py</code> (atau buka ulang aplikasi desktop)."
  }
 ]
};
