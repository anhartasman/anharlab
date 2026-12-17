window.DATA = {
  modules: [
    {
      id: "fondasi",
      no: "01",
      title: "Fondasi Java",
      desc: "Kenalan dengan Java, pasang JDK, lalu pahami variabel, tipe data, operator, dan input.",
      color: "cyan"
    },
    {
      id: "kendali",
      no: "02",
      title: "Alur Program",
      desc: "Ambil keputusan dengan if dan switch, ulangi pekerjaan dengan loop, lalu rapikan kode dengan method.",
      color: "mint"
    },
    {
      id: "data",
      no: "03",
      title: "Mengolah Data",
      desc: "Simpan banyak nilai dengan array dan ArrayList, lalu olah teks dengan String.",
      color: "amber"
    },
    {
      id: "oop",
      no: "04",
      title: "Class & Object",
      desc: "Buat tipe datamu sendiri dengan class, lindungi datanya, lalu satukan semua di proyek mini.",
      color: "violet"
    }
  ],

  lessons: [
    /* ================================================================== */
    {
      id: "kenalan",
      module: "fondasi",
      order: 1,
      title: "Kenalan dengan Java",
      subtitle: "Apa itu Java, bagaimana cara kerjanya, dan kenapa sampai sekarang masih banyak dipakai.",
      duration: 7,
      level: "Pemula",
      goals: [
        "Mengetahui apa itu Java dan di mana saja Java dipakai",
        "Memahami alur kode Java: ditulis, dikompilasi, lalu dijalankan JVM",
        "Membedakan JDK, JRE, dan JVM"
      ],
      blocks: [
        {
          t: "lead",
          html: "Java adalah bahasa pemrograman yang dibuat oleh James Gosling dan timnya di Sun Microsystems, lalu dirilis tahun 1995. Sekarang Java dikelola oleh Oracle dan komunitas OpenJDK. Hampir 30 tahun kemudian, Java tetap jadi salah satu bahasa yang paling banyak dipakai di dunia kerja."
        },
        { t: "h2", text: "Program Java pertama yang akan kamu lihat" },
        {
          t: "p",
          html: "Sebelum masuk ke teori, lihat dulu wujudnya. Ini program Java paling sederhana: ia hanya mencetak satu kalimat ke layar."
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Halo, dunia!");
    }
}`,
          out: "Halo, dunia!"
        },
        {
          t: "p",
          html: "Kelihatannya agak panjang untuk sekadar mencetak satu kalimat, ya? Tenang. Setiap kata di situ punya arti, dan di materi berikutnya kita bongkar satu per satu. Untuk sekarang, cukup ingat bahwa perintah yang benar-benar mencetak teks adalah <code>System.out.println(...)</code>."
        },
        { t: "h2", text: "Bagaimana kode Java dijalankan?" },
        {
          t: "p",
          html: "Komputer tidak bisa langsung membaca kode Java. Kode itu perlu diterjemahkan dulu. Java melakukannya dalam dua tahap:"
        },
        {
          t: "list",
          style: "numbered",
          items: [
            "Kamu menulis kode di file berakhiran <code>.java</code>, misalnya <code>Main.java</code>.",
            "Compiler <code>javac</code> memeriksa kode dan menerjemahkannya menjadi <strong>bytecode</strong> di file <code>Main.class</code>. Kalau ada salah ketik, kesalahannya ketahuan di tahap ini.",
            "<strong>JVM</strong> (Java Virtual Machine) membaca bytecode itu dan menjalankannya di komputermu."
          ]
        },
        {
          t: "p",
          html: "Karena yang dijalankan adalah bytecode, file <code>.class</code> yang sama bisa berjalan di Windows, macOS, maupun Linux, asalkan di sana ada JVM. Inilah semboyan terkenal Java: <em>write once, run anywhere</em>, tulis sekali dan jalankan di mana saja."
        },
        {
          t: "table",
          head: ["Istilah", "Kepanjangan", "Isinya"],
          rows: [
            ["<strong>JVM</strong>", "Java Virtual Machine", "Mesin yang menjalankan bytecode"],
            ["<strong>JRE</strong>", "Java Runtime Environment", "JVM + library standar, cukup untuk <em>menjalankan</em> program"],
            ["<strong>JDK</strong>", "Java Development Kit", "JRE + compiler <code>javac</code> dan alat lain untuk <em>membuat</em> program"]
          ]
        },
        {
          t: "note",
          kind: "tip",
          title: "Yang perlu kamu pasang: JDK",
          html: "Sebagai orang yang menulis program, kamu butuh <strong>JDK</strong>. Di dalamnya sudah ada JVM dan semua yang diperlukan untuk menjalankan program."
        },
        { t: "h2", text: "Ciri khas Java" },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong>Lintas platform.</strong> Satu program bisa berjalan di banyak sistem operasi karena dijalankan oleh JVM.",
            "<strong>Tipe data ketat.</strong> Setiap variabel harus punya tipe yang jelas, misalnya <code>int</code> untuk bilangan bulat. Banyak kesalahan langsung ditangkap compiler sebelum program berjalan.",
            "<strong>Berorientasi objek.</strong> Program disusun dari <em>class</em> dan <em>object</em>. Konsep ini juga dipakai di C#, Kotlin, Python, dan banyak bahasa lain.",
            "<strong>Library bawaan lengkap.</strong> Untuk membaca input, mengolah teks, mengurutkan data, sampai menghitung tanggal, sudah ada alatnya tanpa perlu memasang apa-apa lagi."
          ]
        },
        { t: "h2", text: "Di mana Java dipakai?" },
        {
          t: "table",
          head: ["Bidang", "Contoh", "Kenapa Java?"],
          rows: [
            ["Aplikasi Android", "Banyak aplikasi Android ditulis dengan Java atau Kotlin", "Android sejak awal dibangun di atas ekosistem Java"],
            ["Sistem perusahaan", "Perbankan, asuransi, e-commerce, aplikasi pemerintahan", "Stabil, aman, dan cocok untuk tim besar"],
            ["Backend & API", "Server dengan framework Spring Boot", "Ekosistem matang dan performa bagus"],
            ["Big data", "Hadoop, Kafka, Elasticsearch", "Kuat untuk mengolah data dalam jumlah besar"],
            ["Game", "Minecraft: Java Edition", "Berjalan di banyak sistem operasi"]
          ]
        },
        {
          t: "warning",
          title: "Java bukan JavaScript",
          html: "Namanya mirip, tetapi keduanya bahasa yang berbeda. JavaScript dipakai terutama di browser untuk membuat halaman web interaktif. Hubungan keduanya kira-kira seperti <em>mobil</em> dan <em>karpet mobil</em>: namanya saja yang mirip."
        },
        { t: "h2", text: "Urutan materi kita" },
        {
          t: "list",
          style: "numbered",
          items: [
            "<strong>Fondasi Java:</strong> memasang JDK, program pertama, variabel, tipe data, operator, dan input.",
            "<strong>Alur program:</strong> percabangan <code>if</code>/<code>switch</code>, perulangan, dan method.",
            "<strong>Mengolah data:</strong> array, String, dan ArrayList.",
            "<strong>Class &amp; object:</strong> membuat class sendiri, enkapsulasi, lalu proyek mini."
          ]
        },
        {
          t: "tip",
          title: "Cara belajar yang paling ampuh",
          html: "Jangan cuma membaca. Ketik ulang setiap contoh, jalankan, lalu ubah sedikit dan tebak hasilnya sebelum menekan Jalankan. Tombol <strong>Coba</strong> di setiap contoh kode akan membukanya di Playground."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa tugas compiler javac?",
              options: [
                "Menjalankan program di browser",
                "Menerjemahkan file .java menjadi bytecode .class",
                "Memasang JDK",
                "Merapikan tampilan kode"
              ],
              answer: 1,
              explain: "javac memeriksa kode dan menerjemahkannya menjadi bytecode. Bytecode inilah yang nanti dijalankan oleh JVM."
            },
            {
              q: "Kenapa program Java bisa berjalan di Windows, macOS, dan Linux tanpa diubah?",
              options: [
                "Karena Java hanya bisa dipakai di satu sistem operasi",
                "Karena bytecode dijalankan oleh JVM yang tersedia di masing-masing sistem",
                "Karena Java sama dengan JavaScript",
                "Karena kodenya ditulis ulang otomatis"
              ],
              answer: 1,
              explain: "Setiap sistem operasi punya JVM sendiri. Bytecode yang sama bisa dijalankan oleh JVM mana pun."
            },
            {
              q: "Untuk menulis dan menjalankan program Java, apa yang harus dipasang?",
              options: ["JRE saja", "JVM saja", "JDK", "Browser terbaru"],
              answer: 2,
              explain: "JDK berisi compiler javac sekaligus JVM. Tanpa javac, kamu tidak bisa mengompilasi kode sendiri."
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
      title: "Pasang JDK & Program Pertama",
      subtitle: "Siapkan JDK dan editor, lalu pahami setiap bagian dari program Hello World.",
      duration: 10,
      level: "Pemula",
      goals: [
        "Memasang JDK dan memeriksa instalasinya",
        "Memahami arti setiap baris program Java paling sederhana",
        "Mengompilasi dan menjalankan program dari terminal"
      ],
      blocks: [
        {
          t: "lead",
          html: "Ada dua hal yang kita butuhkan: <strong>JDK</strong> untuk mengompilasi dan menjalankan program, serta <strong>editor</strong> untuk menulis kode. Setelah keduanya siap, kita tulis program pertama dan bahas setiap barisnya."
        },
        {
          t: "note",
          kind: "tip",
          title: "Panduan instalasi lengkap",
          html: "<p>Butuh langkah khusus untuk Windows, macOS, atau Linux, plus daftar alat yang wajib dan opsional? Buka <a href=\"#/setup\">Panduan Setup</a>.</p>"
        },
        { t: "h2", text: "1. Pasang JDK" },
        {
          t: "list",
          style: "numbered",
          items: [
            "Buka <a href=\"https://adoptium.net\" target=\"_blank\" rel=\"noopener\">adoptium.net</a>, lalu unduh <strong>JDK versi LTS</strong> (misalnya 21) untuk sistem operasimu. Versi LTS mendapat dukungan jangka panjang, jadi aman untuk belajar.",
            "Jalankan installer seperti biasa. Di Windows, centang pilihan <em>Set JAVA_HOME</em> dan <em>Add to PATH</em> bila ada.",
            "Tutup lalu buka kembali terminal, kemudian periksa dengan perintah di bawah."
          ]
        },
        {
          t: "terminal",
          title: "Terminal",
          lines: [
            { prompt: "$", text: "java -version" },
            { output: "openjdk version \"21.0.5\" 2024-10-15 LTS" },
            { prompt: "$", text: "javac -version" },
            { output: "javac 21.0.5" }
          ]
        },
        {
          t: "p",
          html: "Kalau kedua perintah menampilkan nomor versi, JDK sudah siap. Untuk editor, ada dua pilihan populer yang gratis: <strong>IntelliJ IDEA Community</strong> atau <strong>VS Code</strong> dengan ekstensi <em>Extension Pack for Java</em>. Keduanya memberi warna pada kode, saran otomatis, dan tombol untuk menjalankan program."
        },
        { t: "h2", text: "2. Program pertama" },
        {
          t: "p",
          html: "Buat folder baru, misalnya <code>belajar-java</code>, lalu buat file bernama <code>Main.java</code> berisi kode berikut."
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Halo, saya sedang belajar Java!");
    }
}`,
          out: "Halo, saya sedang belajar Java!"
        },
        {
          t: "table",
          head: ["Bagian", "Artinya"],
          rows: [
            ["<code>public class Main</code>", "Membuat class bernama <code>Main</code>. Di Java, semua kode harus berada di dalam class."],
            ["<code>{ ... }</code>", "Kurung kurawal menandai awal dan akhir sebuah blok kode."],
            ["<code>public static void main(String[] args)</code>", "Method <code>main</code>, yaitu titik awal program. Saat program dijalankan, Java mencari method ini dan mengeksekusi isinya."],
            ["<code>System.out.println(...)</code>", "Mencetak teks ke layar, lalu pindah ke baris baru."],
            ["<code>;</code>", "Titik koma menandai akhir satu perintah. Jangan sampai lupa!"]
          ]
        },
        {
          t: "note",
          kind: "info",
          title: "Tidak perlu hafal arti public static void sekarang",
          html: "Kata <code>public</code>, <code>static</code>, dan <code>void</code> akan kita pahami pelan-pelan di materi method dan class. Untuk sementara, anggap saja baris <code>public static void main(String[] args)</code> sebagai “pintu masuk” program yang selalu ditulis sama."
        },
        {
          t: "warning",
          title: "Nama file harus sama dengan nama class",
          html: "Kalau class-nya <code>public class Main</code>, nama filenya wajib <code>Main.java</code>. Huruf besar dan kecil juga berpengaruh: <code>main.java</code> dianggap berbeda dan akan menghasilkan error."
        },
        { t: "h2", text: "3. Kompilasi dan jalankan" },
        {
          t: "terminal",
          title: "Terminal, di dalam folder belajar-java",
          lines: [
            { prompt: "$", text: "javac Main.java" },
            { output: "# tidak ada pesan berarti berhasil; muncul file Main.class" },
            { prompt: "$", text: "java Main" },
            { output: "Halo, saya sedang belajar Java!" }
          ]
        },
        {
          t: "p",
          html: "Perhatikan bahwa saat menjalankan kita menulis <code>java Main</code> tanpa akhiran <code>.class</code>. Sejak Java 11 ada jalan pintas: <code>java Main.java</code> langsung mengompilasi lalu menjalankan program dalam satu langkah. Playground di situs ini memakai cara tersebut."
        },
        { t: "h2", text: "4. print, println, dan printf" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        System.out.print("Satu ");
        System.out.print("baris ");
        System.out.println("yang sama.");
        System.out.println("Ini baris baru.");
        System.out.printf("Nilai %s adalah %d%n", "Budi", 90);
    }
}`,
          out: "Satu baris yang sama.\nIni baris baru.\nNilai Budi adalah 90"
        },
        {
          t: "table",
          head: ["Perintah", "Perilaku"],
          rows: [
            ["<code>print</code>", "Mencetak teks tanpa pindah baris"],
            ["<code>println</code>", "Mencetak teks lalu pindah ke baris baru"],
            ["<code>printf</code>", "Mencetak dengan format: <code>%s</code> untuk teks, <code>%d</code> untuk bilangan bulat, <code>%.2f</code> untuk desimal 2 angka, <code>%n</code> untuk baris baru"]
          ]
        },
        { t: "h2", text: "5. Komentar" },
        {
          t: "p",
          html: "Komentar adalah catatan untuk manusia. Java mengabaikannya saat program dijalankan, jadi kamu bebas menulis penjelasan di sana."
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        // Komentar satu baris diawali dua garis miring.
        System.out.println("Komentar tidak ikut dicetak");

        /*
           Komentar beberapa baris.
           Cocok untuk penjelasan yang lebih panjang.
        */
    }
}`,
          out: "Komentar tidak ikut dicetak"
        },
        {
          t: "fill",
          prompt: "Lengkapi perintah agar teks dicetak lalu kursor pindah ke baris baru.",
          before: "System.out.",
          answer: "println",
          after: "(\"Halo, Java!\");",
          placeholder: "method",
          explain: "println mencetak teks lalu pindah baris. Kalau memakai print, teks berikutnya akan menempel di baris yang sama."
        },
        {
          t: "tip",
          title: "Error itu teman, bukan musuh",
          html: "Pesan error Java menyebut nama file, nomor baris, dan penyebabnya, misalnya <code>Main.java:3: error: ';' expected</code>. Artinya: di baris 3 ada titik koma yang hilang. Biasakan membaca pesan error dengan tenang. Lama-lama kamu akan bisa memperbaikinya dalam hitungan detik."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Class di file ditulis public class Sapa. Apa nama file yang benar?",
              options: ["sapa.java", "Sapa.java", "Main.java", "Sapa.class"],
              answer: 1,
              explain: "Nama file harus persis sama dengan nama public class, termasuk huruf besarnya, dan berakhiran .java."
            },
            {
              q: "Method apa yang dicari Java pertama kali saat program dijalankan?",
              options: ["start", "run", "main", "println"],
              answer: 2,
              explain: "Method main adalah titik masuk program. Tanpa method main, Java tidak tahu harus mulai dari mana."
            },
            {
              q: "Apa output dari: System.out.print(\"A\"); System.out.println(\"B\"); System.out.print(\"C\");",
              options: ["A B C dalam tiga baris", "AB lalu C di baris baru", "ABC dalam satu baris", "A lalu BC di baris baru"],
              answer: 1,
              explain: "print(\"A\") tidak pindah baris, println(\"B\") mencetak B lalu pindah baris, sehingga C muncul di baris berikutnya."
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
      subtitle: "Simpan nilai di variabel dan pilih tipe data yang sesuai.",
      duration: 12,
      level: "Pemula",
      goals: [
        "Membuat variabel dan mengubah nilainya",
        "Mengenal 8 tipe data primitif dan String",
        "Membuat konstanta dengan final"
      ],
      blocks: [
        {
          t: "lead",
          html: "Variabel itu ibarat <strong>kotak berlabel</strong>. Labelnya adalah nama variabel, isinya adalah nilai. Di Java, setiap kotak juga punya <strong>jenis</strong> (tipe data) yang menentukan barang apa yang boleh dimasukkan."
        },
        { t: "h2", text: "Membuat variabel" },
        {
          t: "p",
          html: "Polanya selalu sama: <code>tipe nama = nilai;</code>. Nilainya boleh diubah kapan saja, asalkan tipenya tetap cocok."
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        String nama = "Sari";
        int umur = 17;
        double tinggi = 158.5;
        boolean sudahDaftar = true;

        System.out.println(nama + " berumur " + umur + " tahun");
        System.out.println("Tinggi: " + tinggi + " cm");
        System.out.println("Sudah daftar? " + sudahDaftar);

        umur = 18; // nilai variabel bisa diganti
        System.out.println("Tahun depan: " + umur);
    }
}`,
          out: "Sari berumur 17 tahun\nTinggi: 158.5 cm\nSudah daftar? true\nTahun depan: 18"
        },
        {
          t: "p",
          html: "Tanda <code>+</code> di antara teks dan variabel berfungsi <strong>menyambung</strong> teks. Jadi <code>nama + \" berumur \"</code> menghasilkan <code>Sari berumur </code>."
        },
        { t: "h2", text: "Tipe data primitif" },
        {
          t: "p",
          html: "Java punya 8 tipe dasar yang disebut <strong>tipe primitif</strong>. Kamu tidak perlu langsung memakai semuanya. Untuk pemula, empat yang dicetak tebal sudah cukup untuk hampir semua kebutuhan."
        },
        {
          t: "table",
          head: ["Tipe", "Isinya", "Contoh"],
          rows: [
            ["<strong><code>int</code></strong>", "Bilangan bulat (sekitar ±2,1 miliar)", "<code>int stok = 25;</code>"],
            ["<code>long</code>", "Bilangan bulat yang sangat besar, diakhiri <code>L</code>", "<code>long penduduk = 8000000000L;</code>"],
            ["<code>byte</code>, <code>short</code>", "Bilangan bulat kecil, untuk menghemat memori", "<code>byte level = 5;</code>"],
            ["<strong><code>double</code></strong>", "Bilangan desimal", "<code>double harga = 12500.50;</code>"],
            ["<code>float</code>", "Desimal yang kurang presisi, diakhiri <code>f</code>", "<code>float suhu = 36.5f;</code>"],
            ["<code>char</code>", "Satu karakter, pakai petik satu", "<code>char nilai = 'A';</code>"],
            ["<strong><code>boolean</code></strong>", "Hanya <code>true</code> atau <code>false</code>", "<code>boolean lulus = true;</code>"]
          ]
        },
        {
          t: "p",
          html: "Lalu di mana teks? Teks disimpan dengan <strong><code>String</code></strong>. String bukan tipe primitif melainkan sebuah class, makanya huruf awalnya kapital. Tapi kamu bisa memakainya semudah tipe primitif."
        },
        {
          t: "warning",
          title: "Petik satu dan petik dua itu berbeda",
          html: "<code>'A'</code> (petik satu) adalah <code>char</code>, hanya boleh satu karakter. <code>\"A\"</code> (petik dua) adalah <code>String</code> dan boleh berisi teks sepanjang apa pun. Menulis <code>char huruf = \"A\";</code> akan menghasilkan error."
        },
        { t: "h2", text: "Deklarasi dulu, isi belakangan" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int skor;          // hanya dibuat, belum diisi
        skor = 80;         // baru diisi di sini
        skor = skor + 15;  // ambil nilai lama, tambah 15

        int a = 3, b = 4;  // beberapa variabel sekaligus
        var kota = "Bandung"; // Java 10+: tipe ditebak dari nilainya

        System.out.println(skor);
        System.out.println(a + b);
        System.out.println(kota);
    }
}`,
          out: "95\n7\nBandung"
        },
        {
          t: "note",
          kind: "info",
          title: "Tentang var",
          html: "Dengan <code>var</code>, Java menebak tipe dari nilai awalnya. <code>var kota = \"Bandung\"</code> tetap bertipe <code>String</code> dan tidak bisa diisi angka. Untuk belajar, sebaiknya tulis tipenya secara lengkap dulu supaya kamu terbiasa memikirkan tipe data."
        },
        { t: "h2", text: "Konstanta dengan final" },
        {
          t: "p",
          html: "Beberapa nilai tidak boleh berubah, misalnya nilai π atau tarif pajak. Tambahkan <code>final</code> di depannya. Sesuai kebiasaan, nama konstanta ditulis dengan huruf kapital semua."
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        final double PI = 3.14;
        final int MAKS_PESERTA = 30;

        double r = 7;
        System.out.println("Luas lingkaran: " + (PI * r * r));
        System.out.println("Kuota kelas: " + MAKS_PESERTA);
        // PI = 3.14159; -> error: cannot assign a value to final variable PI
    }
}`,
          out: "Luas lingkaran: 153.86\nKuota kelas: 30"
        },
        { t: "h2", text: "Aturan memberi nama" },
        {
          t: "list",
          items: [
            "Boleh berisi huruf, angka, <code>_</code>, dan <code>$</code>, tetapi <strong>tidak boleh diawali angka</strong> dan tidak boleh ada spasi.",
            "Huruf besar-kecil dibedakan: <code>nilai</code> dan <code>Nilai</code> adalah dua variabel berbeda.",
            "Tidak boleh memakai kata kunci Java seperti <code>int</code>, <code>class</code>, atau <code>public</code>.",
            "Kebiasaan di Java: variabel memakai <strong>camelCase</strong> (<code>totalHarga</code>, <code>jumlahSiswa</code>), class memakai <strong>PascalCase</strong> (<code>Main</code>, <code>Siswa</code>)."
          ]
        },
        {
          t: "fill",
          prompt: "Lengkapi kata kunci agar nilai DISKON tidak bisa diubah lagi.",
          before: "",
          answer: "final",
          after: " int DISKON = 10;",
          placeholder: "kata kunci",
          explain: "final membuat variabel hanya bisa diisi sekali. Kalau ada kode yang mencoba mengubahnya, compiler langsung menolak."
        },
        {
          t: "tip",
          title: "Pilih nama yang menjelaskan isinya",
          html: "<code>int x = 75;</code> memang jalan, tetapi <code>int nilaiUjian = 75;</code> jauh lebih mudah dipahami saat kode dibaca lagi minggu depan, baik olehmu maupun orang lain."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Tipe data apa yang paling tepat untuk menyimpan harga 12500.75?",
              options: ["int", "double", "char", "boolean"],
              answer: 1,
              explain: "Harga tersebut punya angka di belakang koma, jadi butuh tipe desimal seperti double."
            },
            {
              q: "Manakah deklarasi yang SALAH?",
              options: ["char huruf = 'B';", "String kota = \"Medan\";", "int 2jumlah = 5;", "boolean aktif = false;"],
              answer: 2,
              explain: "Nama variabel tidak boleh diawali angka. 2jumlah akan menghasilkan error kompilasi."
            },
            {
              q: "Kenapa String ditulis dengan huruf S kapital?",
              options: [
                "Karena String adalah sebuah class, bukan tipe primitif",
                "Supaya terlihat penting",
                "Karena semua tipe data Java diawali huruf kapital",
                "Itu hanya kebiasaan dan boleh ditulis string"
              ],
              answer: 0,
              explain: "Tipe primitif ditulis huruf kecil (int, double, boolean). String adalah class, dan nama class di Java diawali huruf kapital."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "operator",
      module: "fondasi",
      order: 4,
      title: "Operator & Input Pengguna",
      subtitle: "Berhitung, membandingkan nilai, dan membaca ketikan pengguna dengan Scanner.",
      duration: 14,
      level: "Pemula",
      goals: [
        "Memakai operator aritmetika, termasuk pembagian bulat dan modulo",
        "Mengubah tipe data dengan casting",
        "Membaca input pengguna dengan Scanner"
      ],
      blocks: [
        {
          t: "lead",
          html: "Program jadi menarik ketika bisa <strong>menghitung</strong> dan <strong>menerima input</strong>. Di materi ini kita belajar operator dasar, beberapa jebakan yang sering membuat pemula bingung, lalu cara membaca ketikan pengguna."
        },
        { t: "h2", text: "Operator aritmetika" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int a = 17;
        int b = 5;

        System.out.println("tambah : " + (a + b));
        System.out.println("kurang : " + (a - b));
        System.out.println("kali   : " + (a * b));
        System.out.println("bagi   : " + (a / b));
        System.out.println("sisa   : " + (a % b));
        System.out.println("bagi desimal: " + (17.0 / 5));
    }
}`,
          out: "tambah : 22\nkurang : 12\nkali   : 85\nbagi   : 3\nsisa   : 2\nbagi desimal: 3.4"
        },
        {
          t: "warning",
          title: "17 / 5 hasilnya 3, bukan 3.4",
          html: "Kalau kedua angka bertipe <code>int</code>, hasil pembagiannya juga <code>int</code>, dan bagian desimalnya <strong>dibuang</strong> (bukan dibulatkan). Supaya hasilnya desimal, salah satu angka harus bertipe <code>double</code>, misalnya <code>17.0 / 5</code>."
        },
        {
          t: "p",
          html: "Operator <code>%</code> (modulo) memberi <strong>sisa pembagian</strong>. Ini sangat berguna, misalnya untuk mengecek bilangan genap: <code>angka % 2 == 0</code>."
        },
        { t: "h2", text: "Casting: mengubah tipe" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int total = 7;
        int jumlah = 2;

        double rataRata = (double) total / jumlah;
        System.out.println(rataRata);

        double nilai = 89.9;
        int dibulatkanKeBawah = (int) nilai;
        System.out.println(dibulatkanKeBawah);

        System.out.println(Math.round(nilai));
    }
}`,
          out: "3.5\n89\n90"
        },
        {
          t: "p",
          html: "<code>(double) total</code> mengubah <code>total</code> menjadi desimal <em>sebelum</em> dibagi. Sebaliknya, <code>(int) 89.9</code> memotong desimalnya menjadi <code>89</code>. Kalau ingin pembulatan biasa, pakai <code>Math.round</code>."
        },
        { t: "h2", text: "Penugasan singkat" },
        {
          t: "table",
          head: ["Bentuk singkat", "Sama dengan"],
          rows: [
            ["<code>x += 5</code>", "<code>x = x + 5</code>"],
            ["<code>x -= 2</code>", "<code>x = x - 2</code>"],
            ["<code>x *= 3</code>", "<code>x = x * 3</code>"],
            ["<code>x++</code>", "<code>x = x + 1</code>"],
            ["<code>x--</code>", "<code>x = x - 1</code>"]
          ]
        },
        { t: "h2", text: "Perbandingan dan logika" },
        {
          t: "p",
          html: "Operator ini menghasilkan nilai <code>boolean</code> (<code>true</code>/<code>false</code>) dan nanti dipakai di <code>if</code> serta perulangan."
        },
        {
          t: "table",
          head: ["Operator", "Arti", "Contoh (umur = 20)"],
          rows: [
            ["<code>==</code>", "sama dengan", "<code>umur == 20</code> → true"],
            ["<code>!=</code>", "tidak sama dengan", "<code>umur != 20</code> → false"],
            ["<code>&gt;</code> <code>&lt;</code> <code>&gt;=</code> <code>&lt;=</code>", "lebih besar / kecil", "<code>umur &gt;= 17</code> → true"],
            ["<code>&amp;&amp;</code>", "DAN: keduanya harus benar", "<code>umur &gt; 10 &amp;&amp; umur &lt; 18</code> → false"],
            ["<code>||</code>", "ATAU: salah satu benar sudah cukup", "<code>umur &lt; 5 || umur &gt; 18</code> → true"],
            ["<code>!</code>", "BUKAN: membalik nilai", "<code>!(umur == 20)</code> → false"]
          ]
        },
        {
          t: "note",
          kind: "warning",
          title: "= dan == itu berbeda",
          html: "Satu sama dengan (<code>=</code>) berarti <em>mengisi</em> nilai. Dua sama dengan (<code>==</code>) berarti <em>membandingkan</em>. Tertukar keduanya adalah salah satu kesalahan paling umum."
        },
        { t: "h2", text: "Jebakan saat menyambung teks" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hasil: " + 2 + 3);
        System.out.println("Hasil: " + (2 + 3));
        System.out.println(2 + 3 + " adalah hasilnya");
    }
}`,
          out: "Hasil: 23\nHasil: 5\n5 adalah hasilnya"
        },
        {
          t: "p",
          html: "Java membaca dari kiri ke kanan. Begitu bertemu teks, tanda <code>+</code> berikutnya dianggap menyambung teks. Jadi <code>\"Hasil: \" + 2</code> menjadi <code>\"Hasil: 2\"</code>, lalu disambung <code>3</code> menjadi <code>\"Hasil: 23\"</code>. Gunakan tanda kurung agar penjumlahan dikerjakan lebih dulu."
        },
        { t: "h2", text: "Membaca input dengan Scanner" },
        {
          t: "p",
          html: "Untuk membaca ketikan pengguna, kita memakai class <code>Scanner</code>. Karena Scanner berada di paket <code>java.util</code>, kita perlu menuliskan <code>import</code> di baris paling atas."
        },
        {
          t: "code",
          code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Nama kamu: ");
        String nama = input.nextLine();

        System.out.print("Umur kamu: ");
        int umur = input.nextInt();

        System.out.println();
        System.out.println("Halo " + nama + ", tahun depan umurmu " + (umur + 1) + " tahun.");
    }
}`,
          stdin: "Budi Santoso\n20",
          out: "Nama kamu: Umur kamu: \nHalo Budi Santoso, tahun depan umurmu 21 tahun."
        },
        {
          t: "table",
          head: ["Method Scanner", "Membaca"],
          rows: [
            ["<code>nextLine()</code>", "Satu baris penuh, termasuk spasi"],
            ["<code>next()</code>", "Satu kata (berhenti di spasi)"],
            ["<code>nextInt()</code>", "Bilangan bulat"],
            ["<code>nextDouble()</code>", "Bilangan desimal"],
            ["<code>nextBoolean()</code>", "<code>true</code> atau <code>false</code>"]
          ]
        },
        {
          t: "note",
          kind: "tip",
          title: "Mencoba input di Playground",
          html: "Ketuk <strong>Coba</strong> pada contoh di atas. Di Playground ada kotak <strong>Input program</strong>: tulis satu nilai per baris, sesuai urutan yang diminta program. Ketikan pengguna tidak ikut tampil di output, karena itu “Nama kamu:” dan “Umur kamu:” terlihat menempel."
        },
        {
          t: "warning",
          title: "Jebakan nextInt() lalu nextLine()",
          html: "Setelah <code>nextInt()</code>, tombol Enter yang kamu tekan masih tertinggal. Akibatnya <code>nextLine()</code> berikutnya langsung membaca baris kosong. Solusinya: panggil <code>input.nextLine();</code> sekali untuk membuang sisa Enter itu sebelum membaca teks."
        },
        {
          t: "fill",
          prompt: "Lengkapi operator untuk mengambil sisa pembagian 17 dibagi 5 (hasilnya 2).",
          before: "int sisa = 17 ",
          answer: "%",
          after: " 5;",
          placeholder: "op",
          explain: "Operator % (modulo) menghasilkan sisa pembagian. 17 = 3 × 5 + 2, jadi sisanya 2."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Berapa hasil dari 7 / 2 jika keduanya bertipe int?",
              options: ["3.5", "3", "4", "Error"],
              answer: 1,
              explain: "Pembagian int dengan int menghasilkan int. Bagian desimal .5 dibuang sehingga hasilnya 3."
            },
            {
              q: "Apa output dari System.out.println(\"Total: \" + 4 + 6);",
              options: ["Total: 10", "Total: 46", "Total: 4 6", "Error"],
              answer: 1,
              explain: "Setelah bertemu teks, + berikutnya menyambung teks. Hasilnya \"Total: 4\" lalu \"Total: 46\". Tulis (4 + 6) agar dijumlah dulu."
            },
            {
              q: "Kenapa perlu menulis import java.util.Scanner;?",
              options: [
                "Supaya program berjalan lebih cepat",
                "Karena Scanner berada di paket java.util dan perlu diperkenalkan dulu",
                "Agar bisa memakai System.out.println",
                "Tidak perlu, import hanya hiasan"
              ],
              answer: 1,
              explain: "Class di luar paket java.lang (seperti Scanner) perlu di-import agar compiler tahu class mana yang dimaksud."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "percabangan",
      module: "kendali",
      order: 5,
      title: "Percabangan: if dan switch",
      subtitle: "Ajari program memilih jalan yang berbeda sesuai kondisi.",
      duration: 12,
      level: "Pemula",
      goals: [
        "Menulis if, else if, dan else",
        "Membandingkan String dengan equals",
        "Memakai switch untuk pilihan yang banyak"
      ],
      blocks: [
        {
          t: "lead",
          html: "Dalam kehidupan sehari-hari kita terus mengambil keputusan: <em>kalau hujan, bawa payung; kalau tidak, pakai topi</em>. Program juga perlu melakukan hal yang sama, dan alatnya adalah <strong>percabangan</strong>."
        },
        { t: "h2", text: "if, else if, else" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int nilai = 82;

        if (nilai >= 90) {
            System.out.println("Predikat A");
        } else if (nilai >= 80) {
            System.out.println("Predikat B");
        } else if (nilai >= 70) {
            System.out.println("Predikat C");
        } else {
            System.out.println("Perlu remedial");
        }
    }
}`,
          out: "Predikat B"
        },
        {
          t: "p",
          html: "Java memeriksa kondisi dari atas ke bawah. Begitu ada satu yang <code>true</code>, bloknya dijalankan dan sisanya dilewati. Karena itu urutan kondisi penting: kalau <code>nilai &gt;= 70</code> ditaruh paling atas, nilai 95 pun akan mendapat predikat C."
        },
        { t: "h2", text: "Menggabungkan kondisi" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int umur = 19;
        boolean punyaSim = true;

        if (umur >= 17 && punyaSim) {
            System.out.println("Boleh mengemudi");
        } else {
            System.out.println("Belum boleh mengemudi");
        }

        int jam = 22;
        if (jam < 6 || jam > 21) {
            System.out.println("Toko sedang tutup");
        }
    }
}`,
          out: "Boleh mengemudi\nToko sedang tutup"
        },
        { t: "h2", text: "Membandingkan String: pakai equals" },
        {
          t: "code",
          code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        System.out.print("Password: ");
        String password = input.nextLine();

        if (password.equals("rahasia123")) {
            System.out.println("Login berhasil");
        } else {
            System.out.println("Password salah");
        }
    }
}`,
          stdin: "rahasia123",
          out: "Password: Login berhasil"
        },
        {
          t: "warning",
          title: "Jangan bandingkan String dengan ==",
          html: "<code>==</code> pada String memeriksa apakah dua variabel menunjuk ke <em>objek yang sama</em>, bukan apakah isinya sama. Hasilnya bisa <code>false</code> padahal teksnya persis sama, terutama untuk teks dari input. Selalu pakai <code>.equals(...)</code>, atau <code>.equalsIgnoreCase(...)</code> bila huruf besar-kecil boleh berbeda."
        },
        { t: "h2", text: "switch untuk banyak pilihan" },
        {
          t: "p",
          html: "Kalau yang diperiksa adalah satu variabel dengan banyak kemungkinan nilai, <code>switch</code> lebih rapi dibanding deretan <code>else if</code>."
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int hari = 6;

        switch (hari) {
            case 1:
                System.out.println("Senin");
                break;
            case 2:
                System.out.println("Selasa");
                break;
            case 6:
            case 7:
                System.out.println("Akhir pekan");
                break;
            default:
                System.out.println("Hari kerja");
        }
    }
}`,
          out: "Akhir pekan"
        },
        {
          t: "note",
          kind: "warning",
          title: "Jangan lupa break",
          html: "Tanpa <code>break</code>, Java akan terus menjalankan <code>case</code> di bawahnya. Kadang ini disengaja, seperti pada <code>case 6</code> dan <code>case 7</code> di atas yang memakai blok yang sama. Tapi lebih sering ini adalah bug yang tidak disengaja."
        },
        {
          t: "p",
          html: "Sejak Java 14 ada bentuk <code>switch</code> yang lebih ringkas memakai tanda panah. Bentuk ini tidak butuh <code>break</code> dan bisa langsung menghasilkan nilai:"
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        String menu = "teh";

        int harga = switch (menu) {
            case "kopi" -> 15000;
            case "teh", "jeruk" -> 8000;
            default -> 0;
        };

        System.out.println("Harga " + menu + ": " + harga);
    }
}`,
          out: "Harga teh: 8000"
        },
        { t: "h2", text: "Operator ternary" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int angka = 7;
        String jenis = (angka % 2 == 0) ? "genap" : "ganjil";
        System.out.println(angka + " adalah bilangan " + jenis);
    }
}`,
          out: "7 adalah bilangan ganjil"
        },
        {
          t: "p",
          html: "Bentuknya <code>kondisi ? nilaiJikaBenar : nilaiJikaSalah</code>. Cocok untuk pilihan sederhana di satu baris. Untuk logika yang panjang, tetap gunakan <code>if</code> agar mudah dibaca."
        },
        {
          t: "order",
          prompt: "Susun kode agar mencetak \"Lulus\" jika nilai minimal 75, selain itu \"Belum lulus\".",
          correct: [
            "int nilai = 80;",
            "if (nilai >= 75) {",
            "    System.out.println(\"Lulus\");",
            "} else {",
            "    System.out.println(\"Belum lulus\");",
            "}"
          ],
          explain: "Variabel dibuat dulu, lalu diperiksa dengan if. Blok else menangani semua kasus selain kondisi if."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Nilai = 95. Kondisi mana yang dicek pertama kali dan menang jika urutannya: if (nilai >= 70) ... else if (nilai >= 90) ...?",
              options: ["nilai >= 90", "nilai >= 70", "Keduanya dijalankan", "Tidak ada yang dijalankan"],
              answer: 1,
              explain: "if diperiksa dari atas. 95 >= 70 sudah true, jadi blok pertama dijalankan dan sisanya dilewati. Kondisi yang paling ketat sebaiknya diletakkan paling atas."
            },
            {
              q: "Cara yang benar untuk membandingkan isi dua String adalah...",
              options: ["a == b", "a = b", "a.equals(b)", "a.compare(b)"],
              answer: 2,
              explain: "equals membandingkan isi teks. == hanya membandingkan apakah kedua variabel menunjuk objek yang sama."
            },
            {
              q: "Apa yang terjadi jika break dihapus dari sebuah case di switch klasik?",
              options: [
                "Program error",
                "Eksekusi lanjut ke case di bawahnya",
                "switch langsung berhenti",
                "case tersebut dilewati"
              ],
              answer: 1,
              explain: "Tanpa break, eksekusi “jatuh” ke case berikutnya (fall-through) sampai bertemu break atau akhir switch."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "perulangan",
      module: "kendali",
      order: 6,
      title: "Perulangan: for, while, do-while",
      subtitle: "Ulangi pekerjaan tanpa menulis kode yang sama berkali-kali.",
      duration: 13,
      level: "Pemula",
      goals: [
        "Memakai for untuk jumlah perulangan yang sudah diketahui",
        "Memakai while dan do-while untuk perulangan berdasarkan kondisi",
        "Mengendalikan loop dengan break dan continue"
      ],
      blocks: [
        {
          t: "lead",
          html: "Bayangkan harus mencetak angka 1 sampai 100. Menulis 100 baris <code>println</code> tentu melelahkan. Dengan <strong>perulangan</strong> (loop), cukup beberapa baris saja."
        },
        { t: "h2", text: "for: kalau jumlahnya sudah jelas" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            System.out.println("Putaran ke-" + i);
        }
    }
}`,
          out: "Putaran ke-1\nPutaran ke-2\nPutaran ke-3\nPutaran ke-4\nPutaran ke-5"
        },
        {
          t: "table",
          head: ["Bagian", "Arti", "Kapan dijalankan"],
          rows: [
            ["<code>int i = 1</code>", "Nilai awal penghitung", "Sekali, di awal"],
            ["<code>i &lt;= 5</code>", "Syarat untuk lanjut", "Sebelum setiap putaran"],
            ["<code>i++</code>", "Ubah penghitung", "Setelah setiap putaran"]
          ]
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int jumlah = 0;
        for (int i = 1; i <= 10; i++) {
            jumlah += i;
        }
        System.out.println("1 + 2 + ... + 10 = " + jumlah);

        for (int i = 10; i >= 0; i -= 5) {
            System.out.println("Hitung mundur: " + i);
        }
    }
}`,
          out: "1 + 2 + ... + 10 = 55\nHitung mundur: 10\nHitung mundur: 5\nHitung mundur: 0"
        },
        { t: "h2", text: "while: selama kondisinya benar" },
        {
          t: "p",
          html: "<code>while</code> cocok ketika kita tidak tahu pasti berapa kali loop harus berjalan, hanya tahu kapan harus berhenti."
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int tabungan = 0;
        int minggu = 0;

        while (tabungan < 100000) {
            tabungan += 30000;
            minggu++;
        }

        System.out.println("Target tercapai setelah " + minggu + " minggu");
        System.out.println("Total tabungan: " + tabungan);
    }
}`,
          out: "Target tercapai setelah 4 minggu\nTotal tabungan: 120000"
        },
        {
          t: "warning",
          title: "Awas loop tanpa akhir",
          html: "Kalau isi loop tidak pernah membuat kondisinya menjadi <code>false</code>, misalnya lupa menulis <code>tabungan += 30000</code>, program akan berputar selamanya. Di Playground, program dihentikan otomatis setelah beberapa detik."
        },
        { t: "h2", text: "do-while: jalan dulu, cek belakangan" },
        {
          t: "p",
          html: "<code>do-while</code> menjalankan isinya <strong>minimal sekali</strong>, baru kemudian memeriksa kondisi. Cocok untuk menu atau meminta input sampai benar."
        },
        {
          t: "code",
          code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        int angka;

        do {
            System.out.print("Masukkan angka 1-10: ");
            angka = input.nextInt();
        } while (angka < 1 || angka > 10);

        System.out.println();
        System.out.println("Terima kasih, kamu memilih " + angka);
    }
}`,
          stdin: "15\n0\n7",
          out: "Masukkan angka 1-10: Masukkan angka 1-10: Masukkan angka 1-10: \nTerima kasih, kamu memilih 7"
        },
        { t: "h2", text: "break dan continue" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (i % 2 == 0) {
                continue; // lewati angka genap
            }
            if (i > 7) {
                break;    // hentikan loop sepenuhnya
            }
            System.out.println(i);
        }
    }
}`,
          out: "1\n3\n5\n7"
        },
        {
          t: "list",
          items: [
            "<code>continue</code> melompati sisa isi loop dan langsung lanjut ke putaran berikutnya.",
            "<code>break</code> keluar dari loop saat itu juga."
          ]
        },
        { t: "h2", text: "Loop di dalam loop" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        for (int baris = 1; baris <= 4; baris++) {
            for (int kolom = 1; kolom <= baris; kolom++) {
                System.out.print("* ");
            }
            System.out.println();
        }
    }
}`,
          out: "* \n* * \n* * * \n* * * * "
        },
        {
          t: "p",
          html: "Loop luar mengatur <strong>baris</strong>, loop dalam mengatur <strong>isi setiap baris</strong>. Pada baris ke-3, loop dalam berjalan 3 kali sehingga tercetak tiga bintang."
        },
        {
          t: "order",
          prompt: "Susun potongan kode agar menghitung jumlah 1 sampai 5, lalu mencetaknya.",
          correct: [
            "int jumlah = 0;",
            "for (int i = 1; i <= 5; i++) {",
            "    jumlah += i;",
            "}",
            "System.out.println(jumlah);"
          ],
          explain: "Variabel jumlah dibuat sebelum loop, ditambah di setiap putaran, lalu dicetak setelah loop selesai. Hasilnya 15."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Berapa kali isi loop for (int i = 0; i < 3; i++) dijalankan?",
              options: ["2 kali", "3 kali", "4 kali", "Tanpa batas"],
              answer: 1,
              explain: "i bernilai 0, 1, dan 2. Saat i menjadi 3, kondisi i < 3 bernilai false sehingga loop berhenti."
            },
            {
              q: "Apa perbedaan utama while dan do-while?",
              options: [
                "do-while lebih cepat",
                "do-while selalu dijalankan minimal sekali",
                "while tidak bisa memakai kondisi",
                "Tidak ada bedanya"
              ],
              answer: 1,
              explain: "do-while memeriksa kondisi di akhir, jadi isinya pasti jalan sekali. while memeriksa di awal, sehingga bisa saja tidak jalan sama sekali."
            },
            {
              q: "Perintah apa yang langsung menghentikan seluruh loop?",
              options: ["continue", "return 0", "break", "stop"],
              answer: 2,
              explain: "break keluar dari loop. continue hanya melewati putaran saat ini."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "method",
      module: "kendali",
      order: 7,
      title: "Method",
      subtitle: "Pecah program menjadi bagian kecil yang punya nama dan bisa dipakai berulang.",
      duration: 13,
      level: "Pemula",
      goals: [
        "Membuat method dengan parameter dan nilai kembalian",
        "Memahami arti void dan return",
        "Mengenal overloading dan method bawaan Math"
      ],
      blocks: [
        {
          t: "lead",
          html: "Method adalah sekumpulan perintah yang diberi nama. Sekali ditulis, bisa dipanggil berkali-kali. Anggap saja seperti <strong>resep</strong>: cukup tulis resep nasi goreng sekali, lalu pakai kapan pun kamu mau memasaknya."
        },
        { t: "h2", text: "Method pertama" },
        {
          t: "code",
          code: `public class Main {
    static void sapa() {
        System.out.println("Halo! Selamat datang di kelas Java.");
    }

    public static void main(String[] args) {
        sapa();
        sapa();
    }
}`,
          out: "Halo! Selamat datang di kelas Java.\nHalo! Selamat datang di kelas Java."
        },
        {
          t: "p",
          html: "Method <code>sapa</code> ditulis di dalam class, di luar <code>main</code>. Untuk menjalankannya, cukup panggil namanya diikuti tanda kurung: <code>sapa();</code>. Kata <code>static</code> membuat method bisa dipanggil langsung dari <code>main</code>. Kita akan membahas <code>static</code> lebih jauh di materi class."
        },
        { t: "h2", text: "Parameter: memberi bahan ke method" },
        {
          t: "code",
          code: `public class Main {
    static void sapa(String nama, int jam) {
        if (jam < 12) {
            System.out.println("Selamat pagi, " + nama);
        } else {
            System.out.println("Selamat siang, " + nama);
        }
    }

    public static void main(String[] args) {
        sapa("Rina", 8);
        sapa("Doni", 14);
    }
}`,
          out: "Selamat pagi, Rina\nSelamat siang, Doni"
        },
        { t: "h2", text: "return: method yang menghasilkan nilai" },
        {
          t: "code",
          code: `public class Main {
    static int luasPersegiPanjang(int panjang, int lebar) {
        return panjang * lebar;
    }

    static boolean genap(int angka) {
        return angka % 2 == 0;
    }

    public static void main(String[] args) {
        int luas = luasPersegiPanjang(8, 5);
        System.out.println("Luas: " + luas);
        System.out.println("12 genap? " + genap(12));
        System.out.println("Luas dua ruangan: " + (luasPersegiPanjang(4, 3) + luasPersegiPanjang(2, 2)));
    }
}`,
          out: "Luas: 40\n12 genap? true\nLuas dua ruangan: 16"
        },
        {
          t: "table",
          head: ["Bagian", "Contoh", "Arti"],
          rows: [
            ["Tipe kembalian", "<code>int</code>", "Jenis nilai yang dihasilkan. <code>void</code> berarti tidak menghasilkan nilai."],
            ["Nama method", "<code>luasPersegiPanjang</code>", "Biasanya kata kerja, ditulis camelCase"],
            ["Parameter", "<code>(int panjang, int lebar)</code>", "Bahan yang dibutuhkan, lengkap dengan tipenya"],
            ["<code>return</code>", "<code>return panjang * lebar;</code>", "Mengirim hasil ke pemanggil dan mengakhiri method"]
          ]
        },
        {
          t: "note",
          kind: "info",
          title: "Variabel di dalam method bersifat lokal",
          html: "Variabel yang dibuat di dalam sebuah method hanya dikenal di method itu. <code>panjang</code> dan <code>lebar</code> tidak bisa dipakai di <code>main</code>. Karena itu, kirim data lewat parameter dan ambil hasilnya lewat <code>return</code>."
        },
        { t: "h2", text: "Overloading: nama sama, parameter berbeda" },
        {
          t: "code",
          code: `public class Main {
    static int tambah(int a, int b) {
        return a + b;
    }

    static int tambah(int a, int b, int c) {
        return a + b + c;
    }

    static double tambah(double a, double b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(tambah(2, 3));
        System.out.println(tambah(2, 3, 4));
        System.out.println(tambah(1.5, 2.25));
    }
}`,
          out: "5\n9\n3.75"
        },
        {
          t: "p",
          html: "Java memilih versi method yang cocok berdasarkan <strong>jumlah</strong> dan <strong>tipe</strong> argumennya. Sebenarnya kamu sudah sering memakai overloading: <code>println</code> bisa menerima teks, angka, maupun boolean."
        },
        { t: "h2", text: "Method bawaan: class Math" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        System.out.println(Math.max(12, 30));
        System.out.println(Math.min(12, 30));
        System.out.println(Math.abs(-8));
        System.out.println(Math.pow(2, 10));
        System.out.println(Math.sqrt(81));
        System.out.println(Math.round(4.6));
    }
}`,
          out: "30\n12\n8\n1024.0\n9.0\n5"
        },
        {
          t: "fill",
          prompt: "Lengkapi kata kunci agar method mengirim hasil perkalian ke pemanggil.",
          before: "static int kaliDua(int x) {\n    ",
          answer: "return",
          after: " x * 2;\n}",
          placeholder: "kata kunci",
          explain: "return mengirim nilai kembali ke tempat method dipanggil. Tipe nilainya harus sesuai dengan tipe kembalian, di sini int."
        },
        {
          t: "tip",
          title: "Satu method, satu tugas",
          html: "Method yang baik melakukan <em>satu hal</em> saja dan namanya menjelaskan hal itu, misalnya <code>hitungDiskon</code> atau <code>cetakStruk</code>. Kalau method-mu mulai lebih panjang dari satu layar, itu tanda bagus untuk memecahnya lagi."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa arti void pada static void cetak()?",
              options: [
                "Method tidak punya parameter",
                "Method tidak mengembalikan nilai",
                "Method tidak boleh dipanggil",
                "Method kosong tanpa isi"
              ],
              answer: 1,
              explain: "void berarti method tidak menghasilkan nilai untuk dikembalikan. Method seperti ini biasanya melakukan aksi, misalnya mencetak."
            },
            {
              q: "Method static int kuadrat(int n) { return n * n; } dipanggil dengan kuadrat(4) + 1. Hasilnya?",
              options: ["17", "16", "25", "Error"],
              answer: 0,
              explain: "kuadrat(4) menghasilkan 16, lalu ditambah 1 menjadi 17."
            },
            {
              q: "Apa yang dimaksud overloading?",
              options: [
                "Method yang terlalu panjang",
                "Beberapa method dengan nama sama tetapi parameternya berbeda",
                "Method yang memanggil dirinya sendiri",
                "Method yang mengembalikan lebih dari satu nilai"
              ],
              answer: 1,
              explain: "Overloading membolehkan nama method yang sama asalkan jumlah atau tipe parameternya berbeda."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "array",
      module: "data",
      order: 8,
      title: "Array",
      subtitle: "Simpan banyak nilai sejenis dalam satu variabel.",
      duration: 13,
      level: "Pemula",
      goals: [
        "Membuat array dan mengakses elemennya lewat indeks",
        "Menelusuri array dengan for dan for-each",
        "Memakai bantuan class Arrays untuk mencetak dan mengurutkan"
      ],
      blocks: [
        {
          t: "lead",
          html: "Kalau ada 30 siswa, membuat 30 variabel <code>nilai1</code>, <code>nilai2</code>, dan seterusnya tentu merepotkan. <strong>Array</strong> menyimpan banyak nilai bertipe sama dalam satu variabel, seperti <strong>loker bernomor</strong> yang berjajar."
        },
        { t: "h2", text: "Membuat array" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int[] nilai = {80, 92, 75, 88};
        String[] hari = new String[3];
        hari[0] = "Senin";
        hari[1] = "Selasa";
        hari[2] = "Rabu";

        System.out.println(nilai[0]);
        System.out.println(nilai[3]);
        System.out.println(hari[1]);
        System.out.println("Jumlah nilai: " + nilai.length);

        nilai[2] = 79; // ubah isi loker nomor 2
        System.out.println(nilai[2]);
    }
}`,
          out: "80\n88\nSelasa\nJumlah nilai: 4\n79"
        },
        {
          t: "list",
          items: [
            "<strong>Indeks dimulai dari 0</strong>, bukan 1. Elemen terakhir ada di indeks <code>length - 1</code>.",
            "<code>{80, 92, 75, 88}</code> membuat array sekaligus mengisinya.",
            "<code>new String[3]</code> membuat array kosong berukuran 3. Ukuran array <strong>tidak bisa diubah</strong> setelah dibuat.",
            "<code>nilai.length</code> memberi tahu jumlah elemen (tanpa tanda kurung)."
          ]
        },
        {
          t: "warning",
          title: "ArrayIndexOutOfBoundsException",
          html: "Mengakses <code>nilai[4]</code> pada array berisi 4 elemen akan membuat program berhenti dengan error <code>ArrayIndexOutOfBoundsException</code>. Ingat: indeks yang sah hanya 0 sampai 3."
        },
        { t: "h2", text: "Menelusuri array" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        String[] buah = {"apel", "jeruk", "mangga"};

        // for biasa: kalau butuh nomor indeks
        for (int i = 0; i < buah.length; i++) {
            System.out.println((i + 1) + ". " + buah[i]);
        }

        // for-each: cukup ambil isinya satu per satu
        for (String b : buah) {
            System.out.println("Saya suka " + b);
        }
    }
}`,
          out: "1. apel\n2. jeruk\n3. mangga\nSaya suka apel\nSaya suka jeruk\nSaya suka mangga"
        },
        {
          t: "p",
          html: "<code>for (String b : buah)</code> dibaca: <em>untuk setiap <code>b</code> di dalam <code>buah</code></em>. Lebih ringkas, tetapi kamu tidak mendapat nomor indeksnya."
        },
        { t: "h2", text: "Pola umum: jumlah, rata-rata, terbesar" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int[] nilai = {80, 92, 75, 88};

        int total = 0;
        int terbesar = nilai[0];
        for (int n : nilai) {
            total += n;
            if (n > terbesar) {
                terbesar = n;
            }
        }

        double rataRata = (double) total / nilai.length;
        System.out.println("Total     : " + total);
        System.out.println("Rata-rata : " + rataRata);
        System.out.println("Tertinggi : " + terbesar);
    }
}`,
          out: "Total     : 335\nRata-rata : 83.75\nTertinggi : 92"
        },
        { t: "h2", text: "Bantuan dari class Arrays" },
        {
          t: "code",
          code: `import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        int[] angka = {42, 7, 19, 3, 25};

        System.out.println(angka);                  // alamat memori, bukan isi
        System.out.println(Arrays.toString(angka)); // isi array

        Arrays.sort(angka);
        System.out.println(Arrays.toString(angka));
    }
}`,
          out: "[I@1b6d3586\n[42, 7, 19, 3, 25]\n[3, 7, 19, 25, 42]",
          note: "Baris pertama output akan berbeda di komputermu, karena isinya adalah kode alamat memori."
        },
        {
          t: "p",
          html: "Mencetak array langsung dengan <code>println</code> hanya menampilkan kode aneh seperti <code>[I@1b6d3586</code>. Gunakan <code>Arrays.toString(...)</code> untuk melihat isinya, dan <code>Arrays.sort(...)</code> untuk mengurutkan dari kecil ke besar."
        },
        { t: "h2", text: "Array dua dimensi" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        int[][] kursi = {
            {1, 0, 1},
            {0, 0, 1}
        };

        for (int baris = 0; baris < kursi.length; baris++) {
            for (int kolom = 0; kolom < kursi[baris].length; kolom++) {
                System.out.print(kursi[baris][kolom] == 1 ? "X " : "_ ");
            }
            System.out.println();
        }
    }
}`,
          out: "X _ X \n_ _ X "
        },
        {
          t: "p",
          html: "Array dua dimensi adalah <em>array berisi array</em>, cocok untuk data berbentuk tabel seperti denah kursi bioskop. Aksesnya memakai dua indeks: <code>kursi[baris][kolom]</code>."
        },
        {
          t: "fill",
          prompt: "Lengkapi agar program mencetak jumlah elemen array (hasilnya 4).",
          before: "int[] data = {5, 10, 15, 20};\nSystem.out.println(data.",
          answer: "length",
          after: ");",
          placeholder: "properti",
          explain: "length adalah properti array yang berisi jumlah elemennya. Untuk array, ditulis tanpa tanda kurung."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Array String[] kota = {\"Solo\", \"Bogor\", \"Malang\"}; Apa isi kota[2]?",
              options: ["Bogor", "Malang", "Solo", "Error"],
              answer: 1,
              explain: "Indeks dimulai dari 0: kota[0] = Solo, kota[1] = Bogor, kota[2] = Malang."
            },
            {
              q: "Apa yang terjadi jika mengakses angka[5] pada array berukuran 5?",
              options: [
                "Mendapat nilai 0",
                "Array otomatis bertambah besar",
                "Program berhenti dengan ArrayIndexOutOfBoundsException",
                "Mendapat elemen terakhir"
              ],
              answer: 2,
              explain: "Indeks yang sah untuk array berukuran 5 adalah 0 sampai 4. Indeks 5 berada di luar batas."
            },
            {
              q: "Cara termudah mencetak isi array int[] a adalah...",
              options: ["System.out.println(a);", "System.out.println(Arrays.toString(a));", "a.print();", "System.out.println(a.length);"],
              answer: 1,
              explain: "Arrays.toString mengubah isi array menjadi teks seperti [1, 2, 3]. Mencetak a langsung hanya menampilkan alamat memori."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "string",
      module: "data",
      order: 9,
      title: "Mengolah String",
      subtitle: "Potong, cari, ganti, dan bandingkan teks dengan method bawaan String.",
      duration: 12,
      level: "Pemula",
      goals: [
        "Memakai method String yang paling sering digunakan",
        "Memahami bahwa String tidak bisa diubah (immutable)",
        "Menyusun teks secara efisien dengan StringBuilder"
      ],
      blocks: [
        {
          t: "lead",
          html: "Nama, alamat, pesan chat, isi formulir: hampir semua program mengolah teks. Class <code>String</code> sudah membawa banyak method siap pakai untuk keperluan itu."
        },
        { t: "h2", text: "Method yang paling sering dipakai" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        String teks = "Belajar Java";

        System.out.println(teks.length());
        System.out.println(teks.toUpperCase());
        System.out.println(teks.toLowerCase());
        System.out.println(teks.charAt(0));
        System.out.println(teks.substring(8));
        System.out.println(teks.substring(0, 7));
        System.out.println(teks.indexOf("Java"));
        System.out.println(teks.contains("Ja"));
        System.out.println(teks.replace("Java", "Pemrograman"));
    }
}`,
          out: "12\nBELAJAR JAVA\nbelajar java\nB\nJava\nBelajar\n8\ntrue\nBelajar Pemrograman"
        },
        {
          t: "table",
          head: ["Method", "Fungsi"],
          rows: [
            ["<code>length()</code>", "Jumlah karakter, termasuk spasi"],
            ["<code>toUpperCase()</code> / <code>toLowerCase()</code>", "Ubah ke huruf besar / kecil semua"],
            ["<code>charAt(i)</code>", "Ambil satu karakter di posisi <code>i</code> (mulai dari 0)"],
            ["<code>substring(a)</code>", "Potong dari posisi <code>a</code> sampai akhir"],
            ["<code>substring(a, b)</code>", "Potong dari posisi <code>a</code> sampai <strong>sebelum</strong> <code>b</code>"],
            ["<code>indexOf(x)</code>", "Posisi pertama <code>x</code>, atau <code>-1</code> jika tidak ada"],
            ["<code>contains(x)</code>", "Apakah teks mengandung <code>x</code>"],
            ["<code>replace(a, b)</code>", "Ganti semua <code>a</code> dengan <code>b</code>"],
            ["<code>trim()</code>", "Buang spasi di awal dan akhir"],
            ["<code>split(pemisah)</code>", "Pecah teks menjadi array"]
          ]
        },
        { t: "h2", text: "String tidak bisa diubah" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        String nama = "budi";
        nama.toUpperCase();
        System.out.println(nama);

        nama = nama.toUpperCase();
        System.out.println(nama);
    }
}`,
          out: "budi\nBUDI"
        },
        {
          t: "note",
          kind: "warning",
          title: "Simpan hasilnya!",
          html: "String bersifat <strong>immutable</strong>: method seperti <code>toUpperCase()</code> tidak mengubah teks aslinya, melainkan menghasilkan String <em>baru</em>. Kalau hasilnya tidak disimpan ke variabel, hasil itu hilang begitu saja."
        },
        { t: "h2", text: "Memecah dan membersihkan teks" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        String data = "  apel,jeruk,mangga  ";
        String bersih = data.trim();
        String[] buah = bersih.split(",");

        System.out.println("[" + bersih + "]");
        System.out.println("Jumlah buah: " + buah.length);
        for (String b : buah) {
            System.out.println("- " + b);
        }
    }
}`,
          out: "[apel,jeruk,mangga]\nJumlah buah: 3\n- apel\n- jeruk\n- mangga"
        },
        { t: "h2", text: "Membandingkan teks" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        String jawaban = "Jakarta";

        System.out.println(jawaban.equals("jakarta"));
        System.out.println(jawaban.equalsIgnoreCase("jakarta"));
        System.out.println(jawaban.startsWith("Jak"));
        System.out.println(jawaban.isEmpty());
    }
}`,
          out: "false\ntrue\ntrue\nfalse"
        },
        { t: "h2", text: "StringBuilder untuk menyusun teks" },
        {
          t: "p",
          html: "Menyambung String dengan <code>+</code> di dalam loop sebenarnya membuat banyak objek String baru. Untuk menyusun teks sedikit demi sedikit, <code>StringBuilder</code> lebih efisien. Ia juga punya method <code>reverse()</code> untuk membalik teks."
        },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 5; i++) {
            sb.append(i);
            if (i < 5) {
                sb.append("-");
            }
        }
        System.out.println(sb.toString());

        String kata = "katak";
        String dibalik = new StringBuilder(kata).reverse().toString();
        System.out.println(dibalik);
        System.out.println("Palindrom? " + kata.equals(dibalik));
    }
}`,
          out: "1-2-3-4-5\nkatak\nPalindrom? true"
        },
        { t: "h2", text: "String.format" },
        {
          t: "code",
          code: `public class Main {
    public static void main(String[] args) {
        String barang = "Buku tulis";
        int jumlah = 3;
        double harga = 4500;

        String struk = String.format("%-12s x%d  Rp%,.0f", barang, jumlah, harga * jumlah);
        System.out.println(struk);
    }
}`,
          out: "Buku tulis   x3  Rp13,500"
        },
        {
          t: "p",
          html: "<code>String.format</code> bekerja seperti <code>printf</code>, tetapi hasilnya disimpan sebagai String. <code>%-12s</code> artinya teks rata kiri selebar 12 karakter, dan <code>%,.0f</code> artinya angka desimal tanpa koma dengan pemisah ribuan. Pemisah ribuan mengikuti pengaturan bahasa komputer: bisa berupa koma atau titik."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa hasil dari \"Indonesia\".substring(0, 4)?",
              options: ["Indo", "Indon", "ndon", "Error"],
              answer: 0,
              explain: "substring(0, 4) mengambil karakter dari indeks 0 sampai sebelum indeks 4: I, n, d, o."
            },
            {
              q: "String s = \"halo\"; s.toUpperCase(); System.out.println(s); Apa outputnya?",
              options: ["HALO", "halo", "Halo", "Error"],
              answer: 1,
              explain: "String tidak bisa diubah. toUpperCase menghasilkan String baru yang tidak disimpan, jadi s tetap \"halo\"."
            },
            {
              q: "Method apa yang dipakai untuk membandingkan teks tanpa memedulikan huruf besar-kecil?",
              options: ["equals", "compare", "equalsIgnoreCase", "=="],
              answer: 2,
              explain: "equalsIgnoreCase menganggap \"JAVA\" dan \"java\" sama."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "arraylist",
      module: "data",
      order: 10,
      title: "ArrayList",
      subtitle: "Daftar yang ukurannya bisa bertambah dan berkurang sesuai kebutuhan.",
      duration: 11,
      level: "Pemula",
      goals: [
        "Membuat ArrayList dan menambah, mengubah, serta menghapus isinya",
        "Memahami kenapa ArrayList butuh Integer, bukan int",
        "Memilih kapan memakai array dan kapan memakai ArrayList"
      ],
      blocks: [
        {
          t: "lead",
          html: "Ukuran array tidak bisa diubah setelah dibuat. Padahal sering kali kita tidak tahu berapa banyak data yang akan masuk, misalnya daftar belanja atau daftar tugas. Untuk kebutuhan seperti itu, Java menyediakan <strong>ArrayList</strong>."
        },
        { t: "h2", text: "Operasi dasar" },
        {
          t: "code",
          code: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> belanja = new ArrayList<>();

        belanja.add("beras");
        belanja.add("telur");
        belanja.add("minyak");
        System.out.println(belanja);
        System.out.println("Jumlah: " + belanja.size());

        System.out.println("Pertama: " + belanja.get(0));
        belanja.set(1, "telur ayam");
        belanja.remove("minyak");
        belanja.add(0, "gula");

        System.out.println(belanja);
        System.out.println("Ada beras? " + belanja.contains("beras"));
    }
}`,
          out: "[beras, telur, minyak]\nJumlah: 3\nPertama: beras\n[gula, beras, telur ayam]\nAda beras? true"
        },
        {
          t: "table",
          head: ["Method", "Fungsi"],
          rows: [
            ["<code>add(x)</code>", "Tambah di akhir daftar"],
            ["<code>add(i, x)</code>", "Sisipkan di posisi <code>i</code>"],
            ["<code>get(i)</code>", "Ambil elemen di posisi <code>i</code>"],
            ["<code>set(i, x)</code>", "Ganti elemen di posisi <code>i</code>"],
            ["<code>remove(i)</code> / <code>remove(x)</code>", "Hapus berdasarkan posisi atau isi"],
            ["<code>size()</code>", "Jumlah elemen"],
            ["<code>contains(x)</code>", "Apakah <code>x</code> ada di daftar"],
            ["<code>isEmpty()</code> / <code>clear()</code>", "Cek kosong / kosongkan daftar"]
          ]
        },
        {
          t: "p",
          html: "Tulisan <code>&lt;String&gt;</code> menentukan tipe isi daftar. Daftar di atas hanya boleh berisi String. Tanda <code>&lt;&gt;</code> kosong di sebelah kanan berarti “tipenya sama dengan yang di kiri”."
        },
        { t: "h2", text: "Angka di ArrayList: Integer, bukan int" },
        {
          t: "code",
          code: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<Integer> nilai = new ArrayList<>();
        nilai.add(85);
        nilai.add(70);
        nilai.add(95);

        int total = 0;
        for (int n : nilai) {
            total += n;
        }
        System.out.println("Nilai: " + nilai);
        System.out.println("Rata-rata: " + (double) total / nilai.size());
    }
}`,
          out: "Nilai: [85, 70, 95]\nRata-rata: 83.33333333333333"
        },
        {
          t: "note",
          kind: "info",
          title: "Tipe pembungkus (wrapper)",
          html: "ArrayList hanya bisa menyimpan objek, bukan tipe primitif. Karena itu kita menulis <code>Integer</code> untuk <code>int</code>, <code>Double</code> untuk <code>double</code>, <code>Boolean</code> untuk <code>boolean</code>, dan <code>Character</code> untuk <code>char</code>. Java otomatis mengubah bolak-balik antara keduanya, jadi <code>nilai.add(85)</code> tetap bisa ditulis seperti biasa."
        },
        {
          t: "warning",
          title: "remove pada ArrayList<Integer>",
          html: "Pada daftar angka, <code>nilai.remove(1)</code> menghapus elemen di <strong>posisi</strong> 1, bukan angka 1. Untuk menghapus berdasarkan isinya, tulis <code>nilai.remove(Integer.valueOf(1))</code>."
        },
        { t: "h2", text: "Array atau ArrayList?" },
        {
          t: "table",
          head: ["", "Array", "ArrayList"],
          rows: [
            ["Ukuran", "Tetap sejak dibuat", "Bisa bertambah dan berkurang"],
            ["Isi", "Boleh tipe primitif (<code>int[]</code>)", "Harus objek (<code>ArrayList&lt;Integer&gt;</code>)"],
            ["Jumlah elemen", "<code>arr.length</code>", "<code>list.size()</code>"],
            ["Akses", "<code>arr[i]</code>", "<code>list.get(i)</code>"],
            ["Cocok untuk", "Data yang jumlahnya pasti, misalnya 7 hari", "Data yang jumlahnya berubah, misalnya keranjang belanja"]
          ]
        },
        {
          t: "order",
          prompt: "Susun kode untuk membuat daftar nama, menambah dua nama, lalu mencetak jumlahnya.",
          correct: [
            "ArrayList<String> nama = new ArrayList<>();",
            "nama.add(\"Ani\");",
            "nama.add(\"Bayu\");",
            "System.out.println(nama.size());"
          ],
          explain: "ArrayList dibuat dulu, lalu diisi dengan add. size() mengembalikan jumlah elemen, yaitu 2."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Deklarasi mana yang benar untuk daftar bilangan bulat?",
              options: ["ArrayList<int> a = new ArrayList<>();", "ArrayList<Integer> a = new ArrayList<>();", "ArrayList a = new int[]();", "int<ArrayList> a;"],
              answer: 1,
              explain: "ArrayList membutuhkan tipe objek. Untuk bilangan bulat, gunakan wrapper Integer."
            },
            {
              q: "Method apa untuk mengetahui jumlah elemen ArrayList?",
              options: ["length", "length()", "size()", "count()"],
              answer: 2,
              explain: "ArrayList memakai size(). length (tanpa kurung) dipakai untuk array, length() untuk String."
            },
            {
              q: "Daftar berisi [a, b, c]. Setelah add(1, \"x\"), isinya menjadi...",
              options: ["[x, a, b, c]", "[a, x, b, c]", "[a, b, c, x]", "[a, x, c]"],
              answer: 1,
              explain: "add(1, \"x\") menyisipkan x di posisi 1 dan menggeser elemen lain ke kanan."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "class-object",
      module: "oop",
      order: 11,
      title: "Class & Object",
      subtitle: "Buat tipe datamu sendiri yang punya data dan perilaku.",
      duration: 14,
      level: "Pemula",
      goals: [
        "Memahami class sebagai cetakan dan object sebagai hasilnya",
        "Membuat field, constructor, dan method",
        "Memakai kata kunci this"
      ],
      blocks: [
        {
          t: "lead",
          html: "Sejauh ini kita memakai tipe bawaan seperti <code>int</code> dan <code>String</code>. Dengan <strong>class</strong>, kita bisa membuat tipe sendiri. Bayangkan class sebagai <strong>cetakan kue</strong>, sedangkan <strong>object</strong> adalah kue-kue yang dicetak darinya. Cetakannya satu, kuenya bisa banyak, dan tiap kue boleh punya topping berbeda."
        },
        { t: "h2", text: "Class pertama" },
        {
          t: "code",
          code: `class Kucing {
    String nama;
    int umur;

    void bersuara() {
        System.out.println(nama + " berkata: meong!");
    }
}

