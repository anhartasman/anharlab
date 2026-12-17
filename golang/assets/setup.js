/* Panduan setup — dipakai halaman #/setup (situs) dan slide Persiapan.
   Sumber isi sama dengan slide; ubah di sini lalu sinkronkan ke slides.html. */
window.SETUP = {
 "lang": "Go",
 "title": "Panduan Setup Go",
 "lead": "Sebelum menulis program Go di komputermu sendiri, siapkan beberapa alat berikut. Pilih sistem operasimu, lalu ikuti langkahnya dari atas ke bawah. Totalnya sekitar 10–15 menit.",
 "needs": [
  {
   "icon": "🐹",
   "name": "Go (toolchain)",
   "level": "wajib",
   "why": "Berisi compiler dan perintah <code>go</code> untuk menjalankan, menguji, dan membangun program.",
   "url": "https://go.dev/dl/",
   "link": "go.dev/dl"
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
   "name": "VS Code + ekstensi Go",
   "level": "disarankan",
   "why": "Editor gratis. Ekstensi <b>Go</b> (dari Go Team at Google) memberi pewarnaan, saran otomatis, dan perapian kode saat disimpan.",
   "url": "https://code.visualstudio.com/",
   "link": "code.visualstudio.com"
  },
  {
   "icon": "🐍",
   "name": "Python 3",
   "level": "opsional",
   "why": "Hanya untuk menjalankan situs kelas ini di komputermu (perintah <code>python3 server.py</code>) supaya tombol <b>Jalankan</b> bekerja.",
   "url": "https://www.python.org/downloads/",
   "link": "python.org"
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
     "title": "Unduh installer",
     "html": "Buka <a href=\"https://go.dev/dl/\" target=\"_blank\" rel=\"noopener\">go.dev/dl</a> dan pilih file <b>.msi</b> untuk Windows. Umumnya <code>windows-amd64</code>; pilih <code>arm64</code> kalau laptopmu memakai prosesor ARM.",
     "short": "Unduh file <b>.msi</b> dari go.dev/dl",
     "cmds": []
    },
    {
     "title": "Jalankan installer",
     "html": "Klik <b>Next</b> sampai selesai. Installer otomatis menambahkan Go ke PATH. Kalau kamu lebih suka memakai terminal, perintah <code>winget</code> di bawah melakukan hal yang sama.",
     "short": "Klik Next sampai selesai (PATH diatur otomatis)",
     "cmds": [
      "winget install --id GoLang.Go -e"
     ]
    },
    {
     "title": "Buka terminal baru lalu cek",
     "html": "Tutup semua jendela PowerShell (dan VS Code), lalu buka lagi supaya PATH yang baru terbaca. Ketik perintah di bawah; kalau muncul nomor versi, Go sudah siap.",
     "short": "Buka PowerShell <b>baru</b>, lalu cek versi",
     "cmds": [
      "go version"
     ]
    }
   ]
  },
  "macos": {
   "label": "macOS",
   "prompt": "$",
   "steps": [
    {
     "title": "Unduh installer",
     "html": "Buka <a href=\"https://go.dev/dl/\" target=\"_blank\" rel=\"noopener\">go.dev/dl</a> dan pilih file <b>.pkg</b>: <code>darwin-arm64</code> untuk Mac M1/M2/M3/M4, <code>darwin-amd64</code> untuk Mac Intel. Pengguna Homebrew cukup menjalankan perintah di bawah.",
     "short": "Unduh <b>.pkg</b> dari go.dev/dl (atau Homebrew)",
     "cmds": [
      "brew install go"
     ]
    },
    {
     "title": "Jalankan installer",
     "html": "Buka file .pkg dan ikuti petunjuknya. Go terpasang di <code>/usr/local/go</code> dan PATH diatur otomatis.",
     "short": "Buka file .pkg, ikuti petunjuk",
     "cmds": []
    },
    {
     "title": "Buka Terminal baru lalu cek",
     "html": "Tutup Terminal yang sedang terbuka, buka lagi, lalu cek versinya.",
     "short": "Buka Terminal <b>baru</b>, lalu cek versi",
     "cmds": [
      "go version"
     ]
    }
   ]
  },
  "linux": {
   "label": "Linux",
   "prompt": "$",
   "steps": [
    {
     "title": "Unduh & ekstrak",
     "html": "Unduh file <b>.tar.gz</b> untuk Linux dari <a href=\"https://go.dev/dl/\" target=\"_blank\" rel=\"noopener\">go.dev/dl</a>, lalu jalankan perintah ini di folder unduhan. Perintah ini menghapus Go lama (kalau ada) lalu memasang yang baru di <code>/usr/local/go</code>.",
     "short": "Unduh <b>.tar.gz</b>, ekstrak ke /usr/local",
     "cmds": [
      "sudo rm -rf /usr/local/go && sudo tar -C /usr/local -xzf go*.linux-amd64.tar.gz"
     ]
    },
    {
     "title": "Tambahkan ke PATH",
     "html": "Supaya perintah <code>go</code> dikenali di mana saja, tambahkan foldernya ke PATH lalu muat ulang profil. <code>sudo apt install golang-go</code> juga bisa, tetapi versinya sering tertinggal.",
     "short": "Tambahkan /usr/local/go/bin ke PATH",
     "cmds": [
      "echo 'export PATH=$PATH:/usr/local/go/bin' >> ~/.profile",
      "source ~/.profile"
     ]
    },
    {
     "title": "Cek versi",
     "html": "Kalau muncul nomor versi, Go sudah siap dipakai.",
     "short": "Cek versi",
     "cmds": [
      "go version"
     ]
    }
   ]
  }
 },
 "verify": [
  {
   "prompt": "$",
   "text": "go version"
  },
  {
   "output": "go version go1.xx.x linux/amd64   ← angka versi & OS bisa berbeda"
  },
  {
   "prompt": "$",
   "text": "go env GOPATH"
  },
  {
   "output": "/home/kamu/go"
  }
 ],
 "editor": [
  "Pasang <a href=\"https://code.visualstudio.com/\" target=\"_blank\" rel=\"noopener\">Visual Studio Code</a>.",
  "Buka menu <b>Extensions</b> (Ctrl/⌘ + Shift + X), cari <b>Go</b>, lalu pasang ekstensi dari <b>Go Team at Google</b>.",
  "Saat membuka file <code>.go</code> pertama kali, VS Code menawarkan alat tambahan (seperti <code>gopls</code>). Klik <b>Install All</b>.",
  "Pakai terminal bawaan VS Code lewat menu <b>Terminal → New Terminal</b> (Ctrl + `)."
 ],
 "first": {
  "cmds": [
   "mkdir halo-go",
   "cd halo-go",
   "go mod init halo-go"
  ],
  "file": "main.go",
  "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Halo, Gopher!\")\n}",
  "out": "Halo, Gopher!",
  "run": [
   "go run ."
  ],
  "note": "<code>go mod init</code> cukup sekali per proyek. Ia membuat file <code>go.mod</code> yang menandai folder ini sebagai proyek Go."
 },
 "site": {
  "path": "golang/",
  "html": "Situs kelas ini bisa dibuka langsung, tetapi tombol <b>Jalankan</b> butuh server kecil. Di folder kelas (yang berisi <code>server.py</code>), jalankan perintah di bawah lalu buka <code>http://localhost:8000/golang/</code>. Di Windows, ganti <code>python3</code> dengan <code>py</code>.",
  "need": "Runner Go mengirim kode ke Go Playground resmi, jadi butuh koneksi internet."
 },
 "trouble": [
  {
   "q": "<code>go</code> is not recognized / <code>command not found: go</code>",
   "a": "Terminal lama belum membaca PATH yang baru. Tutup semua terminal dan VS Code, lalu buka lagi. Di Linux, pastikan baris <code>export PATH=...</code> sudah ada di <code>~/.profile</code>, lalu logout dan login lagi."
  },
  {
   "q": "<code>go: go.mod file not found in current directory</code>",
   "a": "Kamu menjalankan <code>go run .</code> di folder yang belum menjadi proyek. Jalankan <code>go mod init nama-proyek</code> dulu, atau jalankan file langsung dengan <code>go run main.go</code>."
  },
  {
   "q": "VS Code gagal memasang alat (gopls)",
   "a": "Pastikan <code>go version</code> berjalan di terminal VS Code. Setelah itu tekan Ctrl/⌘ + Shift + P, pilih <b>Go: Install/Update Tools</b>, centang semua, lalu OK."
  },
  {
   "q": "Tombol Jalankan di situs kelas tidak bekerja",
   "a": "Buka situs lewat <code>python3 server.py</code> (bukan dengan klik dua kali file HTML), dan pastikan komputer terhubung ke internet."
  }
 ]
};
