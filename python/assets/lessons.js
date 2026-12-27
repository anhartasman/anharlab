window.DATA = {
  modules: [
    {
      id: "fondasi",
      no: "01",
      title: "Fondasi Python",
      desc: "Kenalan dengan Python, pasang di komputermu, lalu pahami variabel, angka, teks, operator, dan input.",
      color: "cyan"
    },
    {
      id: "alur",
      no: "02",
      title: "Alur Program",
      desc: "Ambil keputusan dengan if/elif/else, ulangi pekerjaan dengan for dan while, lalu bungkus logika dengan fungsi.",
      color: "mint"
    },
    {
      id: "data",
      no: "03",
      title: "Mengolah Data",
      desc: "Simpan banyak nilai dengan list dan dictionary, lalu olah teks dengan string.",
      color: "amber"
    },
    {
      id: "proyek",
      no: "04",
      title: "Kebiasaan Baik & Proyek",
      desc: "Tangani error dengan try/except, kenali file dan modul, lalu buat proyek mini pertamamu.",
      color: "violet"
    }
  ],

  lessons: [
    /* ================================================================== */
    {
      id: "kenalan",
      module: "fondasi",
      order: 1,
      title: "Kenalan dengan Python",
      subtitle: "Mengenal bahasa yang mudah dibaca, seru dipakai, dan sangat cocok untuk pemula.",
      duration: 7,
      level: "Pemula",
      goals: [
        "Mengetahui apa itu Python dan kenapa banyak dipakai",
        "Memahami cara Python membaca dan menjalankan kode",
        "Melihat program pertama dan memilih cara belajar yang menyenangkan"
      ],
      blocks: [
        {
          t: "lead",
          html: "Python adalah bahasa pemrograman yang terkenal karena <strong>mudah dibaca</strong>. Kodenya pendek dan mirip bahasa Inggris sehari-hari, sehingga cocok sekali untuk orang yang baru mulai belajar coding. Python dibuat oleh Guido van Rossum dan dirilis pertama kali tahun 1991."
        },
        { t: "h2", text: "Program Python pertamamu" },
        {
          t: "p",
          html: "Sebelum masuk teori, lihat dulu betapa sederhananya Python. Program ini hanya meminta komputer mencetak sebuah kalimat:"
        },
        {
          t: "code",
          file: "main.py",
          code: `print("Halo, dunia!")
print("Aku sedang belajar Python.")`,
          out: "Halo, dunia!\nAku sedang belajar Python."
        },
        {
          t: "p",
          html: "Cuma dua baris! Bandingkan dengan bahasa lain yang mungkin pernah kamu lihat di internet—di Python kita tidak perlu menulis banyak tanda baca. Perintah <code>print</code> berarti “cetak ke layar”."
        },
        { t: "h2", text: "Bagaimana Python menjalankan kode?" },
        {
          t: "p",
          html: "Bayangkan resep masakan. Kamu menulis langkah-langkahnya di kertas, lalu seorang koki membacanya dari atas ke bawah dan mengerjakan satu per satu. Di sini, <strong>kamu</strong> adalah penulis resep, <strong>kode Python</strong> adalah resepnya, dan <strong>interpreter Python</strong> adalah kokinya."
        },
        {
          t: "list",
          style: "numbered",
          items: [
            "Kamu menulis kode di file berakhiran <code>.py</code>, misalnya <code>main.py</code>.",
            "Kamu menjalankan file itu dengan perintah <code>python3 main.py</code> (di Windows sering cukup <code>python main.py</code>).",
            "Interpreter Python membaca kode dari atas ke bawah, baris demi baris.",
            "Kalau ada perintah yang bisa dikerjakan, hasilnya muncul di layar. Kalau ada yang salah, Python memberi pesan error yang menjelaskan masalahnya."
          ]
        },
        {
          t: "table",
          head: ["Istilah", "Artinya dengan bahasa sederhana"],
          rows: [
            ["<strong>Python</strong>", "Bahasa yang kita pakai untuk memberi perintah ke komputer"],
            ["<strong>File .py</strong>", "Tempat menyimpan kode Python, seperti buku catatan"],
            ["<strong>Interpreter</strong>", "Program yang membaca dan menjalankan kode kita"],
            ["<strong>Output</strong>", "Hasil yang muncul di layar setelah program jalan"],
            ["<strong>Error</strong>", "Pesan dari Python kalau ada yang belum benar di kode kita"]
          ]
        },
        {
          t: "note",
          kind: "info",
          title: "Tidak perlu menghafal semuanya",
          html: "Programmer berpengalaman pun sering membuka dokumentasi dan mencari contoh di internet. Yang penting adalah kamu paham cara berpikirnya, bukan menghafal semua perintah."
        },
        { t: "h2", text: "Kenapa Python cocok untuk pemula?" },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong>Mudah dibaca.</strong> Perintahnya mirip bahasa Inggris: <code>if</code>, <code>for</code>, <code>print</code>, <code>input</code>.",
            "<strong>Sedikit tanda baca.</strong> Tidak perlu titik koma atau kurung kurawal di mana-mana. Blok kode cukup ditandai dengan spasi yang rapi.",
            "<strong>Cepat dicoba.</strong> Tulis beberapa baris, jalankan, langsung lihat hasilnya. Tidak ada proses kompilasi rumit.",
            "<strong>Banyak bidang.</strong> Python dipakai untuk membuat website, mengolah data, automasi pekerjaan, membuat game sederhana, robotika, sampai kecerdasan buatan.",
            "<strong>Komunitas besar.</strong> Kalau kamu bingung, jawaban dan contoh biasanya mudah ditemukan."
          ]
        },
        { t: "h2", text: "Cara belajar yang paling menyenangkan" },
        {
          t: "list",
          style: "numbered",
          items: [
            "<strong>Baca sedikit, langsung coba.</strong> Setiap contoh kode di materi ini bisa dibuka ke Playground lewat tombol <em>Coba</em>.",
            "<strong>Ketik ulang, jangan hanya menyalin.</strong> Tangan dan otak jadi lebih terbiasa dengan sintaksnya.",
            "<strong>Ubah satu hal kecil.</strong> Ganti teksnya, ganti angkanya, lalu tebak apa yang akan terjadi sebelum menekan Jalankan.",
            "<strong>Anggap error sebagai petunjuk.</strong> Error bukan tanda kamu bodoh, tetapi cara Python memberi tahu bagian mana yang perlu diperbaiki."
          ]
        },
        {
          t: "tip",
          title: "Aturan emas saat belajar",
          html: "Tidak apa-apa kalau belum paham di percobaan pertama. Programmer biasanya mencoba, salah, membaca pesan error, memperbaiki, lalu mencoba lagi. Itu memang proses belajarnya!"
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa tugas interpreter Python?",
              options: [
                "Menggambar tampilan website",
                "Membaca dan menjalankan kode Python baris demi baris",
                "Menyimpan file ke internet",
                "Mengganti bahasa Indonesia menjadi bahasa Inggris"
              ],
              answer: 1,
              explain: "Interpreter membaca kode Python dari atas ke bawah lalu menjalankannya. Ia tidak perlu mengompilasi manual seperti bahasa lain."
            },
            {
              q: "Apa perintah Python untuk mencetak teks ke layar?",
              options: ["say()", "console.log()", "print()", "echo()"],
              answer: 2,
              explain: "Di Python, perintah untuk mencetak sesuatu ke layar adalah print(). Isi teksnya ditulis di dalam tanda kurung dan tanda kutip."
            },
            {
              q: "File kode Python biasanya berakhiran...",
              options: [".java", ".py", ".go", ".html"],
              answer: 1,
              explain: "File kode Python memakai akhiran .py, misalnya main.py."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "setup",
      module: "fondasi",
      order: 2,
      title: "Pasang Python & Program Pertama",
      subtitle: "Menyiapkan Python di komputermu, lalu membedah program pertama baris demi baris.",
      duration: 10,
      level: "Pemula",
      goals: [
        "Memasang Python 3.10+ dan memeriksa versinya",
        "Menulis serta menjalankan file Python pertama",
        "Memahami arti print, tanda kutip, komentar, dan pesan error"
      ],
      blocks: [
        {
          t: "lead",
          html: "Untuk mencoba kode di komputer sendiri, kita butuh <strong>Python 3</strong> dan tempat menulis kode (editor). Banyak komputer sudah memiliki Python; kita tinggal memeriksa atau memasangnya."
        },
        {
          t: "note",
          kind: "tip",
          title: "Panduan instalasi lengkap",
          html: "<p>Butuh langkah khusus untuk Windows, macOS, atau Linux? Buka <a href=\"#/setup\">Panduan Setup Python</a>. Di sana ada daftar alat, perintah yang bisa disalin, dan solusi masalah umum.</p>"
        },
        { t: "h2", text: "1. Pasang Python 3" },
        {
          t: "list",
          style: "numbered",
          items: [
            "Buka <a href=\"https://www.python.org/downloads/\" target=\"_blank\" rel=\"noopener\">python.org/downloads</a>, lalu klik tombol unduh Python 3 terbaru.",
            "<strong>Pengguna Windows:</strong> di layar pertama installer, centang <strong>Add python.exe to PATH</strong> sebelum menekan <em>Install Now</em>. Ini membuat perintah <code>python</code> bisa dipakai di terminal.",
            "<strong>Pengguna macOS:</strong> unduh installer <code>.pkg</code> universal2 dan ikuti langkahnya. Setelah itu gunakan perintah <code>python3</code>.",
            "<strong>Pengguna Linux:</strong> Python biasanya sudah terpasang. Kalau belum, pasang paket <code>python3</code> lewat package manager.",
            "Tutup semua terminal dan editor, lalu buka lagi supaya perubahan dikenali."
          ]
        },
        {
          t: "terminal",
          title: "Memeriksa versi Python",
          lines: [
            { prompt: "$", text: "python3 --version" },
            { output: "Python 3.12.4   ← angka versi bisa berbeda" },
            { output: "Di Windows, coba: python --version  atau  py --version" }
          ]
        },
        {
          t: "p",
          html: "Kalau muncul nomor versi <strong>3.10 atau lebih baru</strong>, kamu sudah siap. Kalau muncul pesan “tidak dikenali”, buka <a href=\"#/setup\">Panduan Setup Python</a>."
        },
        { t: "h2", text: "2. Menulis dan menjalankan program" },
        {
          t: "p",
          html: "Buat folder baru untuk latihan, misalnya <code>latihan-python</code>. Di dalamnya, buat file bernama <code>main.py</code>, lalu tulis kode ini:"
        },
        {
          t: "code",
          file: "main.py",
          code: `print("Halo, Python!")`,
          out: "Halo, Python!"
        },
        {
          t: "p",
          html: "Buka terminal di folder tersebut, lalu jalankan:"
        },
        {
          t: "terminal",
          title: "Menjalankan program",
          lines: [
            { prompt: "$", text: "python3 main.py" },
            { output: "Halo, Python!" },
            { output: "Di Windows: python main.py  atau  py main.py" }
          ]
        },
        { t: "h2", text: "3. Membedah program pertama" },
        {
          t: "table",
          head: ["Bagian kode", "Fungsinya"],
          rows: [
            ["<code>print</code>", "Nama perintah untuk mencetak sesuatu ke layar"],
            ["<code>( ... )</code>", "Tanda kurung yang membungkus apa yang mau dicetak"],
            ["<code>\"Halo, Python!\"</code>", "Teks yang dicetak. Teks selalu diapit tanda kutip, bisa kutip dua atau kutip satu"],
            ["Tidak ada titik koma", "Python tidak membutuhkan titik koma di akhir baris"]
          ]
        },
        {
          t: "code",
          file: "main.py",
          code: `print("Halo!")
print("Namaku Python.")
print("Senang berkenalan!")
print("Baris ini", "digabung", "dengan koma")`,
          out: "Halo!\nNamaku Python.\nSenang berkenalan!\nBaris ini digabung dengan koma"
        },
        {
          t: "p",
          html: "Kalau <code>print</code> diberi beberapa nilai dipisahkan koma, Python otomatis memberi spasi di antaranya. Setiap <code>print</code> juga otomatis pindah baris setelah selesai."
        },
        {
          t: "fill",
          prompt: "Lengkapi kode agar mencetak kalimat: Halo, Python!",
          before: "print(\"",
          answer: "Halo, Python!",
          after: "\")",
          placeholder: "teks",
          explain: "Teks harus ditulis di dalam tanda kutip dan diapit tanda kurung setelah print."
        },
        { t: "h2", text: "4. Komentar dan menghadapi error" },
        {
          t: "p",
          html: "Komentar adalah catatan untuk manusia. Python mengabaikan apa pun setelah tanda pagar <code>#</code> sampai akhir baris. Komentar berguna untuk menjelaskan maksud kode."
        },
        {
          t: "code",
          file: "main.py",
          code: `# Program pertamaku
print("Halo, dunia!")  # komentar setelah kode juga boleh
# print("Baris ini tidak akan dijalankan")`,
          out: "Halo, dunia!"
        },
        {
          t: "p",
          html: "Sekarang coba sengaja buat kesalahan kecil: hapus tanda kurung penutup. Python akan menampilkan <code>SyntaxError</code> beserta nomor baris dan petunjuk. Tugas kita hanya membaca pesannya, lalu memperbaiki."
        },
        {
          t: "warning",
          title: "Pesan error adalah teman",
          html: "Contoh pesan: <code>SyntaxError: '(' was never closed</code>. Artinya tanda kurung buka belum ditutup. Tenang saja—hampir semua programmer melihat error setiap hari. Baca pesannya, cari nomor barisnya, lalu perbaiki."
        },
        {
          t: "tip",
          title: "Gunakan tombol Coba",
          html: "Semua contoh kode di materi ini bisa dibuka ke Playground lewat tombol <strong>Coba</strong>. Di sana kamu bisa mengubah kode dan langsung menjalankannya."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Perintah apa yang dipakai untuk menjalankan file main.py di macOS atau Linux?",
              options: ["run main.py", "python3 main.py", "open main.py", "compile main.py"],
              answer: 1,
              explain: "Di macOS dan Linux, perintahnya adalah python3 main.py. Di Windows biasanya python main.py atau py main.py."
            },
            {
              q: "Apa fungsi tanda # dalam kode Python?",
              options: [
                "Membuat teks menjadi tebal",
                "Menandai komentar yang diabaikan Python",
                "Menjalankan program lebih cepat",
                "Memisahkan dua file"
              ],
              answer: 1,
              explain: "Semua teks setelah # sampai akhir baris dianggap komentar dan tidak dijalankan oleh Python."
            },
            {
              q: "Apa yang akan dicetak oleh: print(\"Saya\", \"suka\", \"Python\")?",
              options: ["SayasukasPython", "Saya suka Python", "Saya, suka, Python", "Terjadi error"],
              answer: 1,
              explain: "print dengan beberapa nilai dipisahkan koma akan mencetaknya dengan spasi di antara nilai."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "variabel",
      module: "fondasi",
      order: 3,
      title: "Variabel & Tipe Data",
      subtitle: "Menyimpan informasi di dalam “kotak berlabel” dan mengenal jenis-jenis nilai di Python.",
      duration: 10,
      level: "Pemula",
      goals: [
        "Membuat variabel dengan nama yang baik",
        "Mengenal tipe data int, float, str, bool, dan None",
        "Mengubah nilai variabel serta mengonversi tipe data"
      ],
      blocks: [
        {
          t: "lead",
          html: "Bayangkan kamu punya beberapa kotak plastik di kamar. Setiap kotak diberi label: “alat tulis”, “baju”, “makanan”. <strong>Variabel</strong> di Python persis seperti kotak berlabel itu: namanya kita tentukan sendiri, dan isinya bisa berupa angka, teks, atau nilai lain."
        },
        { t: "h2", text: "Membuat variabel" },
        {
          t: "code",
          file: "main.py",
          code: `nama = "Rina"
umur = 17
tinggi = 158.5
sudah_belajar = False

print("Nama:", nama)
print("Umur:", umur)
print("Tinggi:", tinggi)
print("Sudah belajar?", sudah_belajar)`,
          out: "Nama: Rina\nUmur: 17\nTinggi: 158.5\nSudah belajar? False"
        },
        {
          t: "p",
          html: "Tanda <code>=</code> di sini bukan berarti “sama dengan” seperti pelajaran matematika. Tanda itu berarti <strong>“masukkan nilai di kanan ke dalam variabel di kiri”</strong>. Kita membaca <code>nama = \"Rina\"</code> sebagai: “variabel <em>nama</em> diisi teks Rina”."
        },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong>Gunakan huruf kecil dan garis bawah.</strong> Contoh: <code>nama_lengkap</code>, <code>total_harga</code>.",
            "<strong>Tidak boleh diawali angka.</strong> <code>1nama</code> salah; <code>nama1</code> boleh.",
            "<strong>Tidak boleh ada spasi.</strong> Gunakan <code>_</code> sebagai pengganti spasi.",
            "<strong>Huruf besar dan kecil berbeda.</strong> <code>Nama</code> dan <code>nama</code> dianggap dua variabel berbeda."
          ]
        },
        { t: "h2", text: "Tipe data dasar" },
        {
          t: "table",
          head: ["Tipe", "Contoh", "Penjelasan singkat"],
          rows: [
            ["<code>int</code>", "<code>17</code>, <code>-3</code>, <code>1000</code>", "Bilangan bulat (tanpa koma desimal)"],
            ["<code>float</code>", "<code>158.5</code>, <code>3.14</code>", "Bilangan desimal (menggunakan titik)"],
            ["<code>str</code>", "<code>\"Halo\"</code>, <code>'Rina'</code>", "Teks, diapit tanda kutip"],
            ["<code>bool</code>", "<code>True</code>, <code>False</code>", "Ya atau tidak; hanya dua kemungkinan"],
            ["<code>None</code>", "<code>None</code>", "Belum ada nilai / kosong secara sengaja"]
          ]
        },
        {
          t: "code",
          file: "main.py",
          code: `print(type(17).__name__)
print(type(158.5).__name__)
print(type("Halo").__name__)
print(type(True).__name__)`,
          out: "int\nfloat\nstr\nbool"
        },
        {
          t: "p",
          html: "Fungsi <code>type()</code> berguna untuk mengecek tipe sebuah nilai. Kamu tidak perlu menghafal semua tipe sekarang—yang penting tahu bahwa angka dan teks diperlakukan berbeda oleh Python."
        },
        { t: "h2", text: "Mengubah isi variabel" },
        {
          t: "code",
          file: "main.py",
          code: `skor = 80
print("Awal:", skor)

skor = skor + 10
print("Setelah bonus:", skor)

skor = 100
print("Diganti total:", skor)`,
          out: "Awal: 80\nSetelah bonus: 90\nDiganti total: 100"
        },
        {
          t: "p",
          html: "Isi variabel boleh diganti kapan saja. Pada <code>skor = skor + 10</code>, Python menghitung dulu <code>skor + 10</code> memakai nilai lama (80 + 10 = 90), lalu menyimpan hasilnya kembali ke <code>skor</code>."
        },
        { t: "h2", text: "Mengubah tipe data (konversi)" },
        {
          t: "code",
          file: "main.py",
          code: `umur_teks = "17"
umur_angka = int(umur_teks)

print(umur_angka + 1)
print(float("3.5") + 1)
print("Umurku " + str(umur_angka) + " tahun")`,
          out: "18\n4.5\nUmurku 17 tahun"
        },
        {
          t: "p",
          html: "Teks <code>\"17\"</code> dan angka <code>17</code> itu berbeda. Teks tidak bisa dijumlahkan dengan angka. Karena itu kita memakai <code>int()</code> untuk mengubah teks angka menjadi bilangan bulat, <code>float()</code> untuk desimal, dan <code>str()</code> untuk mengubah nilai menjadi teks."
        },
        {
          t: "fill",
          prompt: "Lengkapi agar teks \"17\" diubah menjadi bilangan bulat, lalu ditambah 1.",
          before: "umur = ",
          answer: "int(\"17\")",
          after: "\nprint(umur + 1)",
          placeholder: "konversi",
          explain: "int(\"17\") mengubah teks \"17\" menjadi angka 17 sehingga bisa dijumlahkan."
        },
        {
          t: "order",
          prompt: "Susun langkah agar program menyapa nama, lalu mencetak umur tahun depan.",
          correct: [
            "nama = \"Budi\"",
            "umur = 16",
            "umur_tahun_depan = umur + 1",
            "print(\"Halo,\", nama)",
            "print(\"Tahun depan umurmu\", umur_tahun_depan)"
          ],
          explain: "Variabel dibuat lebih dulu, lalu dihitung, baru dicetak. Urutan ini membuat program mudah dibaca."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Manakah nama variabel yang benar di Python?",
              options: ["2nama", "nama lengkap", "nama_lengkap", "nama-lengkap"],
              answer: 2,
              explain: "Nama variabel tidak boleh diawali angka, tidak boleh berspasi, dan sebaiknya memakai garis bawah. nama_lengkap adalah pilihan yang benar."
            },
            {
              q: "Tipe data untuk teks \"Halo\" adalah...",
              options: ["int", "float", "str", "bool"],
              answer: 2,
              explain: "Teks yang diapit tanda kutip memiliki tipe str (string)."
            },
            {
              q: "Apa hasil dari int(\"7\") + 3?",
              options: ["\"73\"", "10", "Error", "7 + 3"],
              answer: 1,
              explain: "int(\"7\") mengubah teks \"7\" menjadi angka 7. Lalu 7 + 3 = 10."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "operator-input",
      module: "fondasi",
      order: 4,
      title: "Operator & Input Pengguna",
      subtitle: "Berhitung dengan Python, membandingkan nilai, lalu membuat program yang bisa diajak bicara lewat input().",
      duration: 11,
      level: "Pemula",
      goals: [
        "Memakai operator aritmetika dan memahami urutan pengerjaannya",
        "Menggunakan operator perbandingan dan logika",
        "Menerima input dari pengguna dan mengubahnya ke tipe yang tepat"
      ],
      blocks: [
        {
          t: "lead",
          html: "Program yang seru bukan hanya menampilkan teks, tetapi juga bisa <strong>menghitung</strong> dan <strong>bertanya</strong> kepada pengguna. Di materi ini kita belajar dua hal itu: operator untuk mengolah nilai, dan <code>input()</code> untuk membaca ketikan pengguna."
        },
        { t: "h2", text: "Operator aritmetika" },
        {
          t: "table",
          head: ["Operator", "Artinya", "Contoh", "Hasil"],
          rows: [
            ["<code>+</code>", "Tambah", "<code>7 + 3</code>", "<code>10</code>"],
            ["<code>-</code>", "Kurang", "<code>7 - 3</code>", "<code>4</code>"],
            ["<code>*</code>", "Kali", "<code>7 * 3</code>", "<code>21</code>"],
            ["<code>/</code>", "Bagi (hasil desimal)", "<code>7 / 2</code>", "<code>3.5</code>"],
            ["<code>//</code>", "Bagi bulat (dibulatkan ke bawah)", "<code>7 // 2</code>", "<code>3</code>"],
            ["<code>%</code>", "Sisa bagi", "<code>7 % 2</code>", "<code>1</code>"],
            ["<code>**</code>", "Pangkat", "<code>2 ** 3</code>", "<code>8</code>"]
          ]
        },
        {
          t: "code",
          file: "main.py",
          code: `a = 17
b = 5

print("Tambah:", a + b)
print("Bagi:", a / b)
print("Bagi bulat:", a // b)
print("Sisa bagi:", a % b)
print("Pangkat:", a ** b)`,
          out: "Tambah: 22\nBagi: 3.4\nBagi bulat: 3\nSisa bagi: 2\nPangkat: 1419857"
        },
        {
          t: "p",
          html: "Perhatikan tanda <code>/</code> dan <code>//</code>. Satu garis miring selalu menghasilkan desimal, sedangkan dua garis miring membuang bagian desimal. Operator <code>%</code> sangat berguna untuk mengecek bilangan genap/ganjil: kalau <code>angka % 2 == 0</code>, berarti genap."
        },
        {
          t: "code",
          file: "main.py",
          code: `print(2 + 3 * 4)
print((2 + 3) * 4)`,
          out: "14\n20"
        },
        {
          t: "p",
          html: "Python mengikuti urutan pengerjaan matematika: perkalian dan pembagian dikerjakan lebih dulu daripada penjumlahan. Gunakan tanda kurung kalau ingin mengubah urutannya."
        },
        { t: "h2", text: "Membandingkan nilai" },
        {
          t: "table",
          head: ["Operator", "Artinya", "Contoh", "Hasil"],
          rows: [
            ["<code>==</code>", "Sama dengan?", "<code>5 == 5</code>", "<code>True</code>"],
            ["<code>!=</code>", "Tidak sama dengan?", "<code>5 != 3</code>", "<code>True</code>"],
            ["<code>&gt;</code>", "Lebih besar?", "<code>5 &gt; 8</code>", "<code>False</code>"],
            ["<code>&lt;</code>", "Lebih kecil?", "<code>5 &lt; 8</code>", "<code>True</code>"],
            ["<code>&gt;=</code>", "Lebih besar atau sama?", "<code>5 &gt;= 5</code>", "<code>True</code>"],
            ["<code>&lt;=</code>", "Lebih kecil atau sama?", "<code>5 &lt;= 4</code>", "<code>False</code>"]
          ]
        },
        {
          t: "p",
          html: "Perhatikan bedanya <code>=</code> (mengisi variabel) dengan <code>==</code> (bertanya apakah dua nilai sama). Ini sering tertukar saat awal belajar, jadi biasakan membaca kode dengan teliti."
        },
        {
          t: "code",
          file: "main.py",
          code: `umur = 18
punya_tiket = True

print("Cukup umur?", umur >= 17)
print("Boleh masuk?", umur >= 17 and punya_tiket)
print("Tidak punya tiket?", not punya_tiket)`,
          out: "Cukup umur? True\nBoleh masuk? True\nTidak punya tiket? False"
        },
        { t: "h2", text: "Menerima input dari pengguna" },
        {
          t: "p",
          html: "Fungsi <code>input()</code> menampilkan pertanyaan, lalu menunggu pengguna mengetik jawaban dan menekan Enter. Bayangkan seperti formulir: pertanyaan kita tulis di dalam kurung, jawabannya disimpan ke variabel."
        },
        {
          t: "code",
          file: "main.py",
          stdin: "Sari\n17",
          code: `nama = input("Siapa namamu? ")
umur_teks = input("Berapa umurmu? ")
umur = int(umur_teks)

print("Halo,", nama + "!")
print("Tahun depan umurmu", umur + 1, "tahun.")`,
          out: "Siapa namamu? Berapa umurmu? Halo, Sari!\nTahun depan umurmu 18 tahun."
        },
        {
          t: "warning",
          title: "input() selalu menghasilkan teks",
          html: "Apa pun yang diketik pengguna, <code>input()</code> mengembalikannya sebagai <code>str</code> (teks). Kalau ingin menghitung, ubah dulu dengan <code>int()</code> atau <code>float()</code>. Tanpa itu, <code>\"17\" + 1</code> akan error."
        },
        {
          t: "code",
          file: "main.py",
          stdin: "Sari\n17",
          code: `nama = input("Siapa namamu? ")
umur = int(input("Berapa umurmu? "))

print(f"Halo, {nama}! Tahun depan umurmu {umur + 1} tahun.")`,
          out: "Siapa namamu? Berapa umurmu? Halo, Sari! Tahun depan umurmu 18 tahun."
        },
        {
          t: "p",
          html: "Teks yang diawali huruf <code>f</code> sebelum tanda kutip disebut <strong>f-string</strong>. Dengan f-string, kita bisa menyisipkan nilai variabel atau hasil hitungan langsung ke dalam kalimat memakai kurung kurawal <code>{...}</code>. Nanti kita bahas lebih dalam di materi String."
        },
        {
          t: "fill",
          prompt: "Lengkapi agar program membaca umur sebagai angka bulat.",
          before: "umur = int(",
          answer: "input(\"Umur: \")",
          after: ")",
          placeholder: "input",
          explain: "int(input(...)) membaca ketikan lalu langsung mengubahnya menjadi bilangan bulat."
        },
        {
          t: "order",
          prompt: "Susun program yang membaca harga dan jumlah barang, lalu mencetak totalnya.",
          correct: [
            "harga = int(input(\"Harga barang: \"))",
            "jumlah = int(input(\"Berapa banyak? \"))",
            "total = harga * jumlah",
            "print(\"Total bayar:\", total)"
          ],
          explain: "Kedua input diubah ke angka, lalu dikalikan, dan hasilnya dicetak."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa hasil dari 17 // 5?",
              options: ["3.4", "3", "2", "4"],
              answer: 1,
              explain: "// adalah pembagian bulat. 17 dibagi 5 adalah 3 sisa 2, sehingga hasil // adalah 3."
            },
            {
              q: "Apa tipe data hasil dari input(\"Nama: \")?",
              options: ["int", "float", "str", "bool"],
              answer: 2,
              explain: "input() selalu mengembalikan teks (str), walaupun pengguna mengetik angka."
            },
            {
              q: "Apa hasil dari 5 % 2?",
              options: ["2.5", "2", "1", "0"],
              answer: 2,
              explain: "% adalah sisa bagi. 5 dibagi 2 hasilnya 2 sisa 1, jadi 5 % 2 = 1."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "percabangan",
      module: "alur",
      order: 5,
      title: "Mengambil Keputusan: if, elif, else",
      subtitle: "Membuat program memilih jalan yang berbeda, seperti rambu lalu lintas di persimpangan.",
      duration: 10,
      level: "Pemula",
      goals: [
        "Menulis percabangan dengan if, elif, dan else",
        "Memahami peran indentasi (spasi di awal baris)",
        "Menggabungkan beberapa kondisi dengan and, or, dan not"
      ],
      blocks: [
        {
          t: "lead",
          html: "Di jalan raya, kita berhenti kalau lampu merah, jalan kalau lampu hijau, dan bersiap kalau lampu kuning. Program juga bisa mengambil keputusan seperti itu. Dengan <code>if</code>, kita memberitahu Python: “<strong>jika</strong> kondisi ini benar, kerjakan perintah berikut; kalau tidak, lewati atau kerjakan yang lain.”"
        },
        { t: "h2", text: "if: jika kondisinya benar" },
        {
          t: "code",
          file: "main.py",
          code: `nilai = 80

if nilai >= 75:
    print("Selamat, kamu lulus!")
    print("Kerja bagus!")

print("Program selesai.")`,
          out: "Selamat, kamu lulus!\nKerja bagus!\nProgram selesai."
        },
        {
          t: "p",
          html: "Perhatikan tiga hal penting di kode itu:"
        },
        {
          t: "list",
          style: "numbered",
          items: [
            "Baris <code>if</code> diakhiri tanda titik dua <code>:</code>.",
            "Baris yang termasuk blok <code>if</code> ditulis lebih masuk ke dalam (diberi indentasi <strong>4 spasi</strong>).",
            "Baris <code>print(\"Program selesai.\")</code> kembali rata kiri, jadi selalu dijalankan walaupun kondisi <code>if</code> salah."
          ]
        },
        {
          t: "code",
          file: "main.py",
          code: `nilai = 60

if nilai >= 75:
    print("Kamu lulus")

print("Baris ini selalu muncul")`,
          out: "Baris ini selalu muncul"
        },
        {
          t: "warning",
          title: "Indentasi itu penting!",
          html: "Di Python, spasi di awal baris bukan sekadar hiasan. Indentasi menunjukkan bagian mana yang termasuk blok <code>if</code>, <code>for</code>, atau <code>def</code>. Gunakan 4 spasi secara konsisten dan jangan mencampur tab dengan spasi."
        },
        { t: "h2", text: "else dan elif: pilihan lainnya" },
        {
          t: "p",
          html: "<code>else</code> berarti “jika tidak”. <code>elif</code> adalah singkatan dari “else if”: kita memeriksa kondisi lain kalau kondisi sebelumnya belum terpenuhi. Hanya <strong>satu</strong> cabang yang akan dijalankan."
        },
        {
          t: "code",
          file: "main.py",
          code: `nilai = 82

if nilai >= 90:
    status = "A"
elif nilai >= 80:
    status = "B"
elif nilai >= 70:
    status = "C"
else:
    status = "Perlu belajar lagi"

print("Nilai:", nilai, "→", status)`,
          out: "Nilai: 82 → B"
        },
        {
          t: "p",
          html: "Python memeriksa kondisi dari atas ke bawah. Nilai 82 tidak memenuhi <code>>= 90</code>, tetapi memenuhi <code>>= 80</code>, jadi <code>status</code> diisi “B” dan sisa cabang dilewati. Karena itu, urutkan kondisi dari yang paling spesifik ke yang paling umum."
        },
        {
          t: "table",
          head: ["Kode", "Kapan dijalankan?"],
          rows: [
            ["<code>if kondisi:</code>", "Jika kondisi pertama bernilai <code>True</code>"],
            ["<code>elif kondisi:</code>", "Jika kondisi sebelumnya <code>False</code> dan kondisi ini <code>True</code>"],
            ["<code>else:</code>", "Jika semua kondisi sebelumnya <code>False</code>"],
            ["Tidak ada yang cocok", "Jika tidak ada <code>else</code>, program langsung lanjut ke perintah setelah blok"]
          ]
        },
        { t: "h2", text: "Menggabungkan kondisi" },
        {
          t: "code",
          file: "main.py",
          code: `umur = 16
punya_tiket = True

if umur >= 13 and punya_tiket:
    print("Boleh masuk bioskop")
elif umur < 13:
    print("Belum cukup umur")
else:
    print("Beli tiket dulu, ya")`,
          out: "Boleh masuk bioskop"
        },
        {
          t: "p",
          html: "<code>and</code> berarti kedua kondisi harus benar. <code>or</code> berarti cukup salah satu yang benar. <code>not</code> membalik nilai benar/salah. Kamu juga bisa menaruh <code>if</code> di dalam <code>if</code> lain (bersarang), tetapi usahakan tidak terlalu dalam supaya kode tetap mudah dibaca."
        },
        {
          t: "fill",
          prompt: "Lengkapi agar program mencetak “Lulus” jika nilai minimal 75, lalu “Selesai” setelahnya.",
          before: "nilai = 80\nif nilai >= 75:\n    print(\"",
          answer: "Lulus",
          after: "\")\nprint(\"Selesai\")",
          placeholder: "teks",
          explain: "Blok di dalam if dijalankan karena 80 >= 75 bernilai True. Baris print(\"Selesai\") berada di luar blok sehingga selalu dijalankan."
        },
        {
          t: "order",
          prompt: "Susun kode untuk memberi predikat A, B, C, atau D berdasarkan nilai.",
          correct: [
            "nilai = 85",
            "if nilai >= 90:",
            "    print(\"A\")",
            "elif nilai >= 80:",
            "    print(\"B\")",
            "elif nilai >= 70:",
            "    print(\"C\")",
            "else:",
            "    print(\"D\")"
          ],
          explain: "Kondisi diperiksa dari atas. Nilai 85 melewati kondisi >= 90, lalu cocok dengan >= 80 sehingga mencetak B."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa fungsi elif di Python?",
              options: [
                "Mengulang blok kode",
                "Memeriksa kondisi lain jika kondisi sebelumnya salah",
                "Menampilkan pesan error",
                "Membuat variabel baru"
              ],
              answer: 1,
              explain: "elif adalah singkatan dari else if. Ia dicek hanya jika kondisi-kondisi sebelumnya bernilai False."
            },
            {
              q: "Berapa spasi yang umum dipakai untuk indentasi di Python?",
              options: ["1 spasi", "2 spasi", "4 spasi", "8 spasi"],
              answer: 2,
              explain: "Gaya resmi Python (PEP 8) menyarankan 4 spasi untuk setiap tingkat indentasi."
            },
            {
              q: "Apa output dari: nilai = 90; if nilai >= 80: print(\"Lulus\")?",
              options: ["Tidak ada output", "Lulus", "90", "Error"],
              answer: 1,
              explain: "90 >= 80 bernilai True, jadi blok if dijalankan dan mencetak Lulus."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "perulangan",
      module: "alur",
      order: 6,
      title: "Perulangan dengan for & while",
      subtitle: "Menyuruh komputer mengulang pekerjaan tanpa menulis kode yang sama berkali-kali.",
      duration: 11,
      level: "Pemula",
      goals: [
        "Menggunakan for untuk mengulang sejumlah kali atau setiap item list",
        "Menggunakan while untuk mengulang selama kondisi benar",
        "Mengendalikan perulangan dengan break dan continue"
      ],
      blocks: [
        {
          t: "lead",
          html: "Kalau disuruh mengupas 10 kentang, kamu tidak perlu menulis “kupas kentang” sepuluh kali di daftar tugas. Cukup tulis “ulangi 10 kali: kupas kentang”. Python juga punya cara yang sama untuk mengulang pekerjaan: <code>for</code> dan <code>while</code>."
        },
        { t: "h2", text: "for dengan range()" },
        {
          t: "code",
          file: "main.py",
          code: `for i in range(1, 6):
    print(f"Putaran ke-{i}")

print("Selesai!")`,
          out: "Putaran ke-1\nPutaran ke-2\nPutaran ke-3\nPutaran ke-4\nPutaran ke-5\nSelesai!"
        },
        {
          t: "p",
          html: "<code>range(1, 6)</code> menghasilkan angka 1, 2, 3, 4, 5. Angka <strong>6 tidak ikut</strong> karena batas akhir range tidak termasuk. Jadi <code>range(5)</code> berarti 0, 1, 2, 3, 4."
        },
        {
          t: "code",
          file: "main.py",
          code: `for i in range(5):
    print(i)

print("---")

for i in range(2, 11, 2):
    print("Genap:", i)`,
          out: "0\n1\n2\n3\n4\n---\nGenap: 2\nGenap: 4\nGenap: 6\nGenap: 8\nGenap: 10"
        },
        {
          t: "p",
          html: "Range juga bisa punya tiga isi: <code>range(mulai, selesai, langkah)</code>. Contoh di atas mulai dari 2, berhenti sebelum 11, dan melangkah 2 angka."
        },
        { t: "h2", text: "for untuk setiap item di list" },
        {
          t: "code",
          file: "main.py",
          code: `buah = ["apel", "jeruk", "mangga"]

for nomor, nama in enumerate(buah, start=1):
    print(nomor, nama)`,
          out: "1 apel\n2 jeruk\n3 mangga"
        },
        {
          t: "p",
          html: "<code>for</code> bisa langsung membaca isi list satu per satu. Di contoh ini <code>enumerate</code> membantu kita mendapat nomor urut sekaligus namanya. Kalau hanya butuh namanya, cukup <code>for nama in buah:</code>."
        },
        { t: "h2", text: "while: selama kondisinya benar" },
        {
          t: "code",
          file: "main.py",
          code: `energi = 3

while energi > 0:
    print("Energi:", energi, "— lanjut bergerak!")
    energi -= 1

print("Energi habis. Istirahat dulu, ya!")`,
          out: "Energi: 3 — lanjut bergerak!\nEnergi: 2 — lanjut bergerak!\nEnergi: 1 — lanjut bergerak!\nEnergi habis. Istirahat dulu, ya!"
        },
        {
          t: "p",
          html: "<code>while</code> terus mengulang selama kondisi bernilai <code>True</code>. Pastikan ada sesuatu di dalam loop yang membuat kondisi akhirnya <code>False</code> (di contoh ini <code>energi -= 1</code>). Kalau tidak, program akan berulang selamanya—disebut <em>infinite loop</em>."
        },
        {
          t: "warning",
          title: "Hati-hati infinite loop",
          html: "Jika lupa mengubah variabel yang dicek oleh <code>while</code>, loop tidak akan berhenti. Di Playground, kode yang berjalan lebih dari 15 detik akan dihentikan otomatis supaya aman."
        },
        { t: "h2", text: "break dan continue" },
        {
          t: "code",
          file: "main.py",
          code: `for i in range(1, 6):
    if i == 2:
        continue
    if i == 5:
        break
    print(i)`,
          out: "1\n3\n4"
        },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong><code>break</code></strong> menghentikan loop saat itu juga, lalu keluar dari loop.",
            "<strong><code>continue</code></strong> melewati sisa perintah di putaran ini dan lanjut ke putaran berikutnya."
          ]
        },
        {
          t: "table",
          head: ["Kapan memakai?", "Pilih"],
          rows: [
            ["Mengulang sejumlah pasti, misalnya 5 kali atau semua isi list", "<code>for</code>"],
            ["Mengulang sampai suatu kondisi berubah, misalnya menunggu pengguna mengetik “keluar”", "<code>while</code>"],
            ["Mengulang daftar menu program", "<code>while True</code> dengan <code>break</code>"],
            ["Menjumlahkan semua angka di dalam list", "<code>for</code>"]
          ]
        },
        {
          t: "fill",
          prompt: "Lengkapi agar loop mencetak angka 1 sampai 4.",
          before: "for i in ",
          answer: ["range(1, 5)", "range(1,5)"],
          after: ":\n    print(i)",
          placeholder: "range",
          explain: "range(1, 5) menghasilkan 1, 2, 3, 4. Angka batas akhir (5) tidak ikut dicetak."
        },
        {
          t: "order",
          prompt: "Susun kode untuk menjumlahkan angka 1 sampai 5, lalu mencetak hasilnya.",
          correct: [
            "total = 0",
            "for i in range(1, 6):",
            "    total += i",
            "print(total)"
          ],
          explain: "total dimulai dari 0, lalu ditambah setiap angka dari 1 sampai 5. Hasilnya 15."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Berapa kali print(i) dijalankan pada: for i in range(1, 4): print(i)?",
              options: ["2 kali", "3 kali", "4 kali", "1 kali"],
              answer: 1,
              explain: "range(1, 4) menghasilkan 1, 2, 3—jadi loop berjalan 3 kali."
            },
            {
              q: "Perintah apa yang langsung menghentikan sebuah loop?",
              options: ["stop", "exit", "break", "return"],
              answer: 2,
              explain: "break menghentikan loop saat itu juga dan keluar dari loop."
            },
            {
              q: "Apa yang terjadi jika while punya kondisi yang selalu True dan tidak ada break?",
              options: [
                "Python otomatis menghentikannya setelah 1 detik",
                "Program berulang terus-menerus (infinite loop)",
                "Program langsung error sebelum jalan",
                "Loop hanya berjalan sekali"
              ],
              answer: 1,
              explain: "Infinite loop bisa membuat program macet. Pastikan kondisi bisa berubah atau gunakan break."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "fungsi",
      module: "alur",
      order: 7,
      title: "Fungsi: Resep Kecil yang Bisa Dipakai Ulang",
      subtitle: "Membungkus langkah-langkah menjadi satu perintah baru agar kode lebih rapi dan tidak diulang.",
      duration: 11,
      level: "Pemula",
      goals: [
        "Membuat dan memanggil fungsi sendiri dengan def",
        "Menggunakan parameter dan nilai kembalian (return)",
        "Membedakan print dan return serta memahami kegunaan fungsi"
      ],
      blocks: [
        {
          t: "lead",
          html: "Bayangkan resep membuat teh manis. Daripada menulis “didihkan air, masukkan teh, tambahkan gula, aduk” setiap kali ingin minum, kita cukup menulis satu resep lalu memanggilnya: “buat teh manis”. <strong>Fungsi</strong> bekerja persis seperti itu: kumpulan perintah yang diberi nama, dan bisa dipakai berulang kali."
        },
        { t: "h2", text: "Membuat dan memanggil fungsi" },
        {
          t: "code",
          file: "main.py",
          code: `def sapa(nama):
    print(f"Halo, {nama}!")

sapa("Rina")
sapa("Budi")
sapa("Sari")`,
          out: "Halo, Rina!\nHalo, Budi!\nHalo, Sari!"
        },
        {
          t: "p",
          html: "Baris <code>def sapa(nama):</code> artinya: “buat fungsi bernama <code>sapa</code> yang menerima satu bahan bernama <code>nama</code>”. Isi fungsi ditulis menjorok ke dalam 4 spasi. Fungsi baru berjalan saat kita <strong>memanggilnya</strong>, misalnya <code>sapa(\"Rina\")</code>."
        },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong><code>def</code></strong> adalah singkatan dari <em>define</em> (mendefinisikan).",
            "<strong><code>nama</code></strong> di dalam kurung disebut <em>parameter</em>, yaitu tempat menampung nilai yang diberikan saat memanggil fungsi.",
            "<strong><code>sapa(\"Rina\")</code></strong> disebut memanggil fungsi. Nilai “Rina” masuk ke parameter <code>nama</code>.",
            "Fungsi harus ditulis <strong>sebelum</strong> dipanggil."
          ]
        },
        { t: "h2", text: "return: membawa hasil keluar" },
        {
          t: "p",
          html: "<code>print</code> menampilkan teks ke layar, tetapi tidak memberi hasil untuk diolah lagi. Kalau fungsi perlu <strong>mengembalikan</strong> nilai—misalnya hasil perhitungan—kita memakai <code>return</code>."
        },
        {
          t: "code",
          file: "main.py",
          code: `def luas_persegi_panjang(panjang, lebar):
    return panjang * lebar

def genap(angka):
    return angka % 2 == 0

luas = luas_persegi_panjang(8, 5)
print("Luas:", luas)
print("Apakah 7 genap?", genap(7))
print("Apakah 10 genap?", genap(10))`,
          out: "Luas: 40\nApakah 7 genap? False\nApakah 10 genap? True"
        },
        {
          t: "table",
          head: ["Perintah", "Fungsinya", "Contoh hasil"],
          rows: [
            ["<code>print(40)</code>", "Menampilkan ke layar, hasilnya tidak bisa disimpan", "40 muncul di layar"],
            ["<code>return 40</code>", "Mengembalikan nilai ke pemanggil fungsi", "Bisa disimpan ke variabel <code>luas = ...</code>"],
            ["Tanpa <code>return</code>", "Fungsi mengembalikan <code>None</code> secara otomatis", "<code>None</code>"]
          ]
        },
        {
          t: "p",
          html: "<code>return</code> juga langsung menghentikan fungsi saat itu juga. Kode setelah <code>return</code> di dalam fungsi yang sama tidak akan dijalankan."
        },
        { t: "h2", text: "Parameter dengan nilai bawaan" },
        {
          t: "code",
          file: "main.py",
          code: `def sapa(nama="Teman"):
    return f"Halo, {nama}!"

print(sapa())
print(sapa("Sari"))`,
          out: "Halo, Teman!\nHalo, Sari!"
        },
        {
          t: "p",
          html: "Kalau parameter diberi nilai bawaan (<code>nama=\"Teman\"</code>), kita boleh memanggil fungsi tanpa memberi nilai. Nilai bawaan dipakai sebagai cadangan. Ini membuat fungsi lebih fleksibel."
        },
        { t: "h2", text: "Kenapa fungsi berguna?" },
        {
          t: "list",
          style: "numbered",
          items: [
            "<strong>Tidak mengulang kode.</strong> Kalau ada yang perlu diubah, cukup ubah di satu tempat.",
            "<strong>Lebih mudah dibaca.</strong> Nama fungsi menjelaskan maksudnya, misalnya <code>hitung_total()</code> lebih jelas daripada lima baris hitungan.",
            "<strong>Bisa dipakai berkali-kali.</strong> Fungsi yang sama bisa dipanggil dengan nilai berbeda.",
            "<strong>Mudah diuji.</strong> Kita bisa mengecek apakah fungsi memberi hasil yang benar untuk berbagai masukan."
          ]
        },
        {
          t: "order",
          prompt: "Susun kode agar fungsi keliling_persegi mengembalikan hasil, lalu hasilnya dicetak.",
          correct: [
            "def keliling_persegi(sisi):",
            "    return 4 * sisi",
            "hasil = keliling_persegi(5)",
            "print(hasil)"
          ],
          explain: "Fungsi didefinisikan dulu, lalu dipanggil dengan sisi 5. Hasil 20 disimpan di variabel hasil dan dicetak."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Kata kunci apa yang dipakai untuk membuat fungsi di Python?",
              options: ["function", "func", "def", "make"],
              answer: 2,
              explain: "Fungsi dibuat dengan kata kunci def, diikuti nama fungsi, tanda kurung, dan titik dua."
            },
            {
              q: "Apa perbedaan utama print dan return?",
              options: [
                "Tidak ada bedanya",
                "print menampilkan ke layar; return mengembalikan nilai ke pemanggil",
                "return hanya untuk angka; print hanya untuk teks",
                "print lebih cepat"
              ],
              answer: 1,
              explain: "print menampilkan output, sedangkan return memberikan nilai yang bisa disimpan atau diolah lagi."
            },
            {
              q: "Apa hasil dari kode: def kali(a, b): return a * b; print(kali(4, 5))?",
              options: ["45", "20", "9", "None"],
              answer: 1,
              explain: "Fungsi kali mengembalikan 4 * 5 = 20, lalu print menampilkan 20."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "list",
      module: "data",
      order: 8,
      title: "List: Rak untuk Banyak Data",
      subtitle: "Menyimpan banyak nilai dalam satu variabel, lalu menambah, mengambil, dan mengolahnya.",
      duration: 11,
      level: "Pemula",
      goals: [
        "Membuat list dan mengambil isinya dengan indeks",
        "Menambah, mengubah, dan menghapus isi list",
        "Mengulang list serta memakai fungsi bawaan yang umum"
      ],
      blocks: [
        {
          t: "lead",
          html: "Kalau kamu punya satu nama teman, cukup satu variabel. Bagaimana kalau ada 30 nama? Membuat <code>nama1</code>, <code>nama2</code>, sampai <code>nama30</code> tentu melelahkan. <strong>List</strong> adalah solusinya: satu rak yang bisa menampung banyak nilai sekaligus, dan setiap tempat di rak punya nomor."
        },
        { t: "h2", text: "Membuat list dan mengambil isinya" },
        {
          t: "code",
          file: "main.py",
          code: `buah = ["apel", "jeruk", "mangga", "pisang"]

print(buah)
print("Buah pertama:", buah[0])
print("Buah ketiga :", buah[2])
print("Buah terakhir:", buah[-1])
print("Jumlah buah:", len(buah))`,
          out: "['apel', 'jeruk', 'mangga', 'pisang']\nBuah pertama: apel\nBuah ketiga : mangga\nBuah terakhir: pisang\nJumlah buah: 4"
        },
        {
          t: "p",
          html: "List ditulis di dalam kurung siku <code>[ ... ]</code>, dengan setiap nilai dipisahkan koma. Nomor urut di Python disebut <strong>indeks</strong> dan dimulai dari <strong>0</strong>, bukan 1. Indeks negatif menghitung dari belakang: <code>-1</code> berarti elemen terakhir."
        },
        {
          t: "code",
          file: "main.py",
          code: `angka = [10, 20, 30, 40, 50]
print(angka[1:4])
print(angka[:3])
print(angka[3:])`,
          out: "[20, 30, 40]\n[10, 20, 30]\n[40, 50]"
        },
        {
          t: "p",
          html: "Potongan <code>[mulai:selesai]</code> disebut <em>slicing</em>. Sama seperti <code>range</code>, indeks selesai tidak ikut diambil. <code>angka[1:4]</code> mengambil indeks 1, 2, dan 3."
        },
        { t: "h2", text: "Mengubah isi list" },
        {
          t: "code",
          file: "main.py",
          code: `nilai = [70, 80]
nilai.append(90)
nilai.insert(0, 60)
nilai[1] = 75
nilai.remove(80)
print(nilai)`,
          out: "[60, 75, 90]"
        },
        {
          t: "table",
          head: ["Perintah", "Fungsinya"],
          rows: [
            ["<code>list.append(x)</code>", "Menambah <code>x</code> di akhir list"],
            ["<code>list.insert(i, x)</code>", "Menyisipkan <code>x</code> di posisi indeks <code>i</code>"],
            ["<code>list.remove(x)</code>", "Menghapus nilai <code>x</code> pertama yang ditemukan"],
            ["<code>list.pop()</code>", "Mengambil dan menghapus elemen terakhir"],
            ["<code>len(list)</code>", "Menghitung jumlah elemen"],
            ["<code>sum(list)</code>", "Menjumlahkan semua angka (khusus list angka)"],
            ["<code>max(list)</code> / <code>min(list)</code>", "Mengambil nilai terbesar / terkecil"],
            ["<code>sorted(list)</code>", "Mengembalikan salinan list yang sudah diurutkan"]
          ]
        },
        {
          t: "p",
          html: "Untuk mengubah elemen di posisi tertentu, tulis indeksnya lalu isi dengan nilai baru, seperti <code>nilai[1] = 75</code>. Untuk mengecek apakah sebuah nilai ada di list, gunakan <code>in</code>: <code>\"apel\" in buah</code>."
        },
        { t: "h2", text: "Mengulang isi list" },
        {
          t: "code",
          file: "main.py",
          code: `angka = [4, 7, 2, 9]

total = 0
for n in angka:
    total += n

print("Isi list:", angka)
print("Jumlah:", total)
print("Terbesar:", max(angka))
print("Terkecil:", min(angka))
print("Urut:", sorted(angka))`,
          out: "Isi list: [4, 7, 2, 9]\nJumlah: 22\nTerbesar: 9\nTerkecil: 2\nUrut: [2, 4, 7, 9]"
        },
        {
          t: "tip",
          title: "List bisa berisi apa saja",
          html: "List tidak harus berisi angka atau teks saja. Ia bisa berisi campuran, bahkan list lain di dalamnya. Namun untuk pemula, mulailah dengan list yang isinya sejenis supaya mudah diolah."
        },
        {
          t: "fill",
          prompt: "Lengkapi agar program mengambil buah terakhir dari list tanpa menghitung panjangnya.",
          before: "buah = [\"apel\", \"jeruk\", \"mangga\"]\nprint(buah[",
          answer: "-1",
          after: "])",
          placeholder: "indeks",
          explain: "Indeks -1 selalu menunjuk elemen terakhir list."
        },
        {
          t: "order",
          prompt: "Susun kode untuk membuat list kosong, menambah dua buah, lalu mencetaknya.",
          correct: [
            "buah = []",
            "buah.append(\"apel\")",
            "buah.append(\"jeruk\")",
            "print(buah)"
          ],
          explain: "List kosong dibuat dengan [], lalu append menambah elemen di akhir. Hasil yang dicetak adalah ['apel', 'jeruk']."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Pada list buah = [\"apel\", \"jeruk\", \"mangga\"], apa hasil dari buah[1]?",
              options: ["apel", "jeruk", "mangga", "1"],
              answer: 1,
              explain: "Indeks dimulai dari 0, jadi buah[0] = apel, buah[1] = jeruk, dan buah[2] = mangga."
            },
            {
              q: "Perintah apa yang menambahkan nilai baru di akhir list?",
              options: ["list.add(x)", "list.append(x)", "list.push(x)", "list.end(x)"],
              answer: 1,
              explain: "Di Python, method untuk menambah elemen di akhir list adalah append()."
            },
            {
              q: "Apa hasil len([5, 10, 15, 20])?",
              options: ["3", "4", "5", "20"],
              answer: 1,
              explain: "len() menghitung jumlah elemen di dalam list. Ada 4 elemen, jadi hasilnya 4."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "dictionary",
      module: "data",
      order: 9,
      title: "Dictionary: Buku Kontak untuk Data Berpasangan",
      subtitle: "Menyimpan data dengan label (key) dan isinya (value), seperti buku kontak atau kamus.",
      duration: 11,
      level: "Pemula",
      goals: [
        "Membuat dictionary dan mengakses nilainya lewat key",
        "Menambah, mengubah, dan menghapus data dictionary",
        "Mengulang dictionary serta membandingkannya dengan list"
      ],
      blocks: [
        {
          t: "lead",
          html: "Di ponsel, kamu tidak mencari nomor telepon berdasarkan urutan. Kamu mengetik nama “Ibu”, lalu nomornya muncul. <strong>Dictionary</strong> bekerja seperti itu: setiap nilai disimpan bersama sebuah <strong>key</strong> (label), bukan berdasarkan nomor urut."
        },
        { t: "h2", text: "Membuat dan mengakses dictionary" },
        {
          t: "code",
          file: "main.py",
          code: `siswa = {
    "nama": "Rina",
    "umur": 16,
    "kelas": "X-A"
}

print(siswa["nama"])
print(siswa["kelas"])
print(siswa.get("nilai", "belum ada"))`,
          out: "Rina\nX-A\nbelum ada"
        },
        {
          t: "p",
          html: "Dictionary ditulis dengan kurung kurawal <code>{ ... }</code>. Setiap pasangan berbentuk <code>key: value</code>, dipisahkan koma. Untuk mengambil nilai, gunakan key-nya di dalam kurung siku: <code>siswa[\"nama\"]</code>. Kalau key belum tentu ada, gunakan <code>.get(key, nilai_cadangan)</code> agar program tidak error."
        },
        {
          t: "warning",
          title: "KeyError kalau key tidak ada",
          html: "Memanggil <code>siswa[\"nilai\"]</code> saat key “nilai” belum ada akan menimbulkan <code>KeyError</code>. Gunakan <code>siswa.get(\"nilai\")</code> kalau kamu hanya ingin mengecek tanpa membuat program berhenti."
        },
        {
          t: "fill",
          prompt: "Lengkapi agar program tidak error saat key \"nilai\" belum ada, dan memberi nilai cadangan 0.",
          before: "siswa = {\"nama\": \"Rina\"}\nskor = siswa.",
          answer: "get(\"nilai\", 0)",
          after: "\nprint(skor)",
          placeholder: "get(...)",
          explain: "Method get(key, cadangan) mengembalikan nilai cadangan jika key tidak ditemukan, sehingga program tidak error."
        },
        { t: "h2", text: "Menambah, mengubah, dan menghapus" },
        {
          t: "code",
          file: "main.py",
          code: `stok = {"apel": 10, "jeruk": 8}

stok["mangga"] = 5
stok["apel"] = 12
del stok["jeruk"]

print(stok)
print("Apakah ada apel?", "apel" in stok)
print("Jumlah jenis buah:", len(stok))`,
          out: "{'apel': 12, 'mangga': 5}\nApakah ada apel? True\nJumlah jenis buah: 2"
        },
        {
          t: "p",
          html: "Menambah dan mengubah dictionary sama caranya: tulis <code>nama_dict[key] = nilai</code>. Kalau key belum ada, Python menambahkannya. Kalau sudah ada, nilainya diganti. Untuk menghapus, gunakan <code>del nama_dict[key]</code> atau <code>nama_dict.pop(key)</code>."
        },
        { t: "h2", text: "Melihat semua isi dictionary" },
        {
          t: "code",
          file: "main.py",
          code: `nilai = {"Rina": 88, "Doni": 70, "Sari": 95}

for nama, skor in nilai.items():
    status = "lulus" if skor >= 75 else "belum lulus"
    print(f"{nama}: {skor} ({status})")

print("Jumlah siswa:", len(nilai))
print("Daftar nama:", list(nilai.keys()))
print("Daftar skor:", list(nilai.values()))`,
          out: "Rina: 88 (lulus)\nDoni: 70 (belum lulus)\nSari: 95 (lulus)\nJumlah siswa: 3\nDaftar nama: ['Rina', 'Doni', 'Sari']\nDaftar skor: [88, 70, 95]"
        },
        {
          t: "table",
          head: ["Method", "Hasilnya"],
          rows: [
            ["<code>d.keys()</code>", "Semua key (label)"],
            ["<code>d.values()</code>", "Semua value (isi)"],
            ["<code>d.items()</code>", "Pasangan key dan value, cocok untuk loop"],
            ["<code>d.get(k, cadangan)</code>", "Nilai untuk key <code>k</code>, atau cadangan jika tidak ada"],
            ["<code>d.update(d2)</code>", "Menambahkan/mengganti banyak data sekaligus dari dictionary lain"],
            ["<code>d.pop(k)</code>", "Menghapus key <code>k</code> dan mengembalikan nilainya"]
          ]
        },
        { t: "h2", text: "List atau dictionary?" },
        {
          t: "table",
          head: ["Kebutuhan", "Pilih"],
          rows: [
            ["Data berurutan dan cukup diakses dengan nomor urut", "<strong>List</strong>"],
            ["Mencari data berdasarkan nama/label tertentu", "<strong>Dictionary</strong>"],
            ["Daftar barang di rak", "<strong>List</strong>"],
            ["Buku kontak, kamus, data siswa berdasarkan NIS", "<strong>Dictionary</strong>"]
          ]
        },
        {
          t: "order",
          prompt: "Susun kode untuk membuat dictionary harga, mengubah satu harga, lalu mencetak harga apel.",
          correct: [
            "harga = {\"apel\": 8000, \"jeruk\": 7000}",
            "harga[\"apel\"] = 9000",
            "print(harga[\"apel\"])"
          ],
          explain: "Dictionary dibuat dulu, nilai key \"apel\" diganti, lalu dicetak. Hasilnya 9000."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Bagaimana cara mengambil nilai dengan key \"nama\" dari dictionary siswa?",
              options: ["siswa(\"nama\")", "siswa[\"nama\"]", "siswa.nama", "siswa->nama"],
              answer: 1,
              explain: "Nilai dictionary diakses dengan menulis key di dalam kurung siku: siswa[\"nama\"]."
            },
            {
              q: "Method apa yang dipakai agar loop bisa membaca pasangan key dan value sekaligus?",
              options: ["items()", "keys()", "values()", "pairs()"],
              answer: 0,
              explain: "items() menghasilkan pasangan (key, value), sehingga bisa ditulis: for k, v in d.items():"
            },
            {
              q: "Apa yang terjadi jika kita menulis siswa[\"nilai\"] = 90 padahal key \"nilai\" belum ada?",
              options: [
                "Program pasti error",
                "Key \"nilai\" otomatis ditambahkan dengan value 90",
                "Nilai 90 diabaikan",
                "Dictionary berubah menjadi list"
              ],
              answer: 1,
              explain: "Menentukan nilai untuk key baru akan otomatis menambahkan key tersebut ke dictionary."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "string",
      module: "data",
      order: 10,
      title: "Mengolah Teks & String",
      subtitle: "Bermain dengan kata, kalimat, dan huruf: memotong, menggabungkan, mencari, dan merapikan teks.",
      duration: 11,
      level: "Pemula",
      goals: [
        "Mengambil sebagian teks dengan indeks dan slicing",
        "Memakai method string yang sering dibutuhkan",
        "Menyusun teks dinamis dengan f-string"
      ],
      blocks: [
        {
          t: "lead",
          html: "Teks adalah salah satu jenis data yang paling sering kita olah: nama, alamat, pesan, judul, sampai isi dokumen. Di Python, teks disebut <strong>string</strong>, dan anggap saja seperti untaian manik-manik huruf yang setiap maniknya bisa kita lihat atau potong."
        },
        { t: "h2", text: "Mengambil bagian teks" },
        {
          t: "code",
          file: "main.py",
          code: `kata = "Python"

print(kata[0])
print(kata[-1])
print(kata[1:4])
print(kata[:3])
print(len(kata))`,
          out: "P\nn\nyth\nPyt\n6"
        },
        {
          t: "p",
          html: "Aturannya sama seperti list: indeks mulai dari 0, indeks negatif menghitung dari belakang, dan potongan <code>[mulai:selesai]</code> tidak menyertakan indeks selesai."
        },
        { t: "h2", text: "Method string yang sering dipakai" },
        {
          t: "table",
          head: ["Method", "Fungsinya", "Contoh"],
          rows: [
            ["<code>.upper()</code>", "Mengubah semua huruf menjadi kapital", "<code>\"halo\".upper()</code> → <code>\"HALO\"</code>"],
            ["<code>.lower()</code>", "Mengubah semua huruf menjadi kecil", "<code>\"HALO\".lower()</code> → <code>\"halo\"</code>"],
            ["<code>.strip()</code>", "Menghapus spasi di awal dan akhir", "<code>\"  hai  \".strip()</code> → <code>\"hai\"</code>"],
            ["<code>.replace(a, b)</code>", "Mengganti bagian teks", "<code>\"apel\".replace(\"a\", \"o\")</code> → <code>\"opel\"</code>"],
            ["<code>.split()</code>", "Memecah teks menjadi list kata", "<code>\"a b c\".split()</code> → <code>['a','b','c']</code>"],
            ["<code>\", \".join(list)</code>", "Menggabungkan list menjadi teks", "<code>\"-\".join([\"a\",\"b\"])</code> → <code>\"a-b\"</code>"],
            ["<code>.find(\"x\")</code>", "Mencari posisi teks (atau -1 jika tidak ada)", "<code>\"python\".find(\"t\")</code> → <code>2</code>"],
            ["<code>\"x\" in teks</code>", "Mengecek apakah teks mengandung x", "<code>\"th\" in \"python\"</code> → <code>True</code>"]
          ]
        },
        {
          t: "code",
          file: "main.py",
          code: `nama = "  rina putri  "
rapi = nama.strip().title()

print(rapi)
print(rapi.upper())
print(rapi.replace("Rina", "Sari"))
print("Belajar Python itu seru".lower().split())
print("-".join(["a", "b", "c"]))`,
          out: "Rina Putri\nRINA PUTRI\nSari Putri\n['belajar', 'python', 'itu', 'seru']\na-b-c"
        },
        {
          t: "p",
          html: "String di Python bersifat <em>immutable</em>: tidak bisa diubah langsung. Method seperti <code>.upper()</code> atau <code>.replace()</code> mengembalikan teks <strong>baru</strong>. Karena itu hasilnya perlu disimpan ke variabel atau langsung ditampilkan."
        },
        { t: "h2", text: "f-string: menyisipkan nilai ke dalam teks" },
        {
          t: "code",
          file: "main.py",
          code: `nama = "Budi"
umur = 16
harga = 12500
print(f"Halo, {nama}! Tahun depan umurmu {umur + 1} tahun.")
print(f"Harga: Rp{harga:,}")
print(f"Diskon 10%: Rp{int(harga * 0.9):,}")`,
          out: "Halo, Budi! Tahun depan umurmu 17 tahun.\nHarga: Rp12,500\nDiskon 10%: Rp11,250"
        },
        {
          t: "p",
          html: "Dengan f-string, kita bisa menaruh variabel atau ekspresi apa pun di dalam kurung kurawal. Format <code>:,</code> menambahkan pemisah ribuan, dan <code>:.2f</code> menampilkan dua angka di belakang koma untuk desimal."
        },
        {
          t: "code",
          file: "main.py",
          code: `kata = "belajar"
print(kata.upper())
print(kata[0].upper() + kata[1:])
kata_baru = kata + " python"
print(kata_baru)
print(len(kata_baru))`,
          out: "BELAJAR\nBelajar\nbelajar python\n14"
        },
        {
          t: "fill",
          prompt: "Lengkapi agar program mengambil huruf pertama sampai sebelum indeks 3 dari kata \"Python\".",
          before: "print(\"Python\"[",
          answer: "0:3",
          after: "])",
          placeholder: "potongan",
          explain: "Slicing 0:3 mengambil indeks 0, 1, dan 2—yaitu P, y, dan t—sehingga hasilnya Pyt."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa hasil dari \"Halo\".upper()?",
              options: ["halo", "HALO", "Halo", "Error"],
              answer: 1,
              explain: "upper() mengubah semua huruf menjadi kapital sehingga hasilnya HALO."
            },
            {
              q: "Apa hasil dari \"Python\"[1:4]?",
              options: ["Pyt", "yth", "tho", "Pyth"],
              answer: 1,
              explain: "Indeks 1, 2, dan 3 dari Python adalah y, t, dan h. Indeks 4 tidak ikut."
            },
            {
              q: "Cara membuat f-string yang benar adalah...",
              options: ["f\"Halo {nama}\"", "\"Halo {nama}\"f", "format(\"Halo {nama}\")", "f:Halo {nama}"],
              answer: 0,
              explain: "F-string diawali huruf f sebelum tanda kutip, misalnya f\"Halo {nama}\"."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "error-file",
      module: "proyek",
      order: 11,
      title: "Menangani Error & Membaca File",
      subtitle: "Menghadapi kesalahan dengan tenang memakai try/except, lalu menyimpan data ke file.",
      duration: 12,
      level: "Pemula",
      goals: [
        "Mengenali jenis-jenis error yang sering muncul",
        "Menangkap error dengan try dan except agar program tidak berhenti",
        "Membaca dan menulis file teks dengan aman memakai with open"
      ],
      blocks: [
        {
          t: "lead",
          html: "Error bukan berarti programmu gagal selamanya. Justru pesan error adalah petunjuk. Namun kadang kita ingin program tetap berjalan meskipun ada masalah—misalnya pengguna mengetik huruf saat diminta angka. Di Python, kita bisa bersiap dengan <code>try</code> dan <code>except</code>."
        },
        { t: "h2", text: "Error yang sering muncul" },
        {
          t: "table",
          head: ["Nama error", "Kapan muncul", "Contoh penyebab"],
          rows: [
            ["<code>SyntaxError</code>", "Penulisan kode salah", "Lupa titik dua atau tanda kurung"],
            ["<code>NameError</code>", "Memakai nama yang belum dibuat", "Menulis <code>print(nama)</code> padahal belum ada variabel <code>nama</code>"],
            ["<code>TypeError</code>", "Tipe data tidak cocok", "<code>\"17\" + 1</code> (teks ditambah angka)"],
            ["<code>ValueError</code>", "Nilai tidak sesuai saat dikonversi", "<code>int(\"abc\")</code>"],
            ["<code>ZeroDivisionError</code>", "Membagi dengan nol", "<code>10 / 0</code>"],
            ["<code>IndexError</code>", "Indeks list di luar batas", "<code>[1, 2][5]</code>"],
            ["<code>KeyError</code>", "Key dictionary tidak ada", "<code>{\"a\": 1}[\"b\"]</code>"],
            ["<code>FileNotFoundError</code>", "File yang dibuka tidak ditemukan", "Membuka <code>data.txt</code> yang belum ada"]
          ]
        },
        { t: "h2", text: "try dan except" },
        {
          t: "p",
          html: "Tulis kode yang mungkin bermasalah di dalam blok <code>try</code>. Kalau terjadi error, Python akan melompat ke blok <code>except</code> yang sesuai, bukan langsung berhenti."
        },
        {
          t: "code",
          file: "main.py",
          code: `try:
    umur = int("dua puluh")
    print("Umur:", umur)
except ValueError:
    print("Umur harus berupa angka.")
finally:
    print("Pemeriksaan selesai.")`,
          out: "Umur harus berupa angka.\nPemeriksaan selesai."
        },
        {
          t: "code",
          file: "main.py",
          code: `def bagi(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        print("Tidak bisa membagi dengan nol.")
        return None

print(bagi(10, 2))
print(bagi(10, 0))`,
          out: "5.0\nTidak bisa membagi dengan nol.\nNone"
        },
        {
          t: "p",
          html: "Blok <code>finally</code> selalu dijalankan, entah terjadi error atau tidak. Ini berguna untuk pekerjaan yang harus selesai, misalnya menutup file. Kamu juga bisa menangkap lebih dari satu error dengan beberapa blok <code>except</code>, atau menangkap jenis error tertentu saja."
        },
        {
          t: "fill",
          prompt: "Lengkapi jenis error yang terjadi saat int(\"abc\") gagal mengubah teks menjadi angka.",
          before: "try:\n    angka = int(\"abc\")\nexcept ",
          answer: "ValueError",
          after: ":\n    print(\"Bukan angka\")",
          placeholder: "NamaError",
          explain: "int() melempar ValueError jika teks tidak bisa diubah menjadi bilangan bulat."
        },
        { t: "h2", text: "Menulis dan membaca file" },
        {
          t: "p",
          html: "File memungkinkan data tetap ada setelah program ditutup. Untuk menulis file teks, gunakan <code>open(nama_file, \"w\", encoding=\"utf-8\")</code>. Huruf <code>\"w\"</code> berarti <em>write</em> (menulis) dan akan membuat file baru atau menimpa isi lama."
        },
        {
          t: "code",
          file: "main.py",
          code: `with open("catatan.txt", "w", encoding="utf-8") as file:
    file.write("Hari ini aku belajar Python.\\n")
    file.write("Besok aku akan mencoba lagi.\\n")

with open("catatan.txt", "r", encoding="utf-8") as file:
    isi = file.read()

print("Isi file:")
print(isi.strip())`,
          out: "Isi file:\nHari ini aku belajar Python.\nBesok aku akan mencoba lagi."
        },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong><code>\"w\"</code></strong> menulis (menimpa file lama).",
            "<strong><code>\"a\"</code></strong> menambah isi di akhir file (<em>append</em>).",
            "<strong><code>\"r\"</code></strong> membaca file.",
            "<strong><code>with</code></strong> memastikan file otomatis ditutup setelah selesai, bahkan jika terjadi error.",
            "<strong><code>encoding=\"utf-8\"</code></strong> penting agar huruf seperti é, ü, atau emoji tersimpan dengan benar."
          ]
        },
        {
          t: "code",
          file: "main.py",
          code: `try:
    with open("tidak_ada.txt", "r", encoding="utf-8") as file:
        print(file.read())
except FileNotFoundError:
    print("File belum ada. Kita buat nanti, ya.")`,
          out: "File belum ada. Kita buat nanti, ya."
        },
        {
          t: "tip",
          title: "File di Playground",
          html: "Saat kode dijalankan di Playground, file disimpan di folder sementara yang terpisah untuk setiap eksekusi. Jadi file yang kamu tulis di satu tombol Jalankan belum tentu ada di jalankan berikutnya. Di komputer sendiri, file akan tersimpan di folder proyekmu."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Error apa yang muncul saat menjalankan int(\"halo\")?",
              options: ["SyntaxError", "ValueError", "NameError", "KeyError"],
              answer: 1,
              explain: "Teks \"halo\" bukan angka yang valid, sehingga int() menghasilkan ValueError."
            },
            {
              q: "Apa fungsi kata kunci with saat membuka file?",
              options: [
                "Mengenkripsi file",
                "Memastikan file otomatis ditutup setelah blok selesai",
                "Membuat file menjadi read-only",
                "Menghapus file setelah dibaca"
              ],
              answer: 1,
              explain: "with open(...) as file: akan menutup file secara otomatis walaupun terjadi error di dalam blok."
            },
            {
              q: "Apa yang dilakukan blok finally?",
              options: [
                "Hanya jalan kalau tidak ada error",
                "Hanya jalan kalau ada error",
                "Selalu dijalankan, baik ada error maupun tidak",
                "Menghentikan program"
              ],
              answer: 2,
              explain: "finally selalu dijalankan setelah try/except selesai, berguna untuk pembersihan."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "modul",
      module: "proyek",
      order: 12,
      title: "Modul & Library: Meminjam Alat Siap Pakai",
      subtitle: "Menggunakan import untuk memakai kotak alat bawaan Python dan library tambahan, dengan rapi.",
      duration: 10,
      level: "Pemula",
      goals: [
        "Mengimpor modul bawaan Python dengan import",
        "Mengenal beberapa library populer dan cara memasangnya dengan pip",
        "Menjaga proyek Python tetap rapi dengan virtual environment"
      ],
      blocks: [
        {
          t: "lead",
          html: "Kamu tidak perlu membuat semuanya dari nol. Python sudah membawa banyak <strong>modul</strong>—kotak alat berisi fungsi siap pakai—dan masih ada ribuan library tambahan di internet. Kita tinggal meminjamnya dengan perintah <code>import</code>."
        },
        { t: "h2", text: "import: meminjam kotak alat" },
        {
          t: "code",
          file: "main.py",
          code: `import math
import random

print("Akar 81:", math.sqrt(81))
print("Nilai pi:", math.pi)
print("Dadu acak:", random.randint(1, 6))`,
          out: "Akar 81: 9.0\nNilai pi: 3.141592653589793\nDadu acak: 4 (bisa berbeda setiap dijalankan)"
        },
        {
          t: "p",
          html: "Setelah <code>import math</code>, semua isi modul math bisa dipakai dengan awalan <code>math.</code>, misalnya <code>math.sqrt()</code> untuk akar kuadrat. Untuk <code>random</code>, hasilnya bisa berbeda setiap kali dijalankan—itu memang tujuannya!"
        },
        {
          t: "code",
          file: "main.py",
          code: `from math import sqrt, pi
import random as acak

print(sqrt(64))
print(round(pi, 2))
print("Pilih buah:", acak.choice(["apel", "jeruk", "mangga"]))`,
          out: "8.0\n3.14\nPilih buah: jeruk (bisa berbeda)"
        },
        {
          t: "table",
          head: ["Cara import", "Contoh", "Cara memakai"],
          rows: [
            ["<code>import modul</code>", "<code>import math</code>", "<code>math.sqrt(81)</code>"],
            ["<code>from modul import fungsi</code>", "<code>from math import sqrt</code>", "<code>sqrt(81)</code>"],
            ["<code>import modul as alias</code>", "<code>import random as acak</code>", "<code>acak.randint(1, 6)</code>"],
            ["<code>import modul</code> (modul buatan sendiri)", "<code>import bantuan</code>", "<code>bantuan.sapa()</code>"]
          ]
        },
        { t: "h2", text: "Beberapa modul bawaan yang seru" },
        {
          t: "table",
          head: ["Modul", "Untuk apa?"],
          rows: [
            ["<code>math</code>", "Akar, pangkat, trigonometri, konstanta pi"],
            ["<code>random</code>", "Angka acak, memilih item acak, mengacak urutan"],
            ["<code>datetime</code>", "Tanggal dan waktu"],
            ["<code>os</code> / <code>pathlib</code>", "Bekerja dengan file dan folder"],
            ["<code>json</code>", "Membaca dan menulis format JSON"],
            ["<code>csv</code>", "Membaca dan menulis file tabel seperti Excel"],
            ["<code>collections</code>", "Struktur data tambahan seperti Counter dan defaultdict"]
          ]
        },
        {
          t: "code",
          file: "main.py",
          code: `from math import sqrt
from datetime import date

print("Akar 144:", sqrt(144))
print("Hari ini:", date.today())`,
          out: "Akar 144: 12.0\nHari ini: 2026-12-27 (tanggal mengikuti hari ini)"
        },
        {
          t: "fill",
          prompt: "Lengkapi agar fungsi sqrt bisa dipakai tanpa menulis math.sqrt.",
          before: "from math import ",
          answer: "sqrt",
          after: "\nprint(sqrt(64))",
          placeholder: "nama fungsi",
          explain: "from math import sqrt mengimpor fungsi sqrt langsung sehingga bisa dipanggil sebagai sqrt(64)."
        },
        { t: "h2", text: "Library tambahan dan pip" },
        {
          t: "p",
          html: "Selain modul bawaan, ada ribuan library buatan komunitas di <a href=\"https://pypi.org\" target=\"_blank\" rel=\"noopener\">PyPI</a>. Contohnya <code>requests</code> untuk mengambil data dari internet, <code>pandas</code> untuk analisis data, dan <code>pygame</code> untuk membuat game. Library dipasang dengan <code>pip</code>."
        },
        {
          t: "terminal",
          title: "Memasang library dengan pip",
          lines: [
            { prompt: "$", text: "python3 -m pip install requests" },
            { output: "Successfully installed requests-2.x.x ..." },
            { output: "Windows: py -m pip install requests" }
          ]
        },
        { t: "h2", text: "Menjaga proyek tetap rapi: virtual environment" },
        {
          t: "p",
          html: "Bayangkan setiap proyek punya kotak alat sendiri. Dengan <strong>virtual environment</strong> (<code>venv</code>), library yang dipasang untuk satu proyek tidak mengganggu proyek lain."
        },
        {
          t: "terminal",
          title: "Membuat dan mengaktifkan virtual environment",
          lines: [
            { prompt: "$", text: "python3 -m venv .venv" },
            { prompt: "$", text: "source .venv/bin/activate        # macOS / Linux" },
            { output: "(.venv) $   ← tanda bahwa venv aktif" },
            { output: "Windows PowerShell: .venv\\Scripts\\Activate.ps1" },
            { output: "Matikan dengan: deactivate" }
          ]
        },
        {
          t: "list",
          style: "numbered",
          items: [
            "Buat folder proyek dan file <code>.py</code> di dalamnya.",
            "Buat venv dengan <code>python3 -m venv .venv</code>, lalu aktifkan.",
            "Pasang library dengan <code>python3 -m pip install nama-library</code>.",
            "Simpan daftar library di <code>requirements.txt</code> dengan <code>pip freeze > requirements.txt</code>.",
            "Jangan bagikan folder <code>.venv</code>; orang lain cukup menjalankan <code>pip install -r requirements.txt</code>."
          ]
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Perintah apa yang dipakai untuk memakai modul math di file Python?",
              options: ["include math", "import math", "using math", "require math"],
              answer: 1,
              explain: "Python memakai kata kunci import untuk memuat modul, misalnya import math."
            },
            {
              q: "Apa fungsi virtual environment (.venv)?",
              options: [
                "Membuat program berjalan lebih cepat",
                "Memisahkan library tiap proyek agar tidak saling mengganggu",
                "Mengubah Python menjadi bahasa lain",
                "Menghapus file yang tidak dipakai"
              ],
              answer: 1,
              explain: "Virtual environment memberi setiap proyek ruang library sendiri sehingga versi library tidak bentrok."
            },
            {
              q: "Setelah import math, bagaimana cara memanggil fungsi sqrt?",
              options: ["sqrt(81)", "math.sqrt(81)", "Math.sqrt(81)", "math->sqrt(81)"],
              answer: 1,
              explain: "Dengan import math, fungsi dipanggil memakai nama modul di depannya: math.sqrt(81)."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "proyek",
      module: "proyek",
      order: 13,
      title: "Proyek Mini: Buku Kas Sederhana",
      subtitle: "Menggabungkan semua yang sudah dipelajari menjadi satu program berguna untuk mencatat pemasukan dan pengeluaran.",
      duration: 15,
      level: "Pemula",
      goals: [
        "Merancang alur program sederhana sebelum menulis kode",
        "Menggabungkan input, percabangan, perulangan, list, dictionary, dan fungsi",
        "Mencoba program dengan input dan mengembangkan idenya sendiri"
      ],
      blocks: [
        {
          t: "lead",
          html: "Saatnya menggabungkan semua yang sudah kita pelajari! Kita akan membuat <strong>Buku Kas Sederhana</strong>: program yang bisa mencatat pemasukan, pengeluaran, dan menampilkan saldo. Program ini memakai menu angka seperti aplikasi kasir sederhana."
        },
        { t: "h2", text: "Apa yang akan dibuat?" },
        {
          t: "list",
          style: "feature",
          items: [
            "Menu <strong>1</strong>: tambah pemasukan (misalnya uang saku).",
            "Menu <strong>2</strong>: tambah pengeluaran (misalnya beli buku).",
            "Menu <strong>3</strong>: lihat semua transaksi dan saldo akhir.",
            "Menu <strong>4</strong>: keluar dari program.",
            "Semua transaksi disimpan di sebuah <strong>list</strong> berisi <strong>dictionary</strong>."
          ]
        },
        { t: "h2", text: "Rancangan singkat" },
        {
          t: "table",
          head: ["Bagian", "Tugasnya"],
          rows: [
            ["<code>riwayat</code>", "List untuk menyimpan semua transaksi"],
            ["<code>tambah_transaksi()</code>", "Menambah satu transaksi ke riwayat"],
            ["<code>hitung_total()</code>", "Menjumlahkan transaksi berdasarkan jenis (masuk/keluar)"],
            ["<code>tampilkan_ringkasan()</code>", "Mencetak daftar transaksi, total, dan saldo"],
            ["<code>while True</code>", "Menampilkan menu berulang sampai pengguna memilih keluar"]
          ]
        },
        { t: "h2", text: "Kode lengkap" },
        {
          t: "code",
          file: "main.py",
          stdin: "1\n50000\n2\n15000\n3\n4",
          code: `riwayat = []

def tambah_transaksi(riwayat, jenis, jumlah):
    riwayat.append({"jenis": jenis, "jumlah": jumlah})
    print(f"{jenis} Rp{jumlah:,} dicatat.")

def hitung_total(riwayat, jenis):
    total = 0
    for data in riwayat:
        if data["jenis"] == jenis:
            total += data["jumlah"]
    return total

def tampilkan_ringkasan(riwayat):
    masuk = hitung_total(riwayat, "masuk")
    keluar = hitung_total(riwayat, "keluar")

    print("\\n=== Buku Kas ===")
    if not riwayat:
        print("Belum ada transaksi.")
    else:
        for nomor, data in enumerate(riwayat, start=1):
            print(f"{nomor}. [{data['jenis']}] Rp{data['jumlah']:,}")

    print(f"Total masuk : Rp{masuk:,}")
    print(f"Total keluar: Rp{keluar:,}")
    print(f"Saldo       : Rp{masuk - keluar:,}")

while True:
    print("\\n1. Tambah pemasukan")
    print("2. Tambah pengeluaran")
    print("3. Lihat ringkasan")
    print("4. Keluar")
    pilihan = input("Pilih menu (1-4): ").strip()

    if pilihan == "4":
        print("Sampai jumpa! Simpan catatanmu baik-baik. 👋")
        break
    elif pilihan == "1":
        jumlah = int(input("Jumlah pemasukan: "))
        tambah_transaksi(riwayat, "masuk", jumlah)
    elif pilihan == "2":
        jumlah = int(input("Jumlah pengeluaran: "))
        tambah_transaksi(riwayat, "keluar", jumlah)
    elif pilihan == "3":
        tampilkan_ringkasan(riwayat)
    else:
        print("Pilihan tidak dikenal. Masukkan angka 1-4.")`,
          out: "1. Tambah pemasukan\n2. Tambah pengeluaran\n3. Lihat ringkasan\n4. Keluar\nPilih menu (1-4): 1\nJumlah pemasukan: 50000\nmasuk Rp50,000 dicatat.\n...\n=== Buku Kas ===\n1. [masuk] Rp50,000\n2. [keluar] Rp15,000\nTotal masuk : Rp50,000\nTotal keluar: Rp15,000\nSaldo       : Rp35,000"
        },
        {
          t: "warning",
          title: "Perhatikan tanda \\n",
          html: "Di dalam string, <code>\\n</code> berarti pindah baris. Pada kode di atas, <code>print(\"\\n=== Buku Kas ===\")</code> mencetak baris kosong dulu sebelum judul supaya tampilan lebih rapi. Saat diketik di editor, tulis dua karakter: garis miring terbalik dan huruf n."
        },
        { t: "h2", text: "Mencoba program" },
        {
          t: "p",
          html: "Klik tombol <strong>Coba</strong> pada kode di atas untuk membukanya di Playground. Kotak <em>Input program (stdin)</em> sudah berisi contoh pilihan menu dan jumlah uang. Tekan <strong>Jalankan</strong>, lalu lihat outputnya. Coba juga ubah angkanya atau tambahkan transaksi lain."
        },
        {
          t: "tip",
          title: "Bagaimana kalau pengguna mengetik huruf?",
          html: "Saat ini <code>int(input(...))</code> akan error jika pengguna mengetik huruf. Itu tantangan pengembangan berikutnya: bungkus dengan <code>try/except ValueError</code> agar program meminta angka lagi. Coba sendiri setelah memahami kode dasarnya!"
        },
        { t: "h2", text: "Ide pengembangan" },
        {
          t: "list",
          style: "numbered",
          items: [
            "<strong>Simpan ke file.</strong> Gunakan <code>open()</code> atau modul <code>json</code> agar catatan tidak hilang saat program ditutup.",
            "<strong>Tambahkan kategori.</strong> Misalnya setiap pengeluaran diberi kategori “makanan”, “transportasi”, atau “hiburan”.",
            "<strong>Menu hapus transaksi.</strong> Tampilkan daftar transaksi, lalu minta nomor yang ingin dihapus.",
            "<strong>Validasi input.</strong> Gunakan <code>try/except</code> agar pengguna tidak bisa memasukkan huruf saat diminta jumlah uang.",
            "<strong>Rapikan tampilan.</strong> Tambahkan garis pemisah, emoji, atau warna jika nanti belajar library tambahan."
          ]
        },
        {
          t: "h2", text: "Urutan belajar berikutnya" },
        {
          t: "list",
          style: "feature",
          items: [
            "Selesaikan tantangan di menu <strong>Latihan</strong> untuk menguji pemahaman.",
            "Buka halaman <strong>Cheatsheet</strong> saat lupa sintaks.",
            "Coba modifikasi proyek buku kas dengan idemu sendiri.",
            "Pelajari topik lanjutan: class & object, file JSON, atau library seperti pandas dan Flask."
          ]
        },
        {
          t: "order",
          prompt: "Susun langkah logis program buku kas dari awal sampai selesai.",
          correct: [
            "riwayat = []",
            "def tambah_transaksi(riwayat, jenis, jumlah):",
            "    riwayat.append({\"jenis\": jenis, \"jumlah\": jumlah})",
            "tambah_transaksi(riwayat, \"masuk\", 50000)",
            "print(riwayat)"
          ],
          explain: "List disiapkan dulu, fungsi dibuat, lalu fungsi dipanggil untuk mencatat transaksi, dan terakhir isi list ditampilkan."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Struktur data apa yang dipakai untuk menyimpan setiap transaksi beserta jenis dan jumlahnya?",
              options: ["String", "Dictionary di dalam list", "Angka bulat saja", "Fungsi"],
              answer: 1,
              explain: "Setiap transaksi disimpan sebagai dictionary dengan key jenis dan jumlah, lalu semua dictionary dikumpulkan dalam list riwayat."
            },
            {
              q: "Kenapa menu program memakai while True?",
              options: [
                "Agar program error",
                "Agar menu terus muncul sampai pengguna memilih keluar dengan break",
                "Agar program hanya berjalan sekali",
                "Karena while lebih cepat daripada for"
              ],
              answer: 1,
              explain: "while True membuat menu berulang terus. Loop berhenti saat pengguna memilih 4 dan perintah break dijalankan."
            },
            {
              q: "Apa fungsi return di dalam hitung_total()?",
              options: [
                "Mencetak total ke layar",
                "Menghentikan program selamanya",
                "Mengembalikan nilai total agar bisa dipakai di tempat lain",
                "Membuat variabel baru"
              ],
              answer: 2,
              explain: "return mengembalikan hasil perhitungan ke pemanggil fungsi, sehingga nilainya bisa disimpan atau dicetak."
            }
          ]
        }
      ]
    }
  ],

  challenges: [
    {
      id: "sapaan",
      title: "Sapaan Pertama",
      level: "Pemanasan",
      topic: "Dasar",
      minutes: 3,
      prompt: "Cetak tepat satu baris: Halo, Python!",
      detail: "Gunakan fungsi print dengan teks di dalam tanda kutip.",
      expect: "Halo, Python!",
      starter: "# tulis kode di sini\n",
      hint: "Tulis print(\"Halo, Python!\") lalu jalankan.",
      solution: "print(\"Halo, Python!\")\n"
    },
    {
      id: "biodata",
      title: "Biodata Sederhana",
      level: "Mudah",
      topic: "Input",
      minutes: 4,
      prompt: "Baca nama dan umur dari input, lalu cetak dua baris: Halo, <nama>! dan Umurmu <umur> tahun.",
      detail: "Input sudah berisi dua baris: nama lalu umur. Jangan menambahkan teks pertanyaan di input() agar output rapi.",
      expect: "Halo, Rina!\nUmurmu 16 tahun.",
      stdin: "Rina\n16",
      starter: "nama = input()\numur = int(input())\n# tulis kode di sini\n",
      hint: "Gunakan f-string: print(f\"Halo, {nama}!\") dan print(f\"Umurmu {umur} tahun.\").",
      solution: "nama = input()\numur = int(input())\nprint(f\"Halo, {nama}!\")\nprint(f\"Umurmu {umur} tahun.\")\n"
    },
    {
      id: "luas",
      title: "Luas & Keliling",
      level: "Pemanasan",
      topic: "Dasar",
      minutes: 4,
      prompt: "Hitung luas dan keliling persegi panjang dengan panjang 8 dan lebar 5. Cetak dua baris: Luas: 40 dan Keliling: 26.",
      detail: "Luas = panjang * lebar; keliling = 2 * (panjang + lebar).",
      expect: "Luas: 40\nKeliling: 26",
      starter: "panjang = 8\nlebar = 5\n# tulis kode di sini\n",
      hint: "Simpan hasil di variabel, lalu cetak dengan print(\"Luas:\", luas).",
      solution: "panjang = 8\nlebar = 5\nluas = panjang * lebar\nkeliling = 2 * (panjang + lebar)\nprint(\"Luas:\", luas)\nprint(\"Keliling:\", keliling)\n"
    },
    {
      id: "genap-ganjil",
      title: "Genap atau Ganjil",
      level: "Mudah",
      topic: "Percabangan",
      minutes: 5,
      prompt: "Baca satu angka dari input, lalu cetak apakah angka itu genap atau ganjil. Contoh: 7 adalah bilangan ganjil",
      detail: "Gunakan operator sisa bagi % 2 dan percabangan if/else. Input sudah berisi angka 7.",
      expect: "7 adalah bilangan ganjil",
      stdin: "7",
      starter: "angka = int(input())\n# tulis kode di sini\n",
      hint: "Kalau angka % 2 == 0 berarti genap; selain itu ganjil.",
      solution: "angka = int(input())\nif angka % 2 == 0:\n    print(f\"{angka} adalah bilangan genap\")\nelse:\n    print(f\"{angka} adalah bilangan ganjil\")\n"
    },
    {
      id: "hitung-mundur",
      title: "Hitung Mundur",
      level: "Mudah",
      topic: "Perulangan",
      minutes: 5,
      prompt: "Cetak hitungan mundur dari 5 sampai 1, lalu cetak Go! di baris terakhir.",
      detail: "Gunakan for dan range(5, 0, -1), lalu satu print tambahan setelah loop.",
      expect: "5\n4\n3\n2\n1\nGo!",
      starter: "# tulis kode di sini\n",
      hint: "for i in range(5, 0, -1): print(i). Setelah loop selesai, print(\"Go!\").",
      solution: "for i in range(5, 0, -1):\n    print(i)\nprint(\"Go!\")\n"
    },
    {
      id: "fungsi-sapa",
      title: "Fungsi Sapa",
      level: "Menantang",
      topic: "Fungsi",
      minutes: 6,
      prompt: "Buat fungsi sapa(nama) yang mengembalikan teks Halo, <nama>!. Lalu panggil untuk Rina dan Budi, dan cetak hasilnya masing-masing di baris baru.",
      detail: "Fungsi harus memakai return, bukan print di dalamnya. Output: Halo, Rina! lalu Halo, Budi!.",
      expect: "Halo, Rina!\nHalo, Budi!",
      starter: "def sapa(nama):\n    # tulis di sini\n    pass\n\n# panggil dan cetak hasilnya\n",
      hint: "return f\"Halo, {nama}!\" lalu print(sapa(\"Rina\")) dan print(sapa(\"Budi\")).",
      solution: "def sapa(nama):\n    return f\"Halo, {nama}!\"\n\nprint(sapa(\"Rina\"))\nprint(sapa(\"Budi\"))\n"
    },
    {
      id: "daftar-nilai",
      title: "Daftar Nilai",
      level: "Menantang",
      topic: "Koleksi",
      minutes: 7,
      prompt: "Diberikan list nilai [80, 95, 70, 88]. Cetak setiap nilai dengan nomor urut (1. 80, dst.), lalu cetak rata-ratanya dengan format Rata-rata: 83.25.",
      detail: "Gunakan enumerate(..., start=1) untuk nomor urut dan sum(nilai) / len(nilai) untuk rata-rata.",
      expect: "1. 80\n2. 95\n3. 70\n4. 88\nRata-rata: 83.25",
      starter: "nilai = [80, 95, 70, 88]\n# tulis kode di sini\n",
      hint: "for nomor, n in enumerate(nilai, start=1): print(f\"{nomor}. {n}\"). Rata-rata = sum(nilai) / len(nilai).",
      solution: "nilai = [80, 95, 70, 88]\nfor nomor, n in enumerate(nilai, start=1):\n    print(f\"{nomor}. {n}\")\nrata = sum(nilai) / len(nilai)\nprint(f\"Rata-rata: {rata}\")\n"
    },
    {
      id: "buku-kontak",
      title: "Buku Kontak",
      level: "Menantang",
      topic: "Koleksi",
      minutes: 7,
      prompt: "Diberikan dictionary kontak {\"Rina\": \"08123\", \"Budi\": \"08999\"}. Cetak setiap pasangan dalam format nama: nomor, satu per baris, urut sesuai isi dictionary.",
      detail: "Gunakan loop for nama, nomor in kontak.items(): lalu print(f\"{nama}: {nomor}\").",
      expect: "Rina: 08123\nBudi: 08999",
      starter: "kontak = {\"Rina\": \"08123\", \"Budi\": \"08999\"}\n# tulis kode di sini\n",
      hint: "items() menghasilkan pasangan key dan value. Format dengan f-string.",
      solution: "kontak = {\"Rina\": \"08123\", \"Budi\": \"08999\"}\nfor nama, nomor in kontak.items():\n    print(f\"{nama}: {nomor}\")\n"
    }
  ],

  cheatsheet: [
    {
      icon: "variable",
      title: "Variabel & Tipe Data",
      items: [
        { title: "Membuat variabel", code: `nama = "Rina"\numur = 17\ntinggi = 158.5\naktif = True\nkosong = None` },
        { title: "Mengecek tipe", code: `type(17).__name__       # 'int'\ntype("Halo").__name__    # 'str'\nint("17")               # 17\nstr(17)                 # '17'` }
      ]
    },
    {
      icon: "terminal",
      title: "Cetak & Input",
      items: [
        { title: "print", code: `print("Halo")\nprint("Nama:", nama)\nprint("A", "B", sep="-")\nprint("Baris 1\\nBaris 2")` },
        { title: "input & f-string", code: `nama = input("Nama: ")\numur = int(input("Umur: "))\nprint(f"Halo {nama}, umurmu {umur}")` }
      ]
    },
    {
      icon: "flow",
      title: "Operator & Percabangan",
      items: [
        { title: "Aritmetika & perbandingan", code: `7 + 3    # 10\n7 // 2   # 3 (bagi bulat)\n7 % 2    # 1 (sisa)\n2 ** 3   # 8 (pangkat)\n5 == 5   # True\n5 != 3   # True` },
        { title: "if / elif / else", code: `if nilai >= 90:\n    print("A")\nelif nilai >= 80:\n    print("B")\nelse:\n    print("Belum lulus")` }
      ]
    },
    {
      icon: "function",
      title: "Perulangan & Fungsi",
      items: [
        { title: "for & while", code: `for i in range(1, 6):\n    print(i)\n\nfor nama in ["Rina", "Budi"]:\n    print(nama)\n\nwhile energi > 0:\n    energi -= 1` },
        { title: "def & return", code: `def luas(panjang, lebar):\n    return panjang * lebar\n\nhasil = luas(8, 5)\nprint(hasil)   # 40` }
      ]
    },
    {
      icon: "layers",
      title: "List & Dictionary",
      items: [
        { title: "List", code: `buah = ["apel", "jeruk", "mangga"]\nbuah[0]            # apel\nbuah[-1]           # mangga\nbuah.append("pisang")\nlen(buah)          # 4\nfor item in buah:\n    print(item)` },
        { title: "Dictionary", code: `siswa = {"nama": "Rina", "umur": 16}\nsiswa["nama"]              # Rina\nsiswa.get("nilai", 0)       # 0\nsiswa["nilai"] = 88\nfor k, v in siswa.items():\n    print(k, v)` }
      ]
    },
    {
      icon: "bookOpen",
      title: "String",
      items: [
        { title: "Slicing & method", code: `kata = "Python"\nkata[0]        # P\nkata[1:4]      # yth\nkata.upper()   # PYTHON\nkata.lower()   # python\n"  hai  ".strip()   # hai\n"a b c".split()     # ['a', 'b', 'c']` }
      ]
    },
    {
      icon: "shield",
      title: "Error & File",
      items: [
        { title: "try / except", code: `try:\n    umur = int(input("Umur: "))\nexcept ValueError:\n    print("Masukkan angka!")\nfinally:\n    print("Selesai")` },
        { title: "Baca & tulis file", code: `with open("data.txt", "w", encoding="utf-8") as f:\n    f.write("Halo\\n")\n\nwith open("data.txt", "r", encoding="utf-8") as f:\n    print(f.read())` }
      ]
    },
    {
      icon: "plug",
      title: "Import & Modul",
      items: [
        { title: "Mengimpor modul", code: `import math\nimport random as acak\nfrom math import sqrt\n\nprint(math.pi)\nprint(sqrt(81))\nprint(acak.randint(1, 6))` }
      ]
    }
  ]
};