public class Main {
    public static void main(String[] args) {
        Kucing k1 = new Kucing();
        k1.nama = "Oyen";
        k1.umur = 2;

        Kucing k2 = new Kucing();
        k2.nama = "Belang";
        k2.umur = 4;

        k1.bersuara();
        k2.bersuara();
        System.out.println(k2.nama + " berumur " + k2.umur + " tahun");
    }
}`,
          out: "Oyen berkata: meong!\nBelang berkata: meong!\nBelang berumur 4 tahun"
        },
        {
          t: "table",
          head: ["Istilah", "Di contoh", "Arti"],
          rows: [
            ["Class", "<code>class Kucing</code>", "Cetakan yang menjelaskan data dan perilaku"],
            ["Field", "<code>nama</code>, <code>umur</code>", "Data yang dimiliki setiap object"],
            ["Method", "<code>bersuara()</code>", "Perilaku atau aksi yang bisa dilakukan object"],
            ["Object", "<code>k1</code>, <code>k2</code>", "Hasil cetakan, dibuat dengan <code>new</code>"]
          ]
        },
        {
          t: "note",
          kind: "info",
          title: "Beberapa class dalam satu file",
          html: "Satu file boleh berisi beberapa class, tetapi hanya <strong>satu</strong> yang boleh <code>public</code>, dan namanya harus sama dengan nama file. Di proyek sungguhan, biasanya setiap class punya file sendiri, misalnya <code>Kucing.java</code>."
        },
        { t: "h2", text: "Constructor: mengisi data saat object dibuat" },
        {
          t: "p",
          html: "Mengisi field satu per satu seperti di atas cukup merepotkan, dan mudah lupa. <strong>Constructor</strong> adalah method khusus yang dijalankan otomatis saat <code>new</code> dipanggil. Namanya harus sama dengan nama class dan tidak punya tipe kembalian."
        },
        {
          t: "code",
          code: `class Siswa {
    String nama;
    int nilai;

    Siswa(String nama, int nilai) {
        this.nama = nama;
        this.nilai = nilai;
    }

    boolean lulus() {
        return nilai >= 75;
    }

    void cetakInfo() {
        String status = lulus() ? "lulus" : "belum lulus";
        System.out.println(nama + " (" + nilai + ") " + status);
    }
}

