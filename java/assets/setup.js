/* Panduan setup — dipakai halaman #/setup (situs) dan slide Persiapan.
   Sumber isi sama dengan slide; ubah di sini lalu sinkronkan ke slides.html. */
window.SETUP = {
 "lang": "Java",
 "title": "Panduan Setup Java",
 "lead": "Sebelum menulis program Java di komputermu sendiri, siapkan beberapa alat berikut. Pilih sistem operasimu, lalu ikuti langkahnya dari atas ke bawah. Totalnya sekitar 10–15 menit.",
 "needs": [
  {
   "icon": "☕",
   "name": "JDK 21 (atau 17)",
   "level": "wajib",
   "why": "<b>Java Development Kit</b> berisi <code>javac</code> (compiler) dan <code>java</code> (JVM). Pilih versi LTS. <b>JRE saja tidak cukup</b> karena tidak berisi <code>javac</code>.",
   "url": "https://adoptium.net/",
   "link": "adoptium.net (Temurin)"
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
   "name": "VS Code + Extension Pack for Java",
   "level": "disarankan",
   "why": "Editor gratis. <b>Extension Pack for Java</b> (Microsoft) memberi saran otomatis, tombol Run, dan debugger. IntelliJ IDEA juga pilihan yang bagus.",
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
     "title": "Unduh installer JDK",
     "html": "Buka <a href=\"https://adoptium.net/\" target=\"_blank\" rel=\"noopener\">adoptium.net</a> dan unduh <b>Temurin JDK 21 (LTS)</b> versi <b>.msi</b> untuk Windows x64. Kalau lebih suka terminal, perintah <code>winget</code> di bawah memasangnya langsung.",
     "short": "Unduh <b>Temurin JDK 21 .msi</b> dari adoptium.net",
     "cmds": [
      "winget install EclipseAdoptium.Temurin.21.JDK"
     ]
    },
    {
     "title": "Pasang, aktifkan PATH & JAVA_HOME",
     "html": "Di layar <b>Custom Setup</b>, pastikan <b>Add to PATH</b> dan <b>Set JAVA_HOME variable</b> ikut dipasang (klik ikonnya lalu pilih <i>Will be installed on local hard drive</i>). Lanjutkan sampai selesai.",
     "short": "Centang <b>Add to PATH</b> dan <b>Set JAVA_HOME</b>",
     "cmds": []
    },
    {
     "title": "Buka terminal baru lalu cek",
     "html": "Tutup semua jendela PowerShell (dan VS Code), buka lagi, lalu cek <b>dua</b> perintah ini. Keduanya harus menampilkan versi yang sama.",
     "short": "Buka PowerShell <b>baru</b>, cek java & javac",
     "cmds": [
      "java -version",
      "javac -version"
     ]
    }
   ]
  },
  "macos": {
   "label": "macOS",
   "prompt": "$",
   "steps": [
    {
     "title": "Unduh installer JDK",
     "html": "Buka <a href=\"https://adoptium.net/\" target=\"_blank\" rel=\"noopener\">adoptium.net</a> dan unduh <b>Temurin JDK 21</b> versi <b>.pkg</b>: <code>aarch64</code> untuk Mac M1/M2/M3/M4, <code>x64</code> untuk Mac Intel. Pengguna Homebrew cukup menjalankan perintah di bawah.",
     "short": "Unduh <b>Temurin JDK 21 .pkg</b> (atau Homebrew)",
     "cmds": [
      "brew install --cask temurin@21"
     ]
    },
    {
     "title": "Jalankan installer",
     "html": "Buka file .pkg dan ikuti petunjuknya. JDK terpasang di <code>/Library/Java/JavaVirtualMachines</code> dan langsung dikenali oleh Terminal.",
     "short": "Buka file .pkg, ikuti petunjuk",
     "cmds": []
    },
    {
     "title": "Buka Terminal baru lalu cek",
     "html": "Cek <b>dua</b> perintah ini. Keduanya harus menampilkan versi yang sama.",
     "short": "Buka Terminal <b>baru</b>, cek java & javac",
     "cmds": [
      "java -version",
      "javac -version"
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
     "html": "Ubuntu/Debian memakai perintah pertama; Fedora memakai perintah kedua. Pastikan paket yang dipasang berakhiran <b>-jdk</b> / <b>-devel</b>, bukan hanya JRE.",
     "short": "Pasang paket <b>openjdk-21-jdk</b>",
     "cmds": [
      "sudo apt update && sudo apt install openjdk-21-jdk",
      "sudo dnf install java-21-openjdk-devel"
     ]
    },
    {
     "title": "Pilih versi default (kalau ada beberapa)",
     "html": "Kalau komputer punya beberapa versi Java, pilih JDK 21 sebagai default untuk <code>java</code> dan <code>javac</code>.",
     "short": "Pilih versi default bila perlu",
     "cmds": [
      "sudo update-alternatives --config java",
      "sudo update-alternatives --config javac"
     ]
    },
    {
     "title": "Cek versi",
     "html": "Keduanya harus menampilkan versi yang sama.",
     "short": "Cek java & javac",
     "cmds": [
      "java -version",
      "javac -version"
     ]
    }
   ]
  }
 },
 "verify": [
  {
   "prompt": "$",
   "text": "java -version"
  },
  {
   "output": "openjdk version \"21.0.x\" ...   ← angka versi bisa berbeda"
  },
  {
   "prompt": "$",
   "text": "javac -version"
  },
  {
   "output": "javac 21.0.x"
  }
 ],
 "editor": [
  "Pasang <a href=\"https://code.visualstudio.com/\" target=\"_blank\" rel=\"noopener\">Visual Studio Code</a>.",
  "Buka menu <b>Extensions</b> (Ctrl/⌘ + Shift + X), cari <b>Extension Pack for Java</b> dari <b>Microsoft</b>, lalu pasang.",
  "Buka folder proyekmu (<b>File → Open Folder</b>). Di atas <code>main</code> akan muncul tombol <b>Run | Debug</b>.",
  "Terminal bawaan VS Code ada di menu <b>Terminal → New Terminal</b> (Ctrl + `)."
 ],
 "first": {
  "cmds": [
   "mkdir halo-java",
   "cd halo-java"
  ],
  "file": "Main.java",
  "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Halo, Java!\");\n    }\n}",
  "out": "Halo, Java!",
  "run": [
   "java Main.java"
  ],
  "note": "Sejak Java 11, <code>java Main.java</code> mengompilasi sekaligus menjalankan. Cara klasiknya dua langkah: <code>javac Main.java</code> lalu <code>java Main</code>. Nama file harus sama dengan nama <code>public class</code>."
 },
 "site": {
  "path": "java/",
  "html": "Situs kelas ini bisa dibuka langsung, tetapi tombol <b>Jalankan</b> butuh server kecil. Di folder kelas (yang berisi <code>server.py</code>), jalankan perintah di bawah lalu buka <code>http://localhost:8000/java/</code>. Di Windows, ganti <code>python3</code> dengan <code>py</code>.",
  "need": "Runner Java memakai JDK di komputermu sendiri (minimal JDK 11), jadi tidak butuh internet. Kalau ada beberapa JDK, atur <code>JAVA_HOME</code> sebelum menjalankan server."
 },
 "trouble": [
  {
   "q": "<code>java</code> jalan, tapi <code>javac</code> is not recognized",
   "a": "Yang terpasang hanya JRE, atau PATH belum mengarah ke folder <code>bin</code> milik JDK. Pasang JDK (bukan JRE), lalu buka terminal baru."
  },
  {
   "q": "<code>class Main is public, should be declared in a file named Main.java</code>",
   "a": "Nama file harus sama persis dengan nama <code>public class</code>, termasuk huruf besar-kecilnya."
  },
  {
   "q": "<code>UnsupportedClassVersionError</code>",
   "a": "Kode dikompilasi dengan <code>javac</code> yang lebih baru daripada <code>java</code> yang menjalankannya. Samakan versinya: cek <code>java -version</code> dan <code>javac -version</code>."
  },
  {
   "q": "Situs kelas menulis “Runner Java belum aktif”",
   "a": "Pasang JDK 11 atau lebih baru, buka terminal baru, lalu jalankan ulang <code>python3 server.py</code>."
  }
 ]
};
