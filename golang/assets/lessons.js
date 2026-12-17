window.DATA = {
  modules: [
    {
      id: "fondasi",
      no: "01",
      title: "Fondasi Wajib",
      desc: "Kenalan dengan Go, siapkan tools, lalu kuasai variabel dan tipe data.",
      color: "cyan"
    },
    {
      id: "kendali",
      no: "02",
      title: "Alur Program",
      desc: "Atur keputusan dan perulangan, lalu pecah masalah dengan fungsi.",
      color: "mint"
    },
    {
      id: "struktur",
      no: "03",
      title: "Struktur Data",
      desc: "Simpan banyak data dengan array, slice, map, struct, dan method.",
      color: "amber"
    },
    {
      id: "lanjut",
      no: "04",
      title: "Level Berikutnya",
      desc: "Pointer, error, interface, package, dan proyek CLI pertamamu.",
      color: "violet"
    }
  ],

  lessons: [
    {
      id: "kenalan",
      module: "fondasi",
      order: 1,
      title: "Kenapa Belajar Go?",
      subtitle: "Mengenal bahasa yang cepat, sederhana, dan banyak dipakai di balik layanan internet saat ini.",
      duration: 7,
      level: "Pemula",
      goals: [
        "Memahami apa itu Go dan masalah apa yang ingin diselesaikannya",
        "Mengenali 4 ciri utama Go: cepat, sederhana, konkuren, dan tooling lengkap",
        "Mengetahui urutan materi yang akan kita pelajari"
      ],
      blocks: [
        {
          t: "lead",
          html: "Go — sering disebut <strong>Golang</strong> — adalah bahasa pemrograman buatan Google yang dirancang supaya mudah dibaca, cepat dikompilasi, dan andal untuk membuat API, aplikasi CLI, layanan cloud, dan jaringan."
        },
        { t: "h2", text: "Apa itu Go, sebenarnya?" },
        {
          t: "p",
          html: "Go pertama kali diperkenalkan tahun 2009 oleh Robert Griesemer, Rob Pike, dan Ken Thompson. Mereka jenuh dengan bahasa yang lama dikompilasi dan terlalu rumit, lalu membuat bahasa baru dengan aturan yang sedikit, sintaks yang rapi, dan hasil kompilasi berupa <strong>satu file binary</strong> yang bisa langsung dijalankan tanpa runtime tambahan."
        },
        {
          t: "p",
          html: "Go adalah bahasa <em>compiled</em> dan <em>strongly typed</em>. Artinya kode diperiksa sebelum dijalankan, dan setiap variabel punya tipe yang jelas. Kedengarannya ketat, tetapi justru karena itu banyak kesalahan sudah ketahuan sebelum program dijalankan."
        },
        {
          t: "code",
          file: "hello.go",
          code: `package main

import "fmt"

func main() {
	fmt.Println("Halo, dunia!")
}`,
          out: "Halo, dunia!"
        },
        {
          t: "p",
          html: "Program di atas sudah berisi semua bagian wajib untuk program Go yang paling sederhana: sebuah <code>package</code>, satu <code>import</code>, dan fungsi <code>main</code> sebagai titik awal program."
        },
        { t: "h2", text: "Empat hal yang membuat Go terasa berbeda" },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong>Kompilasi sangat cepat.</strong> Proyek besar pun tetap cepat dikompilasi, jadi kamu tidak lama menunggu setiap kali mencoba kode.",
            "<strong>Sengaja dibuat sederhana.</strong> Hanya ada satu kata kunci perulangan: <code>for</code>. Tidak ada class, inheritance, atau perilaku tersembunyi yang membingungkan.",
            "<strong>Konkurensi sudah bawaan.</strong> Dengan <code>goroutine</code> dan <code>channel</code>, menjalankan banyak pekerjaan sekaligus terasa alami karena sudah jadi bagian dari bahasanya.",
            "<strong>Peralatan bawaan.</strong> Merapikan kode, testing, dokumentasi, mengelola dependency, dan profiling cukup lewat satu perintah <code>go</code>."
          ]
        },
        { t: "h2", text: "Di mana Go dipakai?" },
        {
          t: "table",
          head: ["Bidang", "Contoh nyata", "Kenapa Go?"],
          rows: [
            ["Backend & API", "Docker, Kubernetes, Uber", "Cepat, hemat memori, mudah di-deploy"],
            ["CLI & DevOps", "Terraform, Hugo, gh CLI", "Satu binary, startup instan"],
            ["Layanan jaringan", "Cloudflare, Twitch", "Goroutine ringan untuk banyak koneksi"],
            ["Data & observability", "Prometheus, Grafana", "Performa stabil dan tooling matang"]
          ]
        },
        {
          t: "note",
          kind: "info",
          title: "Go tidak cocok untuk semua hal",
          html: "Untuk aplikasi frontend, Go bukan pilihan utama. Untuk ilmu data dan machine learning, ekosistem Python masih jauh lebih kaya. Go paling unggul untuk backend, infrastruktur, CLI, dan sistem yang butuh performa tinggi tetapi tetap sederhana."
        },
        { t: "h2", text: "Urutan materi kita" },
        {
          t: "p",
          html: "Kursus ini disusun bertahap. Kita mulai dari nol, lalu naik sedikit demi sedikit sampai kamu bisa membuat program CLI utuh dengan struct, error handling, dan interface."
        },
        {
          t: "list",
          style: "numbered",
          items: [
            "<strong>Fondasi:</strong> instalasi, variabel, tipe data, operator, dan input.",
            "<strong>Alur program:</strong> percabangan, perulangan, dan fungsi.",
            "<strong>Struktur data:</strong> array, slice, map, struct, dan method.",
            "<strong>Level berikutnya:</strong> pointer, error, interface, package, lalu proyek mini."
          ]
        },
        {
          t: "tip",
          title: "Cara belajar yang paling efektif",
          html: "Baca sedikit, ketik ulang contohnya, lalu ubah satu bagian dan tebak hasilnya sebelum dijalankan. Jangan cuma menyalin. Justru saat kamu penasaran <em>“kalau ini diubah, apa yang terjadi?”</em>, di situlah kamu paling banyak belajar."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa keuntungan utama Go menghasilkan satu file binary?",
              options: [
                "Kode menjadi lebih pendek",
                "Aplikasi mudah dibagikan tanpa memasang runtime tambahan",
                "Program otomatis berjalan di browser",
                "Go tidak membutuhkan kompilasi"
              ],
              answer: 1,
              explain: "Hasil build Go adalah binary mandiri. Kamu bisa menyalinnya ke server lain dengan arsitektur yang sama dan langsung menjalankannya."
            },
            {
              q: "Manakah yang paling menggambarkan filosofi Go?",
              options: [
                "Sebanyak mungkin fitur dalam satu bahasa",
                "Warisan kelas berlapis-lapis",
                "Sederhana, eksplisit, dan mudah dibaca",
                "Menghindari tipe data"
              ],
              answer: 2,
              explain: "Go sengaja menjaga bahasanya kecil. Sedikit cara untuk melakukan sesuatu membuat kode lebih mudah dibaca dan dirawat."
            },
            {
              q: "Bidang mana yang BUKAN kekuatan utama Go?",
              options: [
                "API backend",
                "Aplikasi CLI",
                "Layanan jaringan",
                "Aplikasi frontend interaktif"
              ],
              answer: 3,
              explain: "Go bisa dipakai untuk banyak hal, tetapi frontend tetap didominasi JavaScript/TypeScript dan framework seperti React atau Vue."
            }
          ]
        }
      ]
    },

    {
      id: "setup",
      module: "fondasi",
      order: 2,
      title: "Pasang Go & Program Pertama",
      subtitle: "Siapkan Go, editor, dan jalankan program Hello World pertamamu.",
      duration: 9,
      level: "Pemula",
      goals: [
        "Memasang Go dan memverifikasi instalasinya",
        "Memahami struktur program Go paling kecil",
        "Menjalankan, membangun, dan memformat kode Go"
      ],
      blocks: [
        {
          t: "lead",
          html: "Sebelum menulis kode, kita butuh dua hal: <strong>Go toolchain</strong> dan <strong>editor</strong>. Prosesnya singkat, dan setelah ini kamu sudah bisa menjalankan program sungguhan."
        },
        {
          t: "note",
          kind: "tip",
          title: "Panduan instalasi lengkap",
          html: "<p>Butuh langkah khusus untuk Windows, macOS, atau Linux, plus daftar alat yang wajib dan opsional? Buka <a href=\"#/setup\">Panduan Setup</a>.</p>"
        },
        { t: "h2", text: "1. Pasang Go" },
        {
          t: "list",
          style: "numbered",
          items: [
            "Buka <a href=\"https://go.dev/dl/\" target=\"_blank\" rel=\"noopener\">go.dev/dl</a> dan unduh installer untuk sistem operasimu.",
            "Jalankan installer, lalu tutup dan buka kembali terminal.",
            "Ketik <code>go version</code>. Kalau muncul versi Go, instalasi berhasil."
          ]
        },
        {
          t: "terminal",
          title: "Terminal",
          lines: [
            { prompt: "$", text: "go version" },
            { output: "go version go1.23.4 darwin/arm64" }
          ]
        },
        {
          t: "p",
          html: "Untuk editor, <strong>VS Code</strong> adalah pilihan populer dan gratis. Pasang ekstensi resmi <strong>Go</strong> dari Go Team agar kamu mendapat autocomplete, format otomatis, dan integrasi test."
        },
        { t: "h2", text: "2. Program pertama" },
        {
          t: "p",
          html: "Buat folder baru, misalnya <code>belajar-go</code>, lalu buat file <code>main.go</code> berisi kode berikut."
        },
        {
          t: "code",
          file: "main.go",
          code: `package main

import "fmt"

func main() {
	fmt.Println("Halo, saya sedang belajar Go!")
}`,
          out: "Halo, saya sedang belajar Go!"
        },
        {
          t: "p",
          html: "Setiap program Go yang bisa dijalankan harus memiliki <code>package main</code> dan fungsi <code>main</code>. Fungsi itulah yang dipanggil pertama kali saat program berjalan."
        },
        {
          t: "table",
          head: ["Bagian", "Fungsi"],
          rows: [
            ["<code>package main</code>", "Menandai bahwa file ini bagian dari program yang bisa dieksekusi"],
            ["<code>import \"fmt\"</code>", "Mengambil package format & input-output dari standard library"],
            ["<code>func main()</code>", "Titik masuk program; semua eksekusi dimulai dari sini"],
            ["<code>fmt.Println(...)</code>", "Mencetak teks ke terminal diikuti baris baru"]
          ]
        },
        { t: "h2", text: "3. Jalankan dan build" },
        {
          t: "terminal",
          title: "Terminal — di dalam folder proyek",
          lines: [
            { prompt: "$", text: "go mod init belajar-go" },
            { output: "go: creating new go.mod: module belajar-go" },
            { prompt: "$", text: "go run main.go" },
            { output: "Halo, saya sedang belajar Go!" },
            { prompt: "$", text: "go build -o belajar-go" },
            { prompt: "$", text: "./belajar-go" },
            { output: "Halo, saya sedang belajar Go!" }
          ]
        },
        {
          t: "note",
          kind: "tip",
          title: "go run vs go build",
          html: "<code>go run</code> mengompilasi lalu langsung menjalankan, cocok saat mencoba-coba. <code>go build</code> menghasilkan file binary yang bisa kamu distribusikan. Untuk proyek nyata, kamu akan sering memakai keduanya."
        },
        { t: "h2", text: "4. Format otomatis dan komentar" },
        {
          t: "p",
          html: "Go punya aturan format resmi. Kamu tidak perlu berdebat soal spasi atau indentasi: cukup jalankan <code>gofmt</code>. Di VS Code, format terjadi otomatis saat file disimpan."
        },
        {
          t: "code",
          file: "main.go",
          code: `package main

import "fmt"

// main adalah titik awal program.
func main() {
	// Komentar satu baris dimulai dengan dua garis miring.
	fmt.Println("Go otomatis rapi dengan gofmt")

	/*
		Ini komentar blok.
		Cocok untuk penjelasan yang lebih panjang.
	*/
}`
        },
        {
          t: "terminal",
          title: "Terminal",
          lines: [
            { prompt: "$", text: "gofmt -w main.go" },
            { output: "# file diformat ulang secara otomatis" }
          ]
        },
        {
          t: "tip",
          title: "Biasakan membaca pesan error",
          html: "Pesan error dari kompiler Go biasanya jelas. Saat ada error, baca barisnya, lihat nomor kolomnya, lalu perbaiki satu per satu. Tidak perlu panik, error justru membantumu belajar."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "File program Go yang bisa dijalankan harus memiliki package apa?",
              options: ["package app", "package main", "package run", "package go"],
              answer: 1,
              explain: "Package main adalah penanda program yang bisa dieksekusi. Di dalamnya harus ada fungsi main."
            },
            {
              q: "Perintah apa yang menghasilkan file binary?",
              options: ["go run main.go", "go fmt main.go", "go build", "go get"],
              answer: 2,
              explain: "go build mengompilasi kode menjadi binary. go run mengompilasi lalu langsung menjalankannya tanpa menyimpan binary."
            },
            {
              q: "Apa fungsi gofmt?",
              options: [
                "Menjalankan program lebih cepat",
                "Merapikan format kode sesuai gaya resmi Go",
                "Menghapus komentar",
                "Menginstal package eksternal"
              ],
              answer: 1,
              explain: "gofmt adalah formatter resmi. Hampir seluruh proyek Go memakai format yang sama, sehingga kode terasa konsisten di mana pun."
            }
          ]
        }
      ]
    },

    {
      id: "variabel",
      module: "fondasi",
      order: 3,
      title: "Variabel, Konstanta & Tipe Data",
      subtitle: "Simpan nilai dengan cara yang tepat dan pahami tipe dasar Go.",
      duration: 12,
      level: "Pemula",
      goals: [
        "Membedakan var, :=, dan const",
        "Mengenali tipe dasar serta zero value",
        "Melakukan konversi tipe dan format output"
      ],
      blocks: [
        {
          t: "lead",
          html: "Variabel adalah wadah bernama untuk menyimpan nilai. Go sangat eksplisit soal tipe: setiap variabel punya satu tipe tetap, dan kompiler akan menolak operasi yang tidak masuk akal."
        },
        { t: "h2", text: "Tiga cara menyimpan nilai" },
        {
          t: "code",
          file: "main.go",
          code: `package main

import "fmt"

func main() {
	// 1. Deklarasi eksplisit, tipe ditulis manual.
	var nama string = "Gopher"
	var umur int = 3

	// 2. Deklarasi singkat, tipe disimpulkan kompiler.
	kota := "Bandung"
	aktif := true

	// 3. Konstanta: nilainya tidak boleh berubah.
	const pi = 3.14159

	fmt.Println(nama, umur, kota, aktif, pi)
}`,
          out: "Gopher 3 Bandung true 3.14159"
        },
        {
          t: "table",
          head: ["Bentuk", "Kapan dipakai"],
          rows: [
            ["<code>var x T</code>", "Saat butuh nilai zero value atau deklarasi di level package"],
            ["<code>var x T = v</code>", "Saat ingin tipe eksplisit terlihat jelas"],
            ["<code>x := v</code>", "Di dalam fungsi, untuk deklarasi singkat yang paling umum"],
            ["<code>const x = v</code>", "Untuk nilai tetap yang tidak boleh berubah"]
          ]
        },
        {
          t: "note",
          kind: "warning",
          title: ":= hanya di dalam fungsi",
          html: "Operator <code>:=</code> mendeklarasikan variabel baru dan hanya bisa dipakai di dalam fungsi. Di level package, gunakan <code>var</code> atau <code>const</code>. Variabel yang dideklarasikan tetapi tidak pernah dipakai akan menyebabkan error kompilasi."
        },
        { t: "h2", text: "Tipe data dasar" },
        {
          t: "table",
          head: ["Tipe", "Contoh", "Catatan"],
          rows: [
            ["<code>string</code>", "\"Halo\"", "Teks, diapit tanda kutip ganda"],
            ["<code>int</code>", "42", "Bilangan bulat; ukurannya mengikuti arsitektur mesin"],
            ["<code>float64</code>", "3.14", "Bilangan desimal presisi ganda"],
            ["<code>bool</code>", "true", "Hanya true atau false"],
            ["<code>byte</code>", "'A'", "Alias uint8, sering untuk data biner"],
            ["<code>rune</code>", "'é'", "Alias int32, satu karakter Unicode"]
          ]
        },
        {
          t: "code",
          file: "zero.go",
          code: `package main

import "fmt"

func main() {
	var angka int
	var teks string
	var aktif bool
	var desimal float64

	fmt.Printf("%d %q %v %v\\n", angka, teks, aktif, desimal)
}`,
          out: "0 \"\" false 0"
        },
        {
          t: "p",
          html: "Setiap tipe punya <strong>zero value</strong>: nilai bawaan saat variabel dideklarasikan tanpa nilai awal. Ini membuat Go terhindar dari nilai <code>undefined</code> seperti di JavaScript."
        },
        { t: "h2", text: "Konversi tipe harus eksplisit" },
        {
          t: "code",
          file: "konversi.go",
          code: `package main

import "fmt"

func main() {
	var umur int = 20
	var tinggi float64 = 172.5

	// Tidak ada konversi implisit. Ini eksplisit:
	umurFloat := float64(umur)
	total := umurFloat + tinggi

	// float ke int memotong bagian desimal.
	tinggiBulat := int(tinggi)

	fmt.Println(total)       // 192.5
	fmt.Println(tinggiBulat) // 172
}`,
          out: "192.5\n172"
        },
        {
          t: "warning",
          title: "Hati-hati membandingkan tipe berbeda",
          html: "<code>int</code> dan <code>int64</code> adalah tipe berbeda. Operasi <code>int + int64</code> tidak bisa dilakukan tanpa konversi. Memang terasa merepotkan, tetapi cara ini mencegah bug yang sulit ketahuan."
        },
        { t: "h2", text: "Format output dengan fmt.Printf" },
        {
          t: "table",
          head: ["Verb", "Untuk", "Contoh hasil"],
          rows: [
            ["<code>%d</code>", "Bilangan bulat", "42"],
            ["<code>%s</code>", "String", "Gopher"],
            ["<code>%q</code>", "String dengan tanda kutip", "\"Gopher\""],
            ["<code>%f</code>", "Float (6 desimal default)", "3.140000"],
            ["<code>%.2f</code>", "Float 2 desimal", "3.14"],
            ["<code>%v</code>", "Nilai apa adanya", "true"],
            ["<code>%T</code>", "Nama tipe", "int"]
          ]
        },
        {
          t: "fill",
          prompt: "Lengkapi deklarasi singkat agar kode valid dan mencetak 25.",
          before: "umur ",
          answer: ":=",
          after: " 25\nfmt.Println(umur)",
          placeholder: "operator",
          explain: "Operator := mendeklarasikan variabel baru sekaligus menyimpulkan tipenya. Karena 25 adalah bilangan bulat, umur bertipe int."
        },
        {
          t: "tip",
          title: "Pilih nama yang menjelaskan maksud",
          html: "Gunakan <code>jumlahSiswa</code> alih-alih <code>js</code>, tetapi jangan berlebihan. Konteks pendek boleh memakai nama pendek: <code>i</code> untuk indeks, <code>err</code> untuk error, <code>ctx</code> untuk context."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa output dari kode ini?\nvar n int\nfmt.Println(n)",
              options: ["nil", "0", "error", "undefined"],
              answer: 1,
              explain: "Zero value untuk int adalah 0. Go tidak memiliki undefined atau null untuk tipe angka."
            },
            {
              q: "Manakah yang TIDAK valid?",
              options: [
                "var x int = 10",
                "x := 10",
                "const pi = 3.14",
                "var y = 10"
              ],
              answer: 1,
              explain: ":= hanya boleh dipakai di dalam fungsi. Pada potongan itu tidak ada konteks fungsi, sehingga deklarasi tersebut tidak valid."
            },
            {
              q: "Bagaimana cara menampilkan 3.14159 dengan 2 angka desimal?",
              options: [
                "fmt.Printf(\"%d\", 3.14159)",
                "fmt.Printf(\"%.2f\", 3.14159)",
                "fmt.Println(\"%.2f\", 3.14159)",
                "fmt.Printf(\"%s\", 3.14159)"
              ],
              answer: 1,
              explain: "Verb %.2f memformat float dengan dua digit setelah titik desimal."
            }
          ]
        }
      ]
    },

    {
      id: "operator-input",
      module: "fondasi",
      order: 4,
      title: "Operator & Membaca Input",
      subtitle: "Hitung nilai, bandingkan kondisi, dan buat program yang berinteraksi dengan pengguna.",
      duration: 11,
      level: "Pemula",
      goals: [
        "Menggunakan operator aritmatika, perbandingan, dan logika",
        "Membaca input dari terminal dengan aman",
        "Mengubah string menjadi angka memakai strconv"
      ],
      blocks: [
        {
          t: "lead",
          html: "Program biasanya menerima data, mengolahnya, lalu menampilkan hasilnya. Di materi ini kita mencoba berbagai operator dan membuat program yang bisa bertanya kepada pengguna."
        },
        { t: "h2", text: "Operator aritmatika" },
        {
          t: "code",
          file: "hitung.go",
          code: `package main

import "fmt"

func main() {
	a, b := 17, 5

	fmt.Println("tambah :", a+b)
	fmt.Println("kurang :", a-b)
	fmt.Println("kali   :", a*b)
	fmt.Println("bagi   :", a/b)
	fmt.Println("modulo :", a%b)

	// Bagian desimal butuh float64.
	fmt.Println("bagi float:", float64(a)/float64(b))
}`,
          out: "tambah : 22\nkurang : 12\nkali   : 85\nbagi   : 3\nmodulo : 2\nbagi float: 3.4"
        },
        {
          t: "note",
          kind: "warning",
          title: "Pembagian integer memotong desimal",
          html: "<code>17 / 5</code> menghasilkan <code>3</code>, bukan <code>3.4</code>, karena kedua operand bertipe <code>int</code>. Konversi ke <code>float64</code> terlebih dahulu jika butuh hasil desimal."
        },
        {
          t: "table",
          head: ["Jenis", "Operator", "Contoh"],
          rows: [
            ["Aritmatika", "+  -  *  /  %", "10 % 3 → 1"],
            ["Perbandingan", "==  !=  <  >  <=  >=", "5 >= 5 → true"],
            ["Logika", "&&  ||  !", "aktif && login → true"],
            ["Penugasan", "+=  -=  *=  /=  %=", "skor += 10"],
            ["Increment", "++  --", "i++ (bukan ekspresi)"]
          ]
        },
        { t: "h2", text: "Membaca input pengguna" },
        {
          t: "p",
          html: "Cara paling umum di CLI adalah membaca satu baris dengan <code>bufio.Reader</code> atau <code>bufio.Scanner</code>. Jangan lupa membuang spasi dan newline di ujung input."
        },
        {
          t: "code",
          file: "sapa.go",
          code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	reader := bufio.NewReader(os.Stdin)

	fmt.Print("Nama kamu: ")
	nama, _ := reader.ReadString('\\n')
	nama = strings.TrimSpace(nama)

	fmt.Print("Umur kamu: ")
	umurTeks, _ := reader.ReadString('\\n')
	umur, err := strconv.Atoi(strings.TrimSpace(umurTeks))
	if err != nil {
		fmt.Println("Umur harus berupa angka.")
		return
	}

	fmt.Printf("Halo %s, tahun depan umurmu %d tahun.\\n", nama, umur+1)
}`,
          out: "Nama kamu: Budi\nUmur kamu: 20\nHalo Budi, tahun depan umurmu 21 tahun."
        },
        {
          t: "p",
          html: "Perhatikan bahwa <code>strconv.Atoi</code> mengembalikan dua nilai: hasil angka dan <code>error</code>. Kita akan membahas error lebih dalam nanti, tetapi polanya selalu sama: periksa error sebelum memakai hasilnya."
        },
        {
          t: "note",
          kind: "tip",
          title: "fmt.Scan juga bisa, tapi...",
          html: "<code>fmt.Scan(&umur)</code> praktis untuk angka, tetapi berhenti di spasi dan lebih sulit dikendalikan. Untuk input baris yang ramah pengguna — terutama nama yang mengandung spasi — <code>bufio</code> lebih aman."
        },
        {
          t: "fill",
          prompt: "Lengkapi operator modulo untuk mengambil sisa pembagian 17 dibagi 5.",
          before: "sisa := 17 ",
          answer: "%",
          after: " 5\nfmt.Println(sisa) // 2",
          placeholder: "operator",
          explain: "Operator % menghasilkan sisa pembagian. 17 % 5 = 2."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa hasil dari 9 / 2 pada dua operand int?",
              options: ["4.5", "4", "5", "error"],
              answer: 1,
              explain: "Pembagian integer membuang bagian desimal. Hasilnya 4, bukan 4.5 dan bukan pembulatan ke 5."
            },
            {
              q: "Untuk apa strconv.Atoi digunakan?",
              options: [
                "Mengubah angka menjadi string",
                "Mengubah string menjadi int",
                "Membulatkan float",
                "Membaca file"
              ],
              answer: 1,
              explain: "Atoi adalah singkatan dari ASCII to integer. Ia mengubah string seperti \"42\" menjadi int 42."
            },
            {
              q: "Apa hasil ekspresi !true || false?",
              options: ["true", "false", "error", "nil"],
              answer: 1,
              explain: "!true bernilai false, lalu false || false bernilai false."
            }
          ]
        }
      ]
    },

    {
      id: "percabangan",
      module: "kendali",
      order: 5,
      title: "Percabangan: if & switch",
      subtitle: "Buat program yang bisa mengambil keputusan berdasarkan kondisi.",
      duration: 10,
      level: "Pemula",
      goals: [
        "Menulis if, else if, dan else yang rapi",
        "Memakai if dengan statement inisialisasi",
        "Memilih antara if dan switch"
      ],
      blocks: [
        {
          t: "lead",
          html: "Program sering perlu mengambil keputusan. Misalnya, kalau nilainya cukup, tampilkan “lulus”; kalau tidak, tampilkan pesan lain. Di Go, keputusan seperti ini ditulis dengan <code>if</code> dan <code>switch</code>."
        },
        { t: "h2", text: "if, else if, else" },
        {
          t: "code",
          file: "nilai.go",
          code: `package main

import "fmt"

func main() {
	nilai := 82

	if nilai >= 90 {
		fmt.Println("Predikat A")
	} else if nilai >= 80 {
		fmt.Println("Predikat B")
	} else if nilai >= 70 {
		fmt.Println("Predikat C")
	} else {
		fmt.Println("Perlu belajar lagi")
	}
}`,
          out: "Predikat B"
        },
        {
          t: "p",
          html: "Kondisi pada <code>if</code> harus bertipe <code>bool</code>. Go tidak menganggap angka 0 atau string kosong sebagai false, jadi kamu harus menulis perbandingan secara eksplisit."
        },
        {
          t: "note",
          kind: "tip",
          title: "Statement sebelum kondisi",
          html: "<code>if nilai := hitung(); nilai > 75 { ... }</code> memungkinkan variabel hanya hidup di dalam blok if/else. Pola ini sangat sering dipakai untuk <code>err</code>."
        },
        {
          t: "code",
          file: "if-init.go",
          code: `package main

import (
	"fmt"
	"strconv"
)

func main() {
	if umur, err := strconv.Atoi("21"); err == nil {
		fmt.Println("Umur valid:", umur)
	} else {
		fmt.Println("Input tidak valid:", err)
	}

	// umur dan err tidak bisa diakses di sini.
}`
        },
        { t: "h2", text: "switch yang tidak bertele-tele" },
        {
          t: "code",
          file: "hari.go",
          code: `package main

import "fmt"

func main() {
	hari := "Sabtu"

	switch hari {
	case "Senin", "Selasa", "Rabu", "Kamis", "Jumat":
		fmt.Println("Hari kerja")
	case "Sabtu", "Minggu":
		fmt.Println("Akhir pekan")
	default:
		fmt.Println("Nama hari tidak dikenal")
	}
}`,
          out: "Akhir pekan"
        },
        {
          t: "p",
          html: "Berbeda dengan C atau Java, Go <strong>tidak menjalankan case berikutnya secara otomatis</strong>. Tidak perlu <code>break</code> di setiap case. Kalau memang ingin melanjutkan ke case berikutnya, tulis <code>fallthrough</code> secara eksplisit."
        },
        { t: "h2", text: "switch tanpa ekspresi" },
        {
          t: "code",
          file: "switch-true.go",
          code: `package main

import "fmt"

func main() {
	suhu := 31

	switch {
	case suhu >= 35:
		fmt.Println("Panas sekali")
	case suhu >= 28:
		fmt.Println("Hangat")
	case suhu >= 20:
		fmt.Println("Nyaman")
	default:
		fmt.Println("Dingin")
	}
}`,
          out: "Hangat"
        },
        {
          t: "p",
          html: "Saat setiap case punya kondisi berbeda, <code>switch</code> dengan kondisi boolean sering lebih mudah dibaca daripada deretan <code>else if</code>. Keduanya valid; pilih yang paling jelas."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa output dari kode berikut?\nn := 10\nif n > 5 { fmt.Println(\"A\") }\nif n > 8 { fmt.Println(\"B\") }",
              options: ["A", "B", "A lalu B", "Tidak ada"],
              answer: 2,
              explain: "Kedua if berdiri sendiri, bukan else if. Karena n memenuhi keduanya, A dan B sama-sama dicetak."
            },
            {
              q: "Apakah switch di Go butuh break di akhir setiap case?",
              options: [
                "Ya, wajib",
                "Tidak, Go berhenti otomatis",
                "Hanya untuk tipe string",
                "Hanya jika ada default"
              ],
              answer: 1,
              explain: "Setiap case berhenti otomatis. Gunakan fallthrough hanya jika benar-benar perlu melanjutkan ke case berikutnya."
            },
            {
              q: "Di mana variabel yang dideklarasikan pada if init bisa dipakai?",
              options: [
                "Di seluruh program",
                "Hanya di dalam blok if/else tersebut",
                "Hanya di cabang if, bukan else",
                "Tidak bisa dipakai sama sekali"
              ],
              answer: 1,
              explain: "Cakupannya terbatas pada blok if/else. Ini menjaga variabel sementara tetap lokal dan tidak mengotori fungsi."
            }
          ]
        }
      ]
    },

    {
      id: "perulangan",
      module: "kendali",
      order: 6,
      title: "Perulangan dengan for",
      subtitle: "Ulangi pekerjaan tanpa menyalin kode, dari hitungan sederhana sampai range.",
      duration: 12,
      level: "Pemula",
      goals: [
        "Menulis for gaya C, while, dan range",
        "Mengendalikan loop dengan break, continue, dan label",
        "Menghindari infinite loop yang tidak disengaja"
      ],
      blocks: [
        {
          t: "lead",
          html: "Go hanya punya satu kata kunci perulangan: <code>for</code>. Tetapi satu kata kunci ini cukup untuk semua bentuk loop yang kamu butuhkan."
        },
        { t: "h2", text: "Tiga wajah for" },
        {
          t: "code",
          file: "loop.go",
          code: `package main

import "fmt"

func main() {
	// 1. For klasik: init; kondisi; post.
	for i := 1; i <= 3; i++ {
		fmt.Println("hitungan:", i)
	}

	// 2. Seperti while: hanya kondisi.
	energi := 3
	for energi > 0 {
		fmt.Println("energi:", energi)
		energi--
	}

	// 3. Infinite loop, dihentikan dari dalam.
	putaran := 0
	for {
		putaran++
		if putaran == 2 {
			break
		}
	}
	fmt.Println("putaran:", putaran)
}`,
          out: "hitungan: 1\nhitungan: 2\nhitungan: 3\nenergi: 3\nenergi: 2\nenergi: 1\nputaran: 2"
        },
        { t: "h2", text: "for range: menjelajah koleksi" },
        {
          t: "code",
          file: "range.go",
          code: `package main

import "fmt"

func main() {
	buah := []string{"apel", "jeruk", "mangga"}

	for i, nama := range buah {
		fmt.Printf("%d. %s\\n", i+1, nama)
	}

	// Kalau indeks tidak dipakai, gunakan underscore.
	total := 0
	for _, angka := range []int{10, 20, 30} {
		total += angka
	}
	fmt.Println("total:", total)
}`,
          out: "1. apel\n2. jeruk\n3. mangga\ntotal: 60"
        },
        {
          t: "note",
          kind: "info",
          title: "Indeks dan nilai",
          html: "Pada slice dan array, <code>range</code> memberi indeks dan nilai. Pada map, ia memberi key dan value. Pada string, indeks berupa posisi byte dan nilai berupa <code>rune</code>."
        },
        { t: "h2", text: "break, continue, dan label" },
        {
          t: "code",
          file: "kendali.go",
          code: `package main

import "fmt"

func main() {
	for i := 1; i <= 6; i++ {
		if i == 2 {
			continue // lewati angka 2
		}
		if i == 5 {
			break // hentikan seluruh loop
		}
		fmt.Println(i)
	}

	fmt.Println("---")

	// Label membantu keluar dari loop bersarang.
outer:
	for i := 1; i <= 3; i++ {
		for j := 1; j <= 3; j++ {
			if i*j == 6 {
				fmt.Println("ketemu:", i, j)
				break outer
			}
		}
	}
}`,
          out: "1\n3\n4\n---\nketemu: 2 3"
        },
        {
          t: "note",
          kind: "warning",
          title: "Waspadai infinite loop",
          html: "<code>for { ... }</code> tanpa <code>break</code> atau <code>return</code> akan berjalan selamanya. Pastikan kondisi berhenti selalu bisa tercapai. Tekan <code>Ctrl+C</code> untuk menghentikan program di terminal."
        },
        {
          t: "order",
          prompt: "Susun potongan kode agar menghitung jumlah 1 sampai 5, lalu mencetaknya.",
          correct: [
            "jumlah := 0",
            "for i := 1; i <= 5; i++ {",
            "    jumlah += i",
            "}",
            "fmt.Println(jumlah)"
          ],
          explain: "Loop berjalan lima kali, menambahkan 1+2+3+4+5. Hasil akhirnya 15."
        },
        {
          t: "tip",
          title: "Pola hitung mundur",
          html: "Untuk hitung mundur, gunakan <code>for i := 5; i >= 1; i--</code>. Perhatikan operatornya: kondisi harus bisa menjadi false, bukan berputar selamanya."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa output dari for i := 1; i <= 3; i++ { fmt.Print(i) }?",
              options: ["123", "1234", "012", "1 2 3"],
              answer: 0,
              explain: "fmt.Print tidak menambahkan spasi atau baris baru. Loop mencetak 1, 2, dan 3 sehingga hasilnya 123."
            },
            {
              q: "Apa fungsi continue di dalam loop?",
              options: [
                "Menghentikan seluruh program",
                "Melewati sisa iterasi saat ini dan lanjut ke iterasi berikutnya",
                "Keluar dari loop",
                "Mengulang loop dari awal"
              ],
              answer: 1,
              explain: "continue melompat ke iterasi berikutnya. break menghentikan loop, sedangkan continue hanya melewati satu iterasi."
            },
            {
              q: "Pada string, range memberikan indeks berupa apa?",
              options: [
                "Posisi karakter Unicode",
                "Posisi byte",
                "Nomor baris",
                "Nilai rune"
              ],
              answer: 1,
              explain: "Indeks range pada string adalah offset byte. Nilai yang dikembalikan adalah rune (int32). Untuk karakter non-ASCII, posisi byte bisa melompat lebih dari satu."
            }
          ]
        }
      ]
    },

    {
      id: "fungsi",
      module: "kendali",
      order: 7,
      title: "Fungsi: Pecah Masalah Jadi Kecil",
      subtitle: "Bungkus logika yang bisa dipakai ulang, termasuk multiple return dan defer.",
      duration: 13,
      level: "Pemula",
      goals: [
        "Mendefinisikan dan memanggil fungsi dengan parameter serta return",
        "Memakai multiple return, variadic, closure, dan defer",
        "Menulis fungsi kecil yang mudah diuji"
      ],
      blocks: [
        {
          t: "lead",
          html: "Fungsi adalah blok logika bernama yang bisa dipanggil berkali-kali. Semakin kecil dan fokus sebuah fungsi, semakin mudah kode dibaca, diuji, dan diperbaiki."
        },
        { t: "h2", text: "Anatomi fungsi" },
        {
          t: "code",
          file: "fungsi.go",
          code: `package main

import "fmt"

// func nama(parameter tipe) tipeReturn
func sapa(nama string) string {
	return "Halo, " + nama + "!"
}

func tambah(a, b int) int {
	return a + b
}

func main() {
	pesan := sapa("Gopher")
	hasil := tambah(7, 8)
	fmt.Println(pesan)
	fmt.Println("7 + 8 =", hasil)
}`,
          out: "Halo, Gopher!\n7 + 8 = 15"
        },
        {
          t: "p",
          html: "Parameter dengan tipe sama bisa digabung: <code>a, b int</code>. Fungsi tanpa nilai kembali cukup ditulis <code>func main()</code>. Go tidak memiliki parameter default atau overloading."
        },
        { t: "h2", text: "Multiple return" },
        {
          t: "code",
          file: "minmax.go",
          code: `package main

import "fmt"

func minMax(angka ...int) (int, int) {
	min, max := angka[0], angka[0]
	for _, n := range angka[1:] {
		if n < min {
			min = n
		}
		if n > max {
			max = n
		}
	}
	return min, max
}

func main() {
	min, max := minMax(8, 3, 11, 5)
	fmt.Printf("min=%d max=%d\\n", min, max)
}`,
          out: "min=3 max=11"
        },
        {
          t: "p",
          html: "Go sangat sering mengembalikan <code>(hasil, error)</code>. Ini memaksa pemanggil untuk sadar bahwa operasi bisa gagal. Kita akan memakai pola ini terus-menerus."
        },
        { t: "h2", text: "Variadic: jumlah argumen bebas" },
        {
          t: "code",
          file: "variadic.go",
          code: `package main

import "fmt"

func jumlah(angka ...int) int {
	total := 0
	for _, n := range angka {
		total += n
	}
	return total
}

func main() {
	fmt.Println(jumlah(1, 2, 3))
	fmt.Println(jumlah(10, 20, 30, 40))
}`,
          out: "6\n100"
        },
        {
          t: "p",
          html: "Parameter <code>...int</code> membuat fungsi menerima berapa pun argumen int. Di dalam fungsi, <code>angka</code> bertipe <code>[]int</code>."
        },
        { t: "h2", text: "Closure: fungsi yang mengingat" },
        {
          t: "code",
          file: "closure.go",
          code: `package main

import "fmt"

func counter() func() int {
	n := 0
	return func() int {
		n++
		return n
	}
}

func main() {
	next := counter()
	fmt.Println(next())
	fmt.Println(next())
	fmt.Println(next())
}`,
          out: "1\n2\n3"
        },
        {
          t: "p",
          html: "Fungsi dalam fungsi dapat menangkap variabel dari lingkup luar. Variabel <code>n</code> tetap hidup selama closure masih digunakan."
        },
        { t: "h2", text: "defer: jalankan saat fungsi selesai" },
        {
          t: "code",
          file: "defer.go",
          code: `package main

import "fmt"

func main() {
	defer fmt.Println("3. defer berjalan terakhir")
	fmt.Println("1. mulai")
	fmt.Println("2. kerja")
}`,
          out: "1. mulai\n2. kerja\n3. defer berjalan terakhir"
        },
        {
          t: "note",
          kind: "tip",
          title: "defer untuk pembersihan",
          html: "<code>defer file.Close()</code> memastikan file tetap ditutup walau terjadi error di tengah fungsi. defer dieksekusi dengan urutan terbalik (LIFO) saat fungsi selesai."
        },
        {
          t: "fill",
          prompt: "Lengkapi tipe kembalian fungsi agar valid.",
          before: "func tambah(a, b int) ",
          answer: "int",
          after: " {\n    return a + b\n}",
          placeholder: "tipe",
          explain: "Karena a dan b bertipe int dan hasil penjumlahannya juga int, tipe kembaliannya adalah int."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa output program dengan defer di atas?",
              options: [
                "defer dulu, lalu 1 dan 2",
                "1, 2, lalu defer",
                "Hanya defer",
                "Terjadi error"
              ],
              answer: 1,
              explain: "defer menunda eksekusi sampai fungsi yang membungkusnya selesai. Karena itu pesan defer muncul terakhir."
            },
            {
              q: "Berapa nilai yang dikembalikan fungsi dengan parameter ...int?",
              options: [
                "Selalu satu int",
                "Sebuah slice int",
                "Sebuah map int",
                "Tidak bisa dipakai di loop"
              ],
              answer: 1,
              explain: "Di dalam fungsi, parameter variadic diperlakukan sebagai slice. Kamu bisa merange-nya seperti slice biasa."
            },
            {
              q: "Bagaimana Go menangani kegagalan fungsi?",
              options: [
                "Melempar exception wajib",
                "Mengembalikan nilai error yang harus diperiksa pemanggil",
                "Mengabaikan error secara otomatis",
                "Menghentikan program selalu"
              ],
              answer: 1,
              explain: "Go memakai error sebagai nilai kembalian, bukan exception. Pemanggil bertanggung jawab memeriksa error."
            }
          ]
        }
      ]
    },

    {
      id: "koleksi",
      module: "struktur",
      order: 8,
      title: "Array, Slice & Map",
      subtitle: "Kelola banyak data: dari ukuran tetap sampai pasangan key-value.",
      duration: 14,
      level: "Pemula",
      goals: [
        "Membedakan array, slice, dan map",
        "Menambah, memotong, menyalin, dan mencari data",
        "Memahami len, cap, dan pola comma-ok"
      ],
      blocks: [
        {
          t: "lead",
          html: "Satu variabel bagus untuk satu nilai. Tetapi begitu data bertambah, kita butuh koleksi. Go menyediakan array berukuran tetap, slice yang fleksibel, dan map untuk data key-value."
        },
        {
          t: "table",
          head: ["Koleksi", "Ukuran", "Akses", "Cocok untuk"],
          rows: [
            ["Array", "Tetap", "Indeks", "Buffer dengan ukuran pasti"],
            ["Slice", "Dinamis", "Indeks", "Daftar data yang tumbuh"],
            ["Map", "Dinamis", "Key", "Pencarian berdasarkan kunci"]
          ]
        },
        { t: "h2", text: "Array: ukuran adalah bagian dari tipe" },
        {
          t: "code",
          file: "array.go",
          code: `package main

import "fmt"

func main() {
	var nilai [3]int
	nilai[0] = 80
	nilai[1] = 90
	nilai[2] = 75

	fmt.Println(nilai)      // [80 90 75]
	fmt.Println(len(nilai)) // 3

	// [3]int dan [4]int adalah tipe berbeda.
	hari := [3]string{"Senin", "Selasa", "Rabu"}
	fmt.Println(hari[1])
}`,
          out: "[80 90 75]\n3\nSelasa"
        },
        {
          t: "note",
          kind: "info",
          title: "Array jarang dipakai langsung",
          html: "Di kode aplikasi, slice jauh lebih umum. Array tetap penting karena menjadi fondasi slice dan berguna untuk buffer berukuran tetap."
        },
        { t: "h2", text: "Slice: daftar yang bisa tumbuh" },
        {
          t: "code",
          file: "slice.go",
          code: `package main

import "fmt"

func main() {
	buah := []string{"apel", "jeruk"}
	fmt.Println(len(buah), cap(buah)) // 2 2

	buah = append(buah, "mangga")
	fmt.Println(len(buah), cap(buah)) // 3 4

	// Slicing: [awal:akhir], akhir tidak ikut.
	duaPertama := buah[:2]
	fmt.Println(duaPertama) // [apel jeruk]

	// make: panjang 3, kapasitas 5.
	skor := make([]int, 3, 5)
	fmt.Println(skor, len(skor), cap(skor)) // [0 0 0] 3 5
}`,
          out: "2 2\n3 4\n[apel jeruk]\n[0 0 0] 3 5"
        },
        {
          t: "p",
          html: "<strong>len</strong> adalah jumlah elemen yang terlihat. <strong>cap</strong> adalah kapasitas memori yang sudah dialokasikan. Saat append melebihi kapasitas, Go membuat array baru dan menyalin isinya."
        },
        {
          t: "note",
          kind: "warning",
          title: "Slice adalah referensi ke array",
          html: "Dua slice bisa berbagi array di belakangnya. Mengubah elemen pada satu slice dapat terlihat di slice lain. Gunakan <code>copy</code> jika butuh salinan independen: <code>salinan := make([]int, len(asli)); copy(salinan, asli)</code>."
        },
        { t: "h2", text: "Map: data key-value" },
        {
          t: "code",
          file: "map.go",
          code: `package main

import "fmt"

func main() {
	stok := map[string]int{
		"apel":  10,
		"jeruk": 8,
	}

	stok["mangga"] = 5
	stok["apel"] = 7

	// Comma-ok: bedakan "tidak ada" dari "nilainya 0".
	if qty, ada := stok["mangga"]; ada {
		fmt.Println("stok mangga:", qty)
	}

	delete(stok, "jeruk")
	fmt.Println(stok) // map[apel:7 mangga:5]
	fmt.Println(len(stok))
}`,
          out: "stok mangga: 5\nmap[apel:7 mangga:5]\n2"
        },
        {
          t: "note",
          kind: "warning",
          title: "Map harus diinisialisasi sebelum diisi",
          html: "Menulis ke map nil akan panic. Gunakan <code>make(map[string]int)</code> atau literal. Membaca dari map yang belum ada aman: hasilnya zero value."
        },
        {
          t: "code",
          file: "map-make.go",
          code: `package main

import "fmt"

func main() {
	// Nilai map yang benar.
	var nilai = make(map[string]float64)
	nilai["Budi"] = 88.5
	nilai["Sari"] = 92

	for nama, n := range nilai {
		fmt.Printf("%s: %.1f\\n", nama, n)
	}
}`
        },
        {
          t: "order",
          prompt: "Susun kode untuk membuat map, menambah data, lalu membaca nilai dengan aman.",
          correct: [
            "stok := make(map[string]int)",
            "stok[\"apel\"] = 10",
            "qty, ok := stok[\"apel\"]",
            "if ok {",
            "    fmt.Println(qty)",
            "}"
          ],
          explain: "Map harus dibuat dulu dengan make. Comma-ok (qty, ok) membedakan key yang ada dari key yang tidak ada."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa yang terjadi jika menulis ke map nil?",
              options: [
                "Nilai diabaikan",
                "Program panic",
                "Map otomatis dibuat",
                "Kompiler menolak dengan error biasa"
              ],
              answer: 1,
              explain: "Map nil tidak memiliki memori untuk menyimpan data. Menulis ke dalamnya menyebabkan runtime panic. Inisialisasi dengan make atau literal."
            },
            {
              q: "Apa hasil append pada slice berkapasitas penuh?",
              options: [
                "Selalu error",
                "Go mengalokasikan array baru dan menyalin elemen",
                "Elemen pertama dihapus",
                "Kapasitas tetap sama selamanya"
              ],
              answer: 1,
              explain: "Jika kapasitas tidak cukup, append membuat backing array baru (biasanya dengan kapasitas lebih besar), lalu menyalin elemen lama."
            },
            {
              q: "Potongan [1:3] pada slice berisi apa?",
              options: [
                "Elemen indeks 1, 2, dan 3",
                "Elemen indeks 1 dan 2",
                "Elemen indeks 0 sampai 3",
                "Seluruh elemen"
              ],
              answer: 1,
              explain: "Batas akhir eksklusif. [1:3] mengambil indeks 1 dan 2 saja."
            }
          ]
        }
      ]
    },

    {
      id: "struct",
      module: "struktur",
      order: 9,
      title: "Struct & Method",
      subtitle: "Gabungkan data terkait menjadi satu tipe yang bermakna.",
      duration: 13,
      level: "Pemula",
      goals: [
        "Mendefinisikan struct dan membuat instance",
        "Menambahkan method dengan value atau pointer receiver",
        "Memakai embedding untuk komposisi"
      ],
      blocks: [
        {
          t: "lead",
          html: "Slice berisi banyak nilai dengan tipe sama. Tetapi sering kali kita butuh satu entitas dengan beberapa atribut berbeda: nama, umur, dan jurusan. Di sinilah <strong>struct</strong> berperan."
        },
        { t: "h2", text: "Mendefinisikan dan membuat struct" },
        {
          t: "code",
          file: "struct.go",
          code: `package main

import "fmt"

type Mahasiswa struct {
	Nama    string
	Umur    int
	Jurusan string
}

func main() {
	// Literal dengan nama field (disarankan).
	mhs := Mahasiswa{
		Nama:    "Budi",
		Umur:    21,
		Jurusan: "Informatika",
	}

	// Zero value: semua field berisi nilai bawaan.
	var kosong Mahasiswa
	fmt.Println(mhs)
	fmt.Println(kosong)
}`,
          out: "{Budi 21 Informatika}\n{ 0 }"
        },
        {
          t: "p",
          html: "Struct adalah tipe nilai. Saat kamu menyalinnya, seluruh isinya ikut tersalin. Field diawali huruf kapital agar bisa diakses dari package lain."
        },
        { t: "h2", text: "Method: fungsi milik tipe" },
        {
          t: "code",
          file: "method.go",
          code: `package main

import "fmt"

type Mahasiswa struct {
	Nama string
	Umur int
}

// Value receiver: bekerja pada salinan.
func (m Mahasiswa) Perkenalan() string {
	return fmt.Sprintf("Halo, saya %s (%d tahun)", m.Nama, m.Umur)
}

// Pointer receiver: bisa mengubah nilai asli.
func (m *Mahasiswa) TambahUmur() {
	m.Umur++
}

func main() {
	m := Mahasiswa{Nama: "Sari", Umur: 20}
	fmt.Println(m.Perkenalan())

	m.TambahUmur()
	fmt.Println(m.Umur) // 21
}`,
          out: "Halo, saya Sari (20 tahun)\n21"
        },
        {
          t: "note",
          kind: "tip",
          title: "Kapan memakai pointer receiver?",
          html: "Gunakan pointer receiver jika method perlu mengubah data, atau jika struct cukup besar sehingga menyalinnya boros. Konsistenlah: kalau sebagian method memakai pointer, buat semuanya pointer."
        },
        { t: "h2", text: "Embedding: komposisi tanpa warisan" },
        {
          t: "code",
          file: "embed.go",
          code: `package main

import "fmt"

type Orang struct {
	Nama string
}

func (o Orang) Sapa() string {
	return "Halo, " + o.Nama
}

type Dosen struct {
	Orang // embedded, bukan field bernama
	NIDN  string
}

func main() {
	d := Dosen{
		Orang: Orang{Nama: "Pak Rudi"},
		NIDN:  "12345",
	}
	fmt.Println(d.Sapa()) // method dipromosikan
	fmt.Println(d.Nama)   // field dipromosikan
}`,
          out: "Halo, Pak Rudi\nPak Rudi"
        },
        {
          t: "p",
          html: "Go tidak punya inheritance. Sebagai gantinya, kita menyusun tipe dari tipe lain. Method dan field dari struct yang di-embed otomatis tersedia di struct luar."
        },
        {
          t: "code",
          file: "tag.go",
          code: `package main

import (
	"encoding/json"
	"fmt"
)

type Produk struct {
	ID    int     \`json:"id"\`
	Nama  string  \`json:"nama"\`
	Harga float64 \`json:"harga"\`
}

func main() {
	p := Produk{ID: 1, Nama: "Kopi", Harga: 25000}
	data, _ := json.Marshal(p)
	fmt.Println(string(data))
}`,
          out: "{\"id\":1,\"nama\":\"Kopi\",\"harga\":25000}"
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa perbedaan value receiver dan pointer receiver?",
              options: [
                "Value receiver lebih cepat selalu",
                "Pointer receiver bisa mengubah nilai asli",
                "Value receiver hanya untuk string",
                "Tidak ada perbedaan"
              ],
              answer: 1,
              explain: "Value receiver bekerja pada salinan, sedangkan pointer receiver memegang alamat nilai asli sehingga perubahan terlihat oleh pemanggil."
            },
            {
              q: "Apakah Go mendukung pewarisan class?",
              options: [
                "Ya, dengan extends",
                "Tidak, Go memakai komposisi dan embedding",
                "Hanya lewat interface",
                "Hanya untuk struct exported"
              ],
              answer: 1,
              explain: "Go tidak memiliki inheritance. Embedding memberi promosi field/method, tetapi bukan hubungan parent-child seperti OOP klasik."
            },
            {
              q: "Apa fungsi tag `json:\"nama\"`?",
              options: [
                "Mengubah tipe field",
                "Menentukan nama field saat diubah ke/dari JSON",
                "Membuat field privat",
                "Menjalankan validasi otomatis"
              ],
              answer: 1,
              explain: "Tag memberi metadata untuk encoder JSON. Field Nama akan muncul sebagai key \"nama\" pada output JSON."
            }
          ]
        }
      ]
    },

    {
      id: "pointer-error",
      module: "lanjut",
      order: 10,
      title: "Pointer & Error Handling",
      subtitle: "Pahami alamat memori dan tangani kegagalan dengan cara idiomatis Go.",
      duration: 14,
      level: "Menengah",
      goals: [
        "Membaca dan menulis nilai lewat pointer",
        "Membuat serta memeriksa error",
        "Membungkus error agar konteksnya tidak hilang"
      ],
      blocks: [
        {
          t: "lead",
          html: "Dua topik ini sering dianggap maju, padahal keduanya muncul di hampir setiap program Go. Pointer memberi kontrol atas data, sedangkan error membuat kegagalan menjadi bagian eksplisit dari alur program."
        },
        { t: "h2", text: "Pointer dalam 30 detik" },
        {
          t: "p",
          html: "Pointer adalah nilai yang menyimpan <strong>alamat memori</strong>. Operator <code>&</code> mengambil alamat, dan <code>*</code> mengakses nilai di alamat tersebut."
        },
        {
          t: "code",
          file: "pointer.go",
          code: `package main

import "fmt"

func ubah(nilai *int) {
	*nilai = 99
}

func main() {
	n := 10
	alamat := &n

	fmt.Println("nilai:", n)
	fmt.Println("alamat:", alamat)
	fmt.Println("lewat pointer:", *alamat)

	ubah(&n)
	fmt.Println("setelah ubah:", n)
}`,
          out: "nilai: 10\nalamat: 0xc000018030\nlewat pointer: 10\nsetelah ubah: 99"
        },
        {
          t: "p",
          html: "Alamat memori pada output bisa berbeda setiap dijalankan. Yang penting: mengubah <code>*nilai</code> di dalam fungsi mengubah variabel <code>n</code> di pemanggil."
        },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong>Gunakan pointer</strong> saat fungsi perlu mengubah data pemanggil.",
            "<strong>Gunakan pointer</strong> untuk struct besar agar tidak menyalin seluruh isinya.",
            "<strong>Hindari pointer</strong> jika nilai kecil dan tidak perlu diubah. Nilai biasa lebih sederhana.",
            "<strong>Waspadai nil.</strong> Mengakses field atau <code>*p</code> pada pointer nil menyebabkan panic."
          ]
        },
        { t: "h2", text: "Error adalah nilai" },
        {
          t: "code",
          file: "bagi.go",
          code: `package main

import (
	"errors"
	"fmt"
)

var ErrBagiNol = errors.New("pembagi tidak boleh nol")

func bagi(a, b float64) (float64, error) {
	if b == 0 {
		return 0, ErrBagiNol
	}
	return a / b, nil
}

func main() {
	hasil, err := bagi(10, 2)
	if err != nil {
		fmt.Println("gagal:", err)
		return
	}
	fmt.Println("hasil:", hasil)

	_, err = bagi(10, 0)
	if errors.Is(err, ErrBagiNol) {
		fmt.Println("tidak bisa membagi dengan nol")
	}
}`,
          out: "hasil: 5\ntidak bisa membagi dengan nol"
        },
        {
          t: "p",
          html: "Fungsi yang bisa gagal mengembalikan <code>error</code> sebagai nilai terakhir. Nilai <code>nil</code> berarti sukses. Pemanggil wajib memeriksanya — ini membuat kegagalan terlihat jelas di kode."
        },
        { t: "h2", text: "Bungkus error dengan konteks" },
        {
          t: "code",
          file: "wrap.go",
          code: `package main

import (
	"errors"
	"fmt"
)

var ErrTidakDitemukan = errors.New("data tidak ditemukan")

func cari(id int) error {
	if id <= 0 {
		return fmt.Errorf("cari id=%d: %w", id, ErrTidakDitemukan)
	}
	return nil
}

func main() {
	err := cari(0)
	fmt.Println(err)

	if errors.Is(err, ErrTidakDitemukan) {
		fmt.Println("kode bisa menangani kasus ini")
	}
}`,
          out: "cari id=0: data tidak ditemukan\nkode bisa menangani kasus ini"
        },
        {
          t: "p",
          html: "<code>%w</code> membungkus error asal sehingga <code>errors.Is</code> dan <code>errors.As</code> tetap bisa memeriksanya, sementara pesan error mendapat konteks tambahan."
        },
        {
          t: "note",
          kind: "warning",
          title: "panic bukan error handling biasa",
          html: "<code>panic</code> menghentikan alur normal dan sebaiknya dipakai untuk bug fatal atau kondisi yang benar-benar tidak mungkin dipulihkan. Untuk kegagalan yang bisa diperkirakan — file tidak ada, input salah, koneksi putus — gunakan <code>error</code>."
        },
        {
          t: "fill",
          prompt: "Lengkapi pengecekan agar program tidak memakai hasil saat terjadi error.",
          before: "hasil, err := hitung()\nif err ",
          answer: "!=",
          after: " nil {\n    return err\n}",
          placeholder: "operator",
          explain: "Pola idiomatis Go adalah if err != nil. Jika error tidak nil, hentikan atau tangani sebelum memakai hasil."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa arti &n?",
              options: [
                "Nilai n dikali dua",
                "Alamat memori variabel n",
                "Salinan n",
                "Error pada n"
              ],
              answer: 1,
              explain: "Operator & mengambil alamat. Untuk mengakses nilainya kembali, gunakan *pointer."
            },
            {
              q: "Apa arti error bernilai nil?",
              options: [
                "Terjadi error",
                "Tidak ada error / operasi sukses",
                "Program panic",
                "Error belum diperiksa"
              ],
              answer: 1,
              explain: "Dalam konvensi Go, nil berarti tidak ada error. Nilai non-nil menandakan kegagalan."
            },
            {
              q: "Mengapa memakai %w saat membungkus error?",
              options: [
                "Agar pesan lebih pendek",
                "Agar error asal tetap bisa diperiksa dengan errors.Is",
                "Agar program tidak crash",
                "Agar error diabaikan"
              ],
              answer: 1,
              explain: "%w mempertahankan rantai error. errors.Is dapat menelusuri kembali ke error asal meskipun pesannya sudah diberi konteks."
            }
          ]
        }
      ]
    },

    {
      id: "interface",
      module: "lanjut",
      order: 11,
      title: "Interface & Polimorfisme",
      subtitle: "Tulis kode yang bekerja dengan banyak tipe tanpa kehilangan kejelasan.",
      duration: 13,
      level: "Menengah",
      goals: [
        "Mendefinisikan dan mengimplementasikan interface",
        "Memahami implementasi implisit dan interface kosong",
        "Memakai type assertion serta type switch"
      ],
      blocks: [
        {
          t: "lead",
          html: "Interface mendeskripsikan <strong>perilaku</strong>, bukan data. Selama sebuah tipe punya method yang diminta, tipe itu otomatis memenuhi interface — tanpa kata kunci implements."
        },
        { t: "h2", text: "Interface sebagai kontrak" },
        {
          t: "code",
          file: "bangun.go",
          code: `package main

import "fmt"

type Bangun interface {
	Luas() float64
	Nama() string
}

type Persegi struct{ Sisi float64 }
type Lingkaran struct{ JariJari float64 }

func (p Persegi) Luas() float64  { return p.Sisi * p.Sisi }
func (p Persegi) Nama() string   { return "persegi" }

func (l Lingkaran) Luas() float64 { return 3.14 * l.JariJari * l.JariJari }
func (l Lingkaran) Nama() string  { return "lingkaran" }

func cetak(b Bangun) {
	fmt.Printf("%s: %.2f\\n", b.Nama(), b.Luas())
}

func main() {
	cetak(Persegi{Sisi: 4})
	cetak(Lingkaran{JariJari: 5})
}`,
          out: "persegi: 16.00\nlingkaran: 78.50"
        },
        {
          t: "p",
          html: "Tidak ada deklarasi eksplisit bahwa <code>Persegi</code> mengimplementasikan <code>Bangun</code>. Kompiler memeriksanya secara struktural. Ini membuat tipe dan interface bisa dikembangkan tanpa saling terikat."
        },
        { t: "h2", text: "any dan type assertion" },
        {
          t: "code",
          file: "any.go",
          code: `package main

import "fmt"

func main() {
	var data any = "Go"

	// Type assertion dengan comma-ok.
	teks, ok := data.(string)
	fmt.Println(teks, ok)

	angka, ok := data.(int)
	fmt.Println(angka, ok) // 0 false

	// Type switch.
	switch v := data.(type) {
	case string:
		fmt.Println("string dengan panjang", len(v))
	case int:
		fmt.Println("integer:", v)
	default:
		fmt.Println("tipe lain")
	}
}`,
          out: "Go true\n0 false\nstring dengan panjang 2"
        },
        {
          t: "p",
          html: "<code>any</code> adalah alias untuk <code>interface{}</code>, interface kosong yang bisa menampung nilai tipe apa pun. Gunakan seperlunya: terlalu banyak <code>any</code> menghilangkan keuntungan type safety."
        },
        { t: "h2", text: "Interface kecil yang kuat" },
        {
          t: "code",
          file: "stringer.go",
          code: `package main

import "fmt"

type Mahasiswa struct {
	Nama string
	Umur int
}

func (m Mahasiswa) String() string {
	return fmt.Sprintf("%s (%d tahun)", m.Nama, m.Umur)
}

func main() {
	m := Mahasiswa{Nama: "Budi", Umur: 21}
	fmt.Println(m)
}`,
          out: "Budi (21 tahun)"
        },
        {
          t: "p",
          html: "Package <code>fmt</code> memakai interface <code>Stringer</code>: <code>interface { String() string }</code>. Karena <code>Mahasiswa</code> punya method tersebut, <code>Println</code> menampilkannya dengan format kustom."
        },
        {
          t: "note",
          kind: "tip",
          title: "Interface Go biasanya kecil",
          html: "Interface terbaik di Go sering hanya punya satu atau dua method. Contohnya <code>io.Reader</code> (satu method) dan <code>error</code> (satu method). Interface besar lebih sulit dipenuhi dan diuji."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Bagaimana sebuah tipe memenuhi interface di Go?",
              options: [
                "Dengan menulis implements NamaInterface",
                "Dengan memiliki semua method yang diminta interface",
                "Dengan mewarisi struct lain",
                "Dengan mendaftar ke package fmt"
              ],
              answer: 1,
              explain: "Implementasi bersifat implisit dan struktural. Jika method-nya cocok, tipe otomatis memenuhi interface."
            },
            {
              q: "Apa kegunaan comma-ok pada type assertion?",
              options: [
                "Mengubah tipe secara permanen",
                "Menghindari panic jika tipe tidak cocok",
                "Membuat interface baru",
                "Menjalankan method String"
              ],
              answer: 1,
              explain: "v, ok := x.(T) memberi false alih-alih panic ketika x bukan tipe T. Tanpa comma-ok, assertion yang gagal akan panic."
            },
            {
              q: "Interface kosong any dapat menampung...",
              options: [
                "Hanya string",
                "Hanya angka",
                "Nilai dari tipe apa pun",
                "Hanya struct"
              ],
              answer: 2,
              explain: "Karena tidak mensyaratkan method apa pun, semua tipe memenuhi interface kosong. Konsekuensinya, informasi tipe perlu diperiksa lagi saat digunakan."
            }
          ]
        }
      ]
    },

    {
      id: "package-modul",
      module: "lanjut",
      order: 12,
      title: "Package, Modul & Struktur Proyek",
      subtitle: "Rapikan kode yang tumbuh besar dan manfaatkan standard library.",
      duration: 11,
      level: "Menengah",
      goals: [
        "Memahami package, import, dan identifier exported",
        "Mengelola dependency dengan go.mod",
        "Mengenal struktur proyek dan perintah go yang penting"
      ],
      blocks: [
        {
          t: "lead",
          html: "Program satu file cukup untuk belajar, tetapi proyek nyata perlu pembagian yang jelas. Package membantu mengelompokkan kode, sedangkan modul mengelola versi dependency."
        },
        { t: "h2", text: "Package dan import" },
        {
          t: "code",
          file: "main.go",
          code: `package main

import (
	"fmt"
	"math"
	"strings"
)

func main() {
	nama := strings.ToUpper("gopher")
	akar := math.Sqrt(144)

	fmt.Println(nama)          // GOPHER
	fmt.Println(akar)          // 12
	fmt.Printf("%.2f\\n", math.Pi) // 3.14
}`,
          out: "GOPHER\n12\n3.14"
        },
        {
          t: "p",
          html: "Satu folder biasanya berisi satu package. Nama package tidak harus sama dengan nama folder, tetapi sebaiknya konsisten. Package <code>main</code> istimewa karena menghasilkan program yang bisa dijalankan."
        },
        { t: "h2", text: "Exported vs unexported" },
        {
          t: "code",
          file: "mathutil/mathutil.go",
          code: `package mathutil

// LuasPersegi bisa dipakai dari package lain.
func LuasPersegi(sisi float64) float64 {
	return sisi * sisi
}

// bantu hanya bisa dipakai di dalam package ini.
func bantu() string {
	return "internal"
}

// Versi diekspor karena huruf awal kapital.
const Versi = "1.0.0"`,
          note: "Di Go, kapitalisasi adalah kontrol akses. Huruf awal kapital = exported (publik), huruf kecil = unexported (privat untuk package)."
        },
        {
          t: "p",
          html: "Tidak ada kata kunci <code>public</code> atau <code>private</code>. Cukup huruf pertama identifier. Ini sederhana, tetapi konsekuensinya harus diingat saat mendesain API package."
        },
        { t: "h2", text: "Modul dan go.mod" },
        {
          t: "terminal",
          title: "Terminal",
          lines: [
            { prompt: "$", text: "mkdir catatan && cd catatan" },
            { prompt: "$", text: "go mod init github.com/namamu/catatan" },
            { output: "go: creating new go.mod: module github.com/namamu/catatan" },
            { prompt: "$", text: "go get github.com/spf13/cobra@latest" },
            { output: "go: added github.com/spf13/cobra v1.8.1" }
          ]
        },
        {
          t: "code",
          file: "go.mod",
          code: `module github.com/namamu/catatan

go 1.23

require github.com/spf13/cobra v1.8.1`
        },
        {
          t: "p",
          html: "<code>go.mod</code> mendefinisikan nama modul dan versi dependency. File <code>go.sum</code> menyimpan checksum untuk keamanan. Keduanya sebaiknya ikut disimpan di Git."
        },
        { t: "h2", text: "Struktur proyek yang wajar" },
        {
          t: "code",
          file: "struktur",
          lang: "text",
          code: `catatan/
├── go.mod
├── go.sum
├── main.go
├── internal/
│   ├── tugas/
│   │   ├── tugas.go
│   │   └── tugas_test.go
│   └── penyimpanan/
│       └── file.go
└── README.md`
        },
        {
          t: "p",
          html: "Tidak ada struktur folder wajib di Go. Mulailah sederhana: taruh kode di root selama masih kecil, lalu pecah ke package saat ada batas tanggung jawab yang jelas. Folder <code>internal</code> mencegah package di luar modul mengimpor kode privatmu."
        },
        { t: "h2", text: "Perintah go yang wajib dikenal" },
        {
          t: "table",
          head: ["Perintah", "Kegunaan"],
          rows: [
            ["<code>go run .</code>", "Jalankan program di folder saat ini"],
            ["<code>go build</code>", "Kompilasi menjadi binary"],
            ["<code>go test ./...</code>", "Jalankan semua test"],
            ["<code>go fmt ./...</code>", "Rapikan format semua file"],
            ["<code>go vet ./...</code>", "Cari kesalahan mencurigakan"],
            ["<code>go mod tidy</code>", "Bersihkan dependency yang tidak dipakai"],
            ["<code>go doc fmt.Println</code>", "Lihat dokumentasi dari terminal"]
          ]
        },
        {
          t: "tip",
          title: "Standard library dulu",
          html: "Sebelum memasang package eksternal, cek standard library. HTTP server, JSON, testing, kriptografi, dan banyak lagi sudah tersedia. Go menganjurkan dependency yang sedikit dan terencana."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Apa arti identifier yang diawali huruf kapital?",
              options: [
                "Wajib berupa konstanta",
                "Exported dan bisa diakses dari package lain",
                "Tidak bisa diubah",
                "Hanya berlaku untuk struct"
              ],
              answer: 1,
              explain: "Kapitalisasi menentukan visibilitas. Nama seperti LuasPersegi diekspor; luasPersegi tetap privat di dalam package."
            },
            {
              q: "Apa fungsi go.mod?",
              options: [
                "Menyimpan konfigurasi editor",
                "Mendefinisikan modul dan dependency proyek",
                "Menjalankan test otomatis",
                "Menyimpan binary hasil build"
              ],
              answer: 1,
              explain: "go.mod mencatat nama modul, versi Go, dan dependency. go.sum melengkapi dengan checksum."
            },
            {
              q: "Folder internal berfungsi untuk...",
              options: [
                "Menyimpan file rahasia terenkripsi",
                "Membatasi import hanya dari dalam modul yang sama",
                "Membuat program lebih cepat",
                "Menyimpan hasil build"
              ],
              answer: 1,
              explain: "Package di bawah internal hanya bisa diimpor oleh kode dalam parent modul. Ini membantu menjaga API internal."
            }
          ]
        }
      ]
    },

    {
      id: "proyek-cli",
      module: "lanjut",
      order: 13,
      title: "Proyek Mini: Aplikasi Tugas CLI",
      subtitle: "Gabungkan semua yang sudah dipelajari menjadi program nyata yang bisa dijalankan.",
      duration: 20,
      level: "Menengah",
      goals: [
        "Menggabungkan struct, slice, fungsi, switch, dan error",
        "Membangun loop interaktif dengan input terminal",
        "Menjalankan dan mengembangkan proyek Go pertamamu"
      ],
      blocks: [
        {
          t: "lead",
          html: "Saatnya membangun sesuatu yang utuh: <strong>aplikasi daftar tugas berbasis terminal</strong>. Program ini bisa menambah, menandai selesai, menghapus, dan menampilkan tugas. Semua konsep dari materi sebelumnya akan muncul di sini."
        },
        { t: "h2", text: "Rancangan aplikasi" },
        {
          t: "list",
          style: "feature",
          items: [
            "<strong>Model data:</strong> struct <code>Tugas</code> dengan judul dan status selesai.",
            "<strong>Penyimpanan:</strong> slice <code>[]Tugas</code> di memori.",
            "<strong>Interaksi:</strong> loop menu dengan input dari <code>bufio.Scanner</code>.",
            "<strong>Operasi:</strong> tambah, toggle selesai, hapus, dan keluar."
          ]
        },
        {
          t: "p",
          html: "Kita mulai dari model data. Perhatikan bahwa field <code>Selesai</code> memakai bool, dan struct ini nanti akan disimpan dalam slice."
        },
        {
          t: "code",
          file: "model.go",
          code: `type Tugas struct {
	Judul   string
	Selesai bool
}

func (t Tugas) Status() string {
	if t.Selesai {
		return "[x]"
	}
	return "[ ]"
}`
        },
        { t: "h2", text: "Kode lengkap" },
        {
          t: "p",
          html: "Buat file <code>main.go</code>, salin kode berikut, lalu jalankan dengan <code>go run main.go</code>. Program akan berhenti menunggu inputmu."
        },
        {
          t: "code",
          file: "main.go",
          code: `package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

type Tugas struct {
	Judul   string
	Selesai bool
}

func (t Tugas) Status() string {
	if t.Selesai {
		return "[x]"
	}
	return "[ ]"
}

func tampilkan(tugas []Tugas) {
	fmt.Println("\\n== Daftar Tugas ==")
	if len(tugas) == 0 {
		fmt.Println("Belum ada tugas. Tambahkan satu!")
		return
	}
	for i, t := range tugas {
		fmt.Printf("%d. %s %s\\n", i+1, t.Status(), t.Judul)
	}
}

func bacaNomor(scanner *bufio.Scanner, jumlah int) (int, error) {
	if !scanner.Scan() {
		return 0, fmt.Errorf("input berakhir")
	}
	teks := strings.TrimSpace(scanner.Text())
	n, err := strconv.Atoi(teks)
	if err != nil {
		return 0, fmt.Errorf("nomor tidak valid: %q", teks)
	}
	if n < 1 || n > jumlah {
		return 0, fmt.Errorf("nomor harus antara 1 dan %d", jumlah)
	}
	return n - 1, nil
}

func main() {
	tugas := []Tugas{
		{Judul: "Belajar variabel Go", Selesai: true},
		{Judul: "Latihan perulangan", Selesai: false},
	}
	scanner := bufio.NewScanner(os.Stdin)

	for {
		tampilkan(tugas)
		fmt.Println("\\n1) Tambah  2) Toggle selesai  3) Hapus  4) Keluar")
		fmt.Print("Pilih: ")

		if !scanner.Scan() {
			fmt.Println("\\nSampai jumpa!")
			return
		}
		pilihan := strings.TrimSpace(scanner.Text())

		switch pilihan {
		case "1":
			fmt.Print("Judul tugas: ")
			if !scanner.Scan() {
				return
			}
			judul := strings.TrimSpace(scanner.Text())
			if judul == "" {
				fmt.Println("Judul tidak boleh kosong.")
				continue
			}
			tugas = append(tugas, Tugas{Judul: judul})
			fmt.Println("Tugas ditambahkan.")

		case "2":
			fmt.Print("Nomor tugas: ")
			i, err := bacaNomor(scanner, len(tugas))
			if err != nil {
				fmt.Println("Gagal:", err)
				continue
			}
			tugas[i].Selesai = !tugas[i].Selesai

		case "3":
			fmt.Print("Nomor tugas: ")
			i, err := bacaNomor(scanner, len(tugas))
			if err != nil {
				fmt.Println("Gagal:", err)
				continue
			}
			tugas = append(tugas[:i], tugas[i+1:]...)
			fmt.Println("Tugas dihapus.")

		case "4":
			fmt.Println("Sampai jumpa!")
			return

		default:
			fmt.Println("Pilihan tidak dikenal. Masukkan 1-4.")
		}
	}
}`,
          out: "== Daftar Tugas ==\n1. [x] Belajar variabel Go\n2. [ ] Latihan perulangan\n\n1) Tambah  2) Toggle selesai  3) Hapus  4) Keluar\nPilih: 1\nJudul tugas: Menulis proyek mini\nTugas ditambahkan.\n\n== Daftar Tugas ==\n1. [x] Belajar variabel Go\n2. [ ] Latihan perulangan\n3. [ ] Menulis proyek mini"
        },
        {
          t: "note",
          kind: "info",
          title: "Kenapa memakai helper bacaNomor?",
          html: "Validasi nomor muncul di dua tempat. Dengan memindahkannya ke fungsi, kita menghindari duplikasi dan memusatkan penanganan error. Ini contoh kecil dari prinsip “pecah masalah jadi bagian kecil”."
        },
        { t: "h2", text: "Jalankan proyekmu" },
        {
          t: "terminal",
          title: "Terminal",
          lines: [
            { prompt: "$", text: "mkdir tugas-cli && cd tugas-cli" },
            { prompt: "$", text: "go mod init tugas-cli" },
            { prompt: "$", text: "go run main.go" },
            { output: "== Daftar Tugas ==\n1. [x] Belajar variabel Go\n..." }
          ]
        },
        {
          t: "note",
          kind: "tip",
          title: "Uji dulu kasus aneh",
          html: "Coba masukkan huruf saat diminta nomor, nomor 0, nomor terlalu besar, dan judul kosong. Program yang baik tidak hanya berjalan untuk input yang benar. Perhatikan bagaimana helper <code>bacaNomor</code> menangani kasus tersebut."
        },
        { t: "h2", text: "Ide pengembangan" },
        {
          t: "list",
          style: "numbered",
          items: [
            "Simpan tugas ke file JSON agar tidak hilang saat program ditutup.",
            "Tambahkan deadline dan urutkan berdasarkan tanggal.",
            "Pisahkan kode ke package <code>tugas</code> dan tambahkan unit test.",
            "Buat versi HTTP API dengan package <code>net/http</code>.",
            "Ganti antarmuka terminal dengan CLI flags memakai library eksternal."
          ]
        },
        {
          t: "p",
          html: "Selamat! Kalau kamu sudah memahami seluruh alur proyek ini, kamu telah melewati fondasi penting Go. Berikutnya, jelajahi testing, HTTP, database, dan konkurensi sesuai arah yang kamu minati."
        },
        {
          t: "quiz",
          questions: [
            {
              q: "Mengapa tugas disimpan sebagai []Tugas?",
              options: [
                "Agar setiap tugas punya tipe berbeda",
                "Agar bisa menampung banyak tugas dengan tipe yang sama",
                "Agar tidak perlu struct",
                "Agar input otomatis valid"
              ],
              answer: 1,
              explain: "Slice memungkinkan jumlah tugas bertambah atau berkurang secara dinamis, sementara setiap elemen memiliki struktur Tugas yang sama."
            },
            {
              q: "Apa yang dilakukan append(tugas[:i], tugas[i+1:]...) saat menghapus?",
              options: [
                "Menghapus seluruh slice",
                "Menggabungkan elemen sebelum dan sesudah indeks i",
                "Mengurutkan tugas",
                "Menambahkan tugas baru"
              ],
              answer: 1,
              explain: "Potongan sebelum i dan sesudah i digabung, sehingga elemen pada indeks i terlewat. Ini pola umum menghapus elemen slice."
            },
            {
              q: "Mengapa loop menu memakai for tanpa kondisi?",
              options: [
                "Karena Go tidak punya kondisi",
                "Agar menu terus tampil sampai pengguna memilih keluar",
                "Agar program berjalan lebih cepat",
                "Karena switch membutuhkannya"
              ],
              answer: 1,
              explain: "for { ... } adalah infinite loop yang dihentikan dengan return saat pengguna memilih keluar. Ini pola umum aplikasi interaktif."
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
      prompt: "Cetak tepat satu baris: Halo, Gopher!",
      detail: "Gunakan fmt.Println. Ini latihan memastikan toolchain dan struktur program Go sudah benar.",
      expect: "Halo, Gopher!",
      starter: `package main

import "fmt"

func main() {
	// tulis kode di sini
}`,
      hint: "Panggil fmt.Println dengan string \"Halo, Gopher!\" di dalam func main.",
      solution: `package main

import "fmt"

func main() {
	fmt.Println("Halo, Gopher!")
}`
    },
    {
      id: "lingkaran",
      title: "Luas Lingkaran",
      level: "Mudah",
      topic: "Variabel",
      minutes: 5,
      prompt: "Hitung luas lingkaran berjari-jari 7 memakai math.Pi, lalu cetak dengan 2 desimal: Luas: 153.94",
      detail: "Gunakan fmt.Printf dengan verb %.2f. Import package math.",
      expect: "Luas: 153.94",
      starter: `package main

import (
	"fmt"
	"math"
)

func main() {
	// jariJari := 7.0
	// luas := ...
}`,
      hint: "Rumus luas adalah math.Pi * r * r. Format output: fmt.Printf(\"Luas: %.2f\\n\", luas).",
      solution: `package main

import (
	"fmt"
	"math"
)

func main() {
	jariJari := 7.0
	luas := math.Pi * jariJari * jariJari
	fmt.Printf("Luas: %.2f\\n", luas)
}`
    },
    {
      id: "fizzbuzz",
      title: "FizzBuzz Mini",
      level: "Mudah",
      topic: "Perulangan",
      minutes: 8,
      prompt: "Untuk angka 1 sampai 15: cetak Fizz jika habis dibagi 3, Buzz jika habis dibagi 5, FizzBuzz jika keduanya, selain itu cetak angkanya. Satu output per baris.",
      detail: "Gunakan modulo dan if/else. Perhatikan urutan pengecekan: 15 harus menjadi FizzBuzz, bukan Fizz.",
      expect: "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz",
      starter: `package main

import "fmt"

func main() {
	for i := 1; i <= 15; i++ {
		// logika FizzBuzz
	}
}`,
      hint: "Cek i%3 == 0 && i%5 == 0 terlebih dahulu, baru i%3 == 0, lalu i%5 == 0.",
      solution: `package main

import "fmt"

func main() {
	for i := 1; i <= 15; i++ {
		if i%3 == 0 && i%5 == 0 {
			fmt.Println("FizzBuzz")
		} else if i%3 == 0 {
			fmt.Println("Fizz")
		} else if i%5 == 0 {
			fmt.Println("Buzz")
		} else {
			fmt.Println(i)
		}
	}
}`
    },
    {
      id: "faktorial",
      title: "Faktorial Rekursif",
      level: "Menengah",
      topic: "Fungsi",
      minutes: 7,
      prompt: "Buat fungsi faktorial(n int) int secara rekursif, lalu cetak hasil faktorial(5) dengan format: 5! = 120",
      detail: "Kasus dasar: faktorial(0) dan faktorial(1) bernilai 1. Rekursi memanggil dirinya dengan n-1.",
      expect: "5! = 120",
      starter: `package main

import "fmt"

func faktorial(n int) int {
	// lengkapi
	return 0
}

func main() {
	fmt.Printf("5! = %d\\n", faktorial(5))
}`,
      hint: "if n <= 1 { return 1 }; return n * faktorial(n-1).",
      solution: `package main

import "fmt"

func faktorial(n int) int {
	if n <= 1 {
		return 1
	}
	return n * faktorial(n-1)
}

func main() {
	fmt.Println("5! =", faktorial(5))
}`
    },
    {
      id: "balik-kata",
      title: "Balik Kata",
      level: "Menengah",
      topic: "String",
      minutes: 8,
      prompt: "Balik string \"golang\" lalu cetak hasilnya: gnalog",
      detail: "Konversi string ke []rune agar aman untuk karakter Unicode, tukar posisi dari ujung, lalu konversi kembali ke string.",
      expect: "gnalog",
      starter: `package main

import "fmt"

func balik(s string) string {
	// lengkapi
	return s
}

func main() {
	fmt.Println(balik("golang"))
}`,
      hint: "r := []rune(s); for i, j := 0, len(r)-1; i < j; i, j = i+1, j-1 { r[i], r[j] = r[j], r[i] }; return string(r).",
      solution: `package main

import "fmt"

func balik(s string) string {
	r := []rune(s)
	for i, j := 0, len(r)-1; i < j; i, j = i+1, j-1 {
		r[i], r[j] = r[j], r[i]
	}
	return string(r)
}

func main() {
	fmt.Println(balik("golang"))
}`
    },
    {
      id: "rata-rata",
      title: "Rata-rata Nilai",
      level: "Menengah",
      topic: "Slice",
      minutes: 8,
      prompt: "Hitung rata-rata dari []int{80, 90, 75, 100} dan cetak: Rata-rata: 86.25",
      detail: "Buat fungsi rataRata(nilai []int) float64. Ingat konversi ke float64 sebelum pembagian.",
      expect: "Rata-rata: 86.25",
      starter: `package main

import "fmt"

func rataRata(nilai []int) float64 {
	// lengkapi
	return 0
}

func main() {
	nilai := []int{80, 90, 75, 100}
	fmt.Printf("Rata-rata: %.2f\\n", rataRata(nilai))
}`,
      hint: "Jumlahkan semua nilai, lalu bagi dengan float64(len(nilai)).",
      solution: `package main

import "fmt"

func rataRata(nilai []int) float64 {
	total := 0
	for _, n := range nilai {
		total += n
	}
	return float64(total) / float64(len(nilai))
}

func main() {
	nilai := []int{80, 90, 75, 100}
	fmt.Printf("Rata-rata: %.2f\\n", rataRata(nilai))
}`
    }
  ],

  cheatsheet: [
    {
      id: "struktur-progam",
      icon: "file",
      title: "Struktur Program",
      items: [
        {
          title: "Program minimal",
          code: `package main

import "fmt"

func main() {
	fmt.Println("Halo")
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
          code: `var nama string = "Go"
var umur int
kota := "Bandung"
const pi = 3.14`
        },
        {
          title: "Tipe dasar",
          code: `string  int  float64  bool
byte    rune  int64     uint
complex64  complex128`
        },
        {
          title: "Konversi",
          code: `i := 42
f := float64(i)
s := strconv.Itoa(i)`
        }
      ]
    },
    {
      id: "format",
      icon: "terminal",
      title: "Format & Output",
      items: [
        {
          title: "fmt verbs",
          code: `%d    int
%s    string
%q    string berkutip
%f    float
%.2f  float 2 desimal
%v    nilai apa adanya
%T    tipe data
%p    alamat pointer`
        },
        {
          title: "Cetak",
          code: `fmt.Println("baris baru")
fmt.Printf("%s: %d\\n", nama, umur)
fmt.Print("tanpa baris baru")`
        }
      ]
    },
    {
      id: "alur",
      icon: "flow",
      title: "Alur Kontrol",
      items: [
        {
          title: "if / else",
          code: `if nilai >= 90 {
	fmt.Println("A")
} else if nilai >= 80 {
	fmt.Println("B")
} else {
	fmt.Println("C")
}`
        },
        {
          title: "switch",
          code: `switch hari {
case "Sabtu", "Minggu":
	fmt.Println("Libur")
default:
	fmt.Println("Kerja")
}`
        },
        {
          title: "for",
          code: `for i := 0; i < 5; i++ { }

for kondisi { }

for i, v := range data { }

for { break }`
        }
      ]
    },
    {
      id: "fungsi",
      icon: "function",
      title: "Fungsi",
      items: [
        {
          title: "Dasar & multiple return",
          code: `func tambah(a, b int) int {
	return a + b
}

func bagi(a, b float64) (float64, error) {
	if b == 0 {
		return 0, errors.New("nol")
	}
	return a / b, nil
}`
        },
        {
          title: "Variadic & closure",
          code: `func jumlah(n ...int) int { }

func counter() func() int {
	n := 0
	return func() int { n++; return n }
}`
        },
        {
          title: "defer",
          code: `defer file.Close()
defer fmt.Println("terakhir")`
        }
      ]
    },
    {
      id: "koleksi",
      icon: "layers",
      title: "Array, Slice, Map",
      items: [
        {
          title: "Slice",
          code: `s := []int{1, 2, 3}
s = append(s, 4)
n := len(s)
c := cap(s)
sub := s[1:3]
make([]int, 3, 5)`
        },
        {
          title: "Map",
          code: `m := map[string]int{"a": 1}
m["b"] = 2
v, ok := m["a"]
delete(m, "b")
for k, v := range m { }`
        },
        {
          title: "Salin slice",
          code: `salin := make([]int, len(asli))
copy(salin, asli)`
        }
      ]
    },
    {
      id: "struct",
      icon: "box",
      title: "Struct & Method",
      items: [
        {
          title: "Struct",
          code: `type Mahasiswa struct {
	Nama string
	Umur int
}

m := Mahasiswa{Nama: "Budi", Umur: 21}
fmt.Println(m.Nama)`
        },
        {
          title: "Method",
          code: `func (m Mahasiswa) Sapa() string {
	return "Halo " + m.Nama
}

func (m *Mahasiswa) TambahUmur() {
	m.Umur++
}`
        },
        {
          title: "Embedding",
          code: `type Dosen struct {
	Orang
	NIDN string
}`
        }
      ]
    },
    {
      id: "pointer-error",
      icon: "alert",
      title: "Pointer & Error",
      items: [
        {
          title: "Pointer",
          code: `n := 10
p := &n      // alamat
fmt.Println(*p) // 10
*p = 20      // ubah n`
        },
        {
          title: "Error",
          code: `var ErrNol = errors.New("nol")

if err != nil {
	return fmt.Errorf("konteks: %w", err)
}

if errors.Is(err, ErrNol) { }`
        }
      ]
    },
    {
      id: "interface",
      icon: "plug",
      title: "Interface",
      items: [
        {
          title: "Definisi & implementasi",
          code: `type Bangun interface {
	Luas() float64
}

type Persegi struct{ Sisi float64 }

func (p Persegi) Luas() float64 {
	return p.Sisi * p.Sisi
}`
        },
        {
          title: "any & assertion",
          code: `var x any = "Go"
s, ok := x.(string)

switch v := x.(type) {
case string: fmt.Println(v)
case int:    fmt.Println(v)
}`
        }
      ]
    },
    {
      id: "perintah",
      icon: "command",
      title: "Perintah Go",
      items: [
        {
          title: "Harian",
          code: `go run .
go build
go test ./...
go fmt ./...
go vet ./...`
        },
        {
          title: "Modul",
          code: `go mod init nama-modul
go get package@versi
go mod tidy
go list -m all`
        }
      ]
    }
  ]
};