public class Main {
    public static void main(String[] args) {
        Siswa a = new Siswa("Rina", 88);
        Siswa b = new Siswa("Doni", 70);

        a.cetakInfo();
        b.cetakInfo();
    }
}`,
          out: "Rina (88) lulus\nDoni (70) belum lulus"
        },
        {
          t: "p",
          html: "Di dalam constructor, <code>nama</code> merujuk ke parameter, sedangkan <code>this.nama</code> merujuk ke field milik object. Jadi <code>this.nama = nama;</code> berarti: <em>isi field nama milik object ini dengan nilai parameter nama</em>."
        },
        { t: "h2", text: "Object di dalam ArrayList" },
        {
          t: "code",
          code: `import java.util.ArrayList;

class Produk {
    String nama;
    int harga;

    Produk(String nama, int harga) {
        this.nama = nama;
        this.harga = harga;
    }
}

public class Main {
    public static void main(String[] args) {
        ArrayList<Produk> keranjang = new ArrayList<>();
        keranjang.add(new Produk("Pensil", 3000));
        keranjang.add(new Produk("Buku", 12000));
        keranjang.add(new Produk("Penghapus", 2000));

        int total = 0;
        for (Produk p : keranjang) {
            System.out.println(p.nama + " - Rp" + p.harga);
            total += p.harga;
        }
        System.out.println("Total: Rp" + total);
    }
}`,
          out: "Pensil - Rp3000\nBuku - Rp12000\nPenghapus - Rp2000\nTotal: Rp17000"
        },
        { t: "h2", text: "toString: cara object mencetak dirinya" },
        {
          t: "code",
          code: `class Titik {
    int x;
    int y;

    Titik(int x, int y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "(" + x + ", " + y + ")";
    }
}

public class Main {
    public static void main(String[] args) {
        Titik t = new Titik(3, 5);
        System.out.println("Posisi: " + t);
    }
}`,
          out: "Posisi: (3, 5)"
        },
        {
          t: "p",
          html: "Tanpa <code>toString</code>, mencetak object hanya menampilkan sesuatu seperti <code>Titik@5ca881b5</code>. Dengan menulis method <code>toString</code>, kita menentukan sendiri tampilannya. Tanda <code>@Override</code> memberi tahu compiler bahwa kita sengaja mengganti method bawaan."
        },
        {
          t: "fill",
          prompt: "Lengkapi kata kunci untuk membuat object baru dari class Kucing.",
          before: "Kucing k = ",
          answer: "new",
          after: " Kucing();",
          placeholder: "kata kunci",
          explain: "new membuat object baru di memori dan menjalankan constructor-nya."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Mana pernyataan yang benar tentang class dan object?",
              options: [
                "Class adalah hasil dari object",
                "Class adalah cetakan, object adalah hasil cetakannya",
                "Satu class hanya bisa membuat satu object",
                "Object tidak punya data"
              ],
              answer: 1,
              explain: "Dari satu class kita bisa membuat banyak object, masing-masing dengan datanya sendiri."
            },
            {
              q: "Apa ciri constructor?",
              options: [
                "Namanya bebas dan tipenya void",
                "Namanya sama dengan nama class dan tidak punya tipe kembalian",
                "Harus bernama main",
                "Dipanggil dengan kata kunci return"
              ],
              answer: 1,
              explain: "Constructor bernama sama persis dengan class, tidak menulis tipe kembalian, dan dijalankan otomatis saat new."
            },
            {
              q: "Pada this.harga = harga;, this.harga merujuk ke...",
              options: ["Parameter harga", "Field harga milik object", "Method harga", "Variabel global"],
              answer: 1,
              explain: "this menunjuk ke object yang sedang dibuat atau dipakai, sehingga this.harga adalah field-nya."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "enkapsulasi",
      module: "oop",
      order: 12,
      title: "Enkapsulasi & static",
      subtitle: "Lindungi data object dengan private, getter, dan setter.",
      duration: 12,
      level: "Pemula",
      goals: [
        "Memahami tujuan enkapsulasi",
        "Membuat field private dengan getter dan setter yang memvalidasi data",
        "Membedakan anggota static dan anggota milik object"
      ],
      blocks: [
        {
          t: "lead",
          html: "Bayangkan saldo rekening bank bisa diubah siapa saja dengan menulis <code>rekening.saldo = -5000000</code>. Berbahaya, kan? <strong>Enkapsulasi</strong> berarti menyembunyikan data di dalam object dan hanya membukanya lewat method yang bisa memeriksa setiap perubahan."
        },
        { t: "h2", text: "Masalahnya: field yang terbuka" },
        {
          t: "code",
          code: `class Rekening {
    String pemilik;
    int saldo;
}

public class Main {
    public static void main(String[] args) {
        Rekening r = new Rekening();
        r.pemilik = "Sari";
        r.saldo = -999999; // tidak masuk akal, tapi dibiarkan saja
        System.out.println(r.pemilik + ": " + r.saldo);
    }
}`,
          out: "Sari: -999999"
        },
        { t: "h2", text: "Solusinya: private + method" },
        {
          t: "code",
          code: `class Rekening {
    private String pemilik;
    private int saldo;

    Rekening(String pemilik) {
        this.pemilik = pemilik;
        this.saldo = 0;
    }

    public String getPemilik() {
        return pemilik;
    }

    public int getSaldo() {
        return saldo;
    }

    public void setor(int jumlah) {
        if (jumlah <= 0) {
            System.out.println("Setoran harus lebih dari 0");
            return;
        }
        saldo += jumlah;
    }

    public void tarik(int jumlah) {
        if (jumlah > saldo) {
            System.out.println("Saldo tidak cukup");
            return;
        }
        saldo -= jumlah;
    }
}

public class Main {
    public static void main(String[] args) {
        Rekening r = new Rekening("Sari");
        r.setor(500000);
        r.tarik(200000);
        r.tarik(1000000);
        r.setor(-50);
        System.out.println(r.getPemilik() + ": " + r.getSaldo());
        // r.saldo = 999; -> error: saldo has private access in Rekening
    }
}`,
          out: "Saldo tidak cukup\nSetoran harus lebih dari 0\nSari: 300000"
        },
        {
          t: "list",
          items: [
            "<code>private</code> membuat field hanya bisa diakses dari dalam class itu sendiri.",
            "<strong>Getter</strong> (<code>getSaldo</code>) memberi akses <em>baca</em>.",
            "Perubahan hanya lewat method seperti <code>setor</code> dan <code>tarik</code> yang memeriksa datanya dulu. Kalau dibutuhkan, method pengubah biasa disebut <strong>setter</strong>, misalnya <code>setNama</code>."
          ]
        },
        {
          t: "table",
          head: ["Pengubah akses", "Bisa diakses dari"],
          rows: [
            ["<code>private</code>", "Hanya class itu sendiri"],
            ["(tanpa kata kunci)", "Class lain di paket (folder) yang sama"],
            ["<code>protected</code>", "Paket yang sama + class turunan"],
            ["<code>public</code>", "Di mana saja"]
          ]
        },
        { t: "h2", text: "Getter dan setter dengan validasi" },
        {
          t: "code",
          code: `class Siswa {
    private String nama;
    private int nilai;

    public String getNama() {
        return nama;
    }

    public void setNama(String nama) {
        this.nama = nama;
    }

    public int getNilai() {
        return nilai;
    }

    public void setNilai(int nilai) {
        if (nilai < 0 || nilai > 100) {
            System.out.println("Nilai " + nilai + " tidak valid, diabaikan");
            return;
        }
        this.nilai = nilai;
    }
}

public class Main {
    public static void main(String[] args) {
        Siswa s = new Siswa();
        s.setNama("Bayu");
        s.setNilai(87);
        s.setNilai(150);
        System.out.println(s.getNama() + " mendapat nilai " + s.getNilai());
    }
}`,
          out: "Nilai 150 tidak valid, diabaikan\nBayu mendapat nilai 87"
        },
        { t: "h2", text: "static: milik class, bukan milik object" },
        {
          t: "p",
          html: "Field biasa dimiliki <em>setiap</em> object, sehingga tiap siswa punya nama sendiri. Field <code>static</code> dimiliki <em>class</em> dan dipakai bersama oleh semua object. Contohnya penghitung jumlah object yang sudah dibuat."
        },
        {
          t: "code",
          code: `class Tiket {
    static int jumlahTerjual = 0;
    int nomor;

    Tiket() {
        jumlahTerjual++;
        nomor = jumlahTerjual;
    }
}

public class Main {
    public static void main(String[] args) {
        Tiket a = new Tiket();
        Tiket b = new Tiket();
        Tiket c = new Tiket();

        System.out.println("Nomor tiket c: " + c.nomor);
        System.out.println("Total terjual: " + Tiket.jumlahTerjual);
    }
}`,
          out: "Nomor tiket c: 3\nTotal terjual: 3"
        },
        {
          t: "note",
          kind: "tip",
          title: "Sekarang main jadi masuk akal",
          html: "Method <code>main</code> ditulis <code>static</code> karena Java harus bisa memanggilnya <em>sebelum</em> ada object apa pun. Hal yang sama berlaku untuk <code>Math.max</code> dan <code>Arrays.sort</code>: keduanya static, jadi bisa dipanggil lewat nama class tanpa perlu <code>new</code>."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa tujuan utama membuat field menjadi private?",
              options: [
                "Agar program lebih cepat",
                "Agar data hanya bisa diubah lewat method yang bisa memeriksanya",
                "Agar field tidak memakan memori",
                "Agar field bisa diakses dari mana saja"
              ],
              answer: 1,
              explain: "Dengan private, perubahan data harus lewat method. Di method itulah kita bisa menolak nilai yang tidak masuk akal."
            },
            {
              q: "Field static int total = 0; dinaikkan di constructor. Setelah 5 object dibuat, total bernilai...",
              options: ["0", "1", "5", "Setiap object punya nilai 1"],
              answer: 2,
              explain: "Field static dipakai bersama oleh semua object, jadi setiap constructor menaikkan variabel yang sama sebanyak 5 kali."
            },
            {
              q: "Nama getter yang lazim untuk field private int umur adalah...",
              options: ["umur()", "getUmur()", "ambilUmur", "setUmur()"],
              answer: 1,
              explain: "Kebiasaan Java: getter diawali get, setter diawali set, lalu diikuti nama field dengan huruf awal kapital."
            }
          ]
        }
      ]
    },

    /* ================================================================== */
    {
      id: "proyek",
      module: "oop",
      order: 13,
      title: "Proyek Mini: Buku Nilai Kelas",
      subtitle: "Gabungkan semua yang sudah dipelajari menjadi satu aplikasi konsol utuh.",
      duration: 18,
      level: "Pemula",
      goals: [
        "Merancang program dari beberapa class dan method",
        "Membuat menu interaktif dengan perulangan dan switch",
        "Mengolah daftar object di ArrayList"
      ],
      blocks: [
        {
          t: "lead",
          html: "Saatnya merangkai semuanya. Kita membuat <strong>Buku Nilai Kelas</strong>, aplikasi konsol untuk mencatat siswa dan nilainya, menampilkan daftar, lalu menghitung rata-rata dan nilai tertinggi."
        },
        { t: "h2", text: "Rancangan program" },
        {
          t: "list",
          style: "numbered",
          items: [
            "Class <code>Siswa</code> menyimpan nama dan nilai (private), lengkap dengan getter dan method <code>predikat()</code>.",
            "Daftar siswa disimpan di <code>ArrayList&lt;Siswa&gt;</code>.",
            "Menu diulang dengan <code>do-while</code>, dan pilihannya diproses dengan <code>switch</code>.",
            "Setiap fitur dipisah ke method sendiri: <code>tambah</code>, <code>tampilkan</code>, dan <code>statistik</code>."
          ]
        },
        { t: "h2", text: "Kode lengkap" },
        {
          t: "code",
          code: `import java.util.ArrayList;
import java.util.Scanner;

class Siswa {
    private String nama;
    private int nilai;

    Siswa(String nama, int nilai) {
        this.nama = nama;
        this.nilai = nilai;
    }

    public String getNama() {
        return nama;
    }

    public int getNilai() {
        return nilai;
    }

    public String predikat() {
        if (nilai >= 90) return "A";
        if (nilai >= 80) return "B";
        if (nilai >= 70) return "C";
        return "D";
    }
}

public class Main {
    static ArrayList<Siswa> kelas = new ArrayList<>();
    static Scanner input = new Scanner(System.in);

    public static void main(String[] args) {
        kelas.add(new Siswa("Rina", 92));
        kelas.add(new Siswa("Doni", 74));

        int pilihan;
        do {
            System.out.println();
            System.out.println("== Buku Nilai ==");
            System.out.println("1) Tambah siswa  2) Tampilkan  3) Statistik  0) Keluar");
            System.out.print("Pilih: ");
            pilihan = input.nextInt();
            input.nextLine(); // buang sisa Enter

            switch (pilihan) {
                case 1 -> tambah();
                case 2 -> tampilkan();
                case 3 -> statistik();
                case 0 -> System.out.println("Sampai jumpa!");
                default -> System.out.println("Pilihan tidak dikenal.");
            }
        } while (pilihan != 0);
    }

    static void tambah() {
        System.out.print("Nama : ");
        String nama = input.nextLine();
        System.out.print("Nilai: ");
        int nilai = input.nextInt();
        if (nilai < 0 || nilai > 100) {
            System.out.println("Nilai harus 0-100.");
            return;
        }
        kelas.add(new Siswa(nama, nilai));
        System.out.println(nama + " ditambahkan.");
    }

    static void tampilkan() {
        if (kelas.isEmpty()) {
            System.out.println("Belum ada siswa.");
            return;
        }
        for (int i = 0; i < kelas.size(); i++) {
            Siswa s = kelas.get(i);
            System.out.printf("%d. %-8s %3d (%s)%n", i + 1, s.getNama(), s.getNilai(), s.predikat());
        }
    }

    static void statistik() {
        if (kelas.isEmpty()) {
            System.out.println("Belum ada siswa.");
            return;
        }
        int total = 0;
        Siswa terbaik = kelas.get(0);
        for (Siswa s : kelas) {
            total += s.getNilai();
            if (s.getNilai() > terbaik.getNilai()) {
                terbaik = s;
            }
        }
        System.out.printf("Rata-rata : %.2f%n", (double) total / kelas.size());
        System.out.println("Tertinggi : " + terbaik.getNama() + " (" + terbaik.getNilai() + ")");
    }
}`,
          stdin: "1\nSari\n85\n2\n3\n0",
          out: "\n== Buku Nilai ==\n1) Tambah siswa  2) Tampilkan  3) Statistik  0) Keluar\nPilih: Nama : Nilai: Sari ditambahkan.\n\n== Buku Nilai ==\n1) Tambah siswa  2) Tampilkan  3) Statistik  0) Keluar\nPilih: 1. Rina      92 (A)\n2. Doni      74 (C)\n3. Sari      85 (B)\n\n== Buku Nilai ==\n1) Tambah siswa  2) Tampilkan  3) Statistik  0) Keluar\nPilih: Rata-rata : 83.67\nTertinggi : Rina (92)\n\n== Buku Nilai ==\n1) Tambah siswa  2) Tampilkan  3) Statistik  0) Keluar\nPilih: Sampai jumpa!"
        },
        { t: "h2", text: "Membedah kodenya" },
        {
          t: "table",
          head: ["Konsep", "Dipakai di"],
          rows: [
            ["Class, constructor, enkapsulasi", "<code>Siswa</code> dengan field private dan getter"],
            ["Percabangan", "<code>predikat()</code> dan <code>switch (pilihan)</code>"],
            ["Perulangan", "<code>do-while</code> untuk menu, <code>for</code> untuk menampilkan daftar"],
            ["Method static", "<code>tambah</code>, <code>tampilkan</code>, <code>statistik</code>"],
            ["ArrayList", "<code>ArrayList&lt;Siswa&gt; kelas</code>"],
            ["Input", "<code>Scanner</code>, termasuk trik membuang sisa Enter"],
            ["Format output", "<code>printf</code> dengan <code>%-8s</code>, <code>%3d</code>, dan <code>%.2f</code>"]
          ]
        },
        {
          t: "note",
          kind: "tip",
          title: "Jalankan dengan input berbeda",
          html: "Klik <strong>Coba</strong>, lalu ubah isi kotak <strong>Input program</strong>. Setiap baris adalah satu ketikan. Contoh di atas berarti: pilih 1, ketik nama Sari, nilai 85, lalu pilih 2, 3, dan 0. Coba juga masukkan nilai 120 dan lihat apa yang terjadi."
        },
        { t: "h2", text: "Tantangan pengembangan" },
        {
          t: "list",
          style: "numbered",
          items: [
            "Tambahkan menu <strong>4) Hapus siswa</strong> berdasarkan nomor urut.",
            "Tambahkan menu <strong>5) Cari siswa</strong> berdasarkan nama (gunakan <code>equalsIgnoreCase</code>).",
            "Tampilkan berapa siswa yang lulus (nilai minimal 75) dan berapa yang belum.",
            "Ubah <code>Siswa</code> agar menyimpan tiga nilai (tugas, UTS, UAS) lalu hitung nilai akhirnya.",
            "Kalau pengguna mengetik huruf saat diminta angka, program akan error. Cari tahu tentang <code>try-catch</code> dan <code>InputMismatchException</code> untuk menanganinya."
          ]
        },
        {
          t: "tip",
          title: "Langkah selanjutnya setelah kelas dasar",
          html: "Setelah lancar dengan materi ini, topik berikutnya yang layak dipelajari adalah <strong>inheritance</strong> (pewarisan class), <strong>interface</strong>, <strong>exception</strong> (try-catch), <strong>HashMap</strong>, dan membaca serta menulis <strong>file</strong>. Semuanya dibangun di atas fondasi yang sudah kamu kuasai sekarang."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Kenapa ada input.nextLine(); tepat setelah pilihan = input.nextInt();?",
              options: [
                "Untuk membaca nama siswa",
                "Untuk membuang sisa Enter agar nextLine() berikutnya tidak membaca baris kosong",
                "Agar program berhenti",
                "Tidak ada gunanya"
              ],
              answer: 1,
              explain: "nextInt hanya membaca angkanya. Enter yang tertinggal harus dibuang dulu, kalau tidak, nama siswa akan terbaca sebagai teks kosong."
            },
            {
              q: "Kenapa menu memakai do-while, bukan while?",
              options: [
                "do-while lebih cepat",
                "Menu harus tampil minimal sekali sebelum pilihan diperiksa",
                "while tidak bisa memakai switch",
                "Agar tidak perlu Scanner"
              ],
              answer: 1,
              explain: "Pengguna harus melihat menu dulu sebelum bisa memilih. do-while menjamin isinya dijalankan minimal sekali."
            },
            {
              q: "Field kelas dan input di class Main ditulis static karena...",
              options: [
                "Agar bisa dipakai oleh method static seperti main dan tambah tanpa membuat object Main",
                "Agar nilainya tidak bisa diubah",
                "Karena ArrayList wajib static",
                "Agar program lebih aman"
              ],
              answer: 0,
              explain: "Method static hanya bisa langsung memakai anggota static lainnya. Karena main, tambah, dan lainnya static, field yang mereka pakai bersama juga dibuat static."
            }
          ]
        }
      ]
    }
  ],

  /* ==================================================================== */
  challenges: [
    {
      id: "sapaan",
      title: "Sapaan Pertama",
      level: "Pemanasan",
      topic: "Dasar",
      minutes: 3,
      prompt: "Cetak tepat satu baris: Halo, Java!",
      detail: "Gunakan System.out.println di dalam method main.",
      expect: "Halo, Java!",
      starter: `public class Main {
    public static void main(String[] args) {
        // tulis kode di sini
    }
}`,
      hint: "Tulis System.out.println(\"Halo, Java!\"); di dalam method main. Jangan lupa titik koma.",
      solution: `public class Main {
    public static void main(String[] args) {
        System.out.println("Halo, Java!");
    }
}`
    },
    {
      id: "biodata",
      title: "Kartu Biodata",
      level: "Mudah",
      topic: "Variabel",
      minutes: 5,
      prompt: "Simpan nama \"Sari\", umur 17, dan tinggi 158.5 di variabel, lalu cetak: Sari, 17 tahun, 158.5 cm",
      detail: "Gunakan tipe String, int, dan double, lalu sambung dengan +.",
      expect: "Sari, 17 tahun, 158.5 cm",
      starter: `public class Main {
    public static void main(String[] args) {
        // buat variabel nama, umur, dan tinggi

        // cetak hasilnya
    }
}`,
      hint: "String nama = \"Sari\"; int umur = 17; double tinggi = 158.5; lalu println(nama + \", \" + umur + \" tahun, \" + tinggi + \" cm\").",
      solution: `public class Main {
    public static void main(String[] args) {
        String nama = "Sari";
        int umur = 17;
        double tinggi = 158.5;

        System.out.println(nama + ", " + umur + " tahun, " + tinggi + " cm");
    }
}`
    },
    {
      id: "lingkaran",
      title: "Luas Lingkaran",
      level: "Mudah",
      topic: "Operator",
      minutes: 5,
      prompt: "Hitung luas lingkaran berjari-jari 7 memakai Math.PI, lalu cetak dengan 2 angka desimal: Luas: 153.94",
      detail: "Rumus luas = π × r × r. Gunakan printf dengan format %.2f.",
      expect: "Luas: 153.94",
      starter: `public class Main {
    public static void main(String[] args) {
        double r = 7;
        // hitung luas dan cetak
    }
}`,
      hint: "double luas = Math.PI * r * r; lalu System.out.printf(\"Luas: %.2f%n\", luas);",
      solution: `public class Main {
    public static void main(String[] args) {
        double r = 7;
        double luas = Math.PI * r * r;
        System.out.printf("Luas: %.2f%n", luas);
    }
}`
    },
    {
      id: "fizzbuzz",
      title: "FizzBuzz",
      level: "Menengah",
      topic: "Perulangan",
      minutes: 8,
      prompt: "Untuk angka 1 sampai 15: cetak Fizz jika habis dibagi 3, Buzz jika habis dibagi 5, FizzBuzz jika habis dibagi keduanya, selain itu cetak angkanya. Satu output per baris.",
      detail: "Gabungkan for, if-else, dan operator %.",
      expect: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
      starter: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            // lengkapi di sini
        }
    }
}`,
      hint: "Periksa i % 3 == 0 && i % 5 == 0 lebih dulu, baru i % 3 == 0, lalu i % 5 == 0, dan terakhir else.",
      solution: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 15; i++) {
            if (i % 3 == 0 && i % 5 == 0) {
                System.out.println("FizzBuzz");
            } else if (i % 3 == 0) {
                System.out.println("Fizz");
            } else if (i % 5 == 0) {
                System.out.println("Buzz");
            } else {
                System.out.println(i);
            }
        }
    }
}`
    },
    {
      id: "faktorial",
      title: "Method Faktorial",
      level: "Menengah",
      topic: "Method",
      minutes: 7,
      prompt: "Buat method static long faktorial(int n), lalu cetak hasil faktorial(5) dengan format: 5! = 120",
      detail: "Faktorial 5 = 5 × 4 × 3 × 2 × 1. Bisa memakai loop.",
      expect: "5! = 120",
      starter: `public class Main {
    static long faktorial(int n) {
        // lengkapi di sini
        return 0;
    }

    public static void main(String[] args) {
        System.out.println("5! = " + faktorial(5));
    }
}`,
      hint: "Mulai dengan long hasil = 1; lalu for (int i = 2; i <= n; i++) hasil *= i; dan return hasil.",
      solution: `public class Main {
    static long faktorial(int n) {
        long hasil = 1;
        for (int i = 2; i <= n; i++) {
            hasil *= i;
        }
        return hasil;
    }

    public static void main(String[] args) {
        System.out.println("5! = " + faktorial(5));
    }
}`
    },
    {
      id: "rata-rata",
      title: "Rata-rata Nilai",
      level: "Menengah",
      topic: "Array",
      minutes: 7,
      prompt: "Hitung rata-rata dari array {80, 90, 75, 100} dan cetak: Rata-rata: 86.25",
      detail: "Jumlahkan dengan loop, lalu bagi dengan panjang array. Hati-hati dengan pembagian int.",
      expect: "Rata-rata: 86.25",
      starter: `public class Main {
    public static void main(String[] args) {
        int[] nilai = {80, 90, 75, 100};
        // hitung rata-rata
    }
}`,
      hint: "Jumlahkan dengan for-each, lalu (double) total / nilai.length agar hasilnya desimal.",
      solution: `public class Main {
    public static void main(String[] args) {
        int[] nilai = {80, 90, 75, 100};
        int total = 0;
        for (int n : nilai) {
            total += n;
        }
        double rataRata = (double) total / nilai.length;
        System.out.println("Rata-rata: " + rataRata);
    }
}`
    },
    {
      id: "balik-kata",
      title: "Balik Kata",
      level: "Menengah",
      topic: "String",
      minutes: 6,
      prompt: "Balik teks \"java\" lalu cetak hasilnya: avaj",
      detail: "Bisa memakai StringBuilder atau loop dari karakter terakhir.",
      expect: "avaj",
      starter: `public class Main {
    public static void main(String[] args) {
        String kata = "java";
        // balik kata dan cetak
    }
}`,
      hint: "new StringBuilder(kata).reverse().toString(), atau loop i dari kata.length() - 1 sampai 0 sambil mengambil charAt(i).",
      solution: `public class Main {
    public static void main(String[] args) {
        String kata = "java";
        String dibalik = new StringBuilder(kata).reverse().toString();
        System.out.println(dibalik);
    }
}`
    },
    {
      id: "persegi-panjang",
      title: "Class Persegi Panjang",
      level: "Tantangan",
      topic: "Class",
      minutes: 10,
      prompt: "Lengkapi class PersegiPanjang dengan constructor dan method luas() serta keliling(), sehingga program mencetak: Luas: 24 dan Keliling: 20 (dua baris).",
      detail: "Simpan panjang dan lebar sebagai field, isi lewat constructor.",
      expect: "Luas: 24\nKeliling: 20",
      starter: `class PersegiPanjang {
    int panjang;
    int lebar;

    // buat constructor PersegiPanjang(int panjang, int lebar)

    // buat method int luas()

    // buat method int keliling()
}

public class Main {
    public static void main(String[] args) {
        PersegiPanjang p = new PersegiPanjang(6, 4);
        System.out.println("Luas: " + p.luas());
        System.out.println("Keliling: " + p.keliling());
    }
}`,
      hint: "Di constructor: this.panjang = panjang; this.lebar = lebar;. luas mengembalikan panjang * lebar, keliling mengembalikan 2 * (panjang + lebar).",
      solution: `class PersegiPanjang {
    int panjang;
    int lebar;

    PersegiPanjang(int panjang, int lebar) {
        this.panjang = panjang;
        this.lebar = lebar;
    }

    int luas() {
        return panjang * lebar;
    }

    int keliling() {
        return 2 * (panjang + lebar);
    }
}

public class Main {
    public static void main(String[] args) {
        PersegiPanjang p = new PersegiPanjang(6, 4);
        System.out.println("Luas: " + p.luas());
        System.out.println("Keliling: " + p.keliling());
    }
}`
    }
  ],

  /* ==================================================================== */
  cheatsheet: [
    {
      id: "struktur-program",
      icon: "file",
      title: "Struktur Program",
      items: [
        {
          title: "Program minimal (Main.java)",
          code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Halo");
    }
}`
        },
        {
          title: "Komentar",
          code: `// komentar satu baris

/*
   komentar
   beberapa baris
*/`
        }
      ]
    },
    {
      id: "variabel",
      icon: "variable",
      title: "Variabel & Tipe",
      items: [
        {
          title: "Deklarasi",
          code: `int umur = 17;
double harga = 12500.5;
boolean lulus = true;
char huruf = 'A';
String nama = "Sari";
final double PI = 3.14;`
        },
        {
          title: "Casting",
          code: `double hasil = (double) 7 / 2; // 3.5
int bulat = (int) 9.8;          // 9
long besar = 8000000000L;`
        }
      ]
    },
    {
      id: "io",
      icon: "terminal",
      title: "Input & Output",
      items: [
        {
          title: "Mencetak",
          code: `System.out.print("tanpa baris baru");
System.out.println("dengan baris baru");
System.out.printf("%s: %d, %.2f%n", "x", 5, 3.14159);`
        },
        {
          title: "Scanner",
          code: `import java.util.Scanner;

Scanner input = new Scanner(System.in);
String baris = input.nextLine();
int angka = input.nextInt();
double desimal = input.nextDouble();`
        }
      ]
    },
    {
      id: "percabangan",
      icon: "flow",
      title: "Percabangan",
      items: [
        {
          title: "if / else if / else",
          code: `if (nilai >= 90) {
    grade = "A";
} else if (nilai >= 80) {
    grade = "B";
} else {
    grade = "C";
}`
        },
        {
          title: "switch",
          code: `String nama = switch (hari) {
    case 1 -> "Senin";
    case 6, 7 -> "Akhir pekan";
    default -> "Hari kerja";
};`
        },
        {
          title: "Bandingkan String",
          code: `if (a.equals(b)) { }
if (a.equalsIgnoreCase(b)) { }`
        }
      ]
    },
    {
      id: "perulangan",
      icon: "flow",
      title: "Perulangan",
      items: [
        {
          title: "for & for-each",
          code: `for (int i = 0; i < 5; i++) {
    System.out.println(i);
}

for (String b : buah) {
    System.out.println(b);
}`
        },
        {
          title: "while & do-while",
          code: `while (saldo < target) {
    saldo += 1000;
}

do {
    pilihan = input.nextInt();
} while (pilihan != 0);`
        }
      ]
    },
    {
      id: "array",
      icon: "layers",
      title: "Array & ArrayList",
      items: [
        {
          title: "Array",
          code: `int[] nilai = {80, 90, 75};
String[] nama = new String[3];
nilai[0] = 85;
int n = nilai.length;
Arrays.toString(nilai); // [85, 90, 75]
Arrays.sort(nilai);`
        },
        {
          title: "ArrayList",
          code: `ArrayList<String> list = new ArrayList<>();
list.add("a");
list.get(0);
list.set(0, "b");
list.remove(0);
list.size();`
        }
      ]
    },
    {
      id: "string",
      icon: "command",
      title: "String",
      items: [
        {
          title: "Method penting",
          code: `s.length()
s.charAt(0)
s.substring(2, 5)
s.toUpperCase()
s.contains("ja")
s.replace("a", "o")
s.trim()
s.split(",")`
        }
      ]
    },
    {
      id: "method",
      icon: "function",
      title: "Method",
      items: [
        {
          title: "Dengan dan tanpa return",
          code: `static int kuadrat(int n) {
    return n * n;
}

static void sapa(String nama) {
    System.out.println("Halo " + nama);
}`
        }
      ]
    },
    {
      id: "class",
      icon: "box",
      title: "Class & Object",
      items: [
        {
          title: "Class dengan enkapsulasi",
          code: `class Siswa {
    private String nama;

    Siswa(String nama) {
        this.nama = nama;
    }

    public String getNama() {
        return nama;
    }
}

Siswa s = new Siswa("Rina");`
        }
      ]
    },
    {
      id: "error",
      icon: "alert",
      title: "Error yang Sering Muncul",
      items: [
        {
          title: "Pesan dan artinya",
          code: `// ';' expected
//   -> lupa titik koma
// cannot find symbol
//   -> salah ketik nama variabel/method
// incompatible types
//   -> tipe tidak cocok, mis. int x = "a";
// ArrayIndexOutOfBoundsException
//   -> indeks array di luar batas`
        }
      ]
    },
    {
      id: "perintah",
      icon: "command",
      title: "Perintah Terminal",
      items: [
        {
          title: "Kompilasi & jalankan",
          code: `java -version      // cek JDK
javac Main.java    // kompilasi
java Main          // jalankan
java Main.java     // langsung (Java 11+)`
        }
      ]
    }
  ]
};
