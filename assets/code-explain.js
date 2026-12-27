/* ==========================================================================
   Anhar Lab — penjelasan kode per baris (Go & Java)
   Dipakai oleh halaman materi GopherLab dan JavaLab.

   API:
     AnharLabExplain.highlightLines(highlightFn, code, lang) -> [html per baris]
     AnharLabExplain.build(block, lang)                      -> [{text, related} | null]
     AnharLabExplain.rich(text)                              -> HTML aman dengan `code`
   ========================================================================== */
(() => {
  "use strict";

  const GO_PACKAGES = {
    fmt: "berisi fungsi mencetak & memformat teks, seperti `fmt.Println` dan `fmt.Printf`",
    strings: "berisi fungsi teks: `TrimSpace`, `ToUpper`, `Split`, `Contains`, dan lainnya",
    strconv: "mengubah teks menjadi angka (`Atoi`) atau angka menjadi teks (`Itoa`)",
    bufio: "membaca input secara buffered, misalnya lewat `bufio.Scanner` atau `bufio.Reader`",
    os: "berinteraksi dengan sistem operasi, misalnya `os.Stdin`, `os.Args`, atau file",
    errors: "membuat dan memeriksa error: `errors.New`, `errors.Is`, `errors.As`",
    math: "berisi fungsi matematika seperti `math.Sqrt`, `math.Pi`, `math.Max`",
    sort: "mengurutkan slice dan pencarian dengan `sort.Ints`, `sort.Strings`, `sort.Slice`",
    time: "mengatur waktu, timer, dan format tanggal",
    "encoding/json": "mengubah data Go ke JSON dan sebaliknya (`json.Marshal`, `json.Unmarshal`)"
  };

  const JAVA_IMPORTS = {
    "java.util.Scanner": "class `Scanner` untuk membaca input dari keyboard",
    "java.util.ArrayList": "class `ArrayList`, yaitu daftar dinamis yang bisa bertambah panjang",
    "java.util.Arrays": "class `Arrays` berisi utilitas array seperti `Arrays.toString` dan `Arrays.sort`",
    "java.util.HashMap": "class `HashMap` untuk struktur data key-value",
    "java.util.*": "semua class di package `java.util` (`Scanner`, `ArrayList`, `Arrays`, dan lainnya)"
  };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function rich(text) {
    return esc(text).replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function short(value, max = 84) {
    const text = String(value == null ? "" : value).replace(/\s+/g, " ").trim().replace(/`/g, "'");
    if (text.length <= max) return text;
    return text.slice(0, max - 1).trimEnd() + "…";
  }

  function code(value, max = 84) {
    return "`" + short(value, max) + "`";
  }

  /* ---------- highlight per baris dengan memecah HTML dari highlighter utama ---------- */

  function highlightLines(highlightFn, source, lang = "go") {
    const text = String(source == null ? "" : source);
    if (lang === "text" || lang === "plain") return text.split("\n").map((line) => esc(line));

    const html = highlightFn(text, lang);
    const lines = [];
    const openTags = [];
    let current = "";
    let i = 0;

    while (i < html.length) {
      const ch = html[i];
      if (ch === "<") {
        const end = html.indexOf(">", i);
        if (end === -1) {
          current += html[i++];
          continue;
        }
        const tag = html.slice(i, end + 1);
        if (tag.startsWith("</span")) {
          openTags.pop();
          current += tag;
        } else if (tag.startsWith("<span")) {
          openTags.push(tag);
          current += tag;
        } else {
          current += tag;
        }
        i = end + 1;
      } else if (ch === "\n") {
        current += "</span>".repeat(openTags.length);
        lines.push(current);
        current = openTags.join("");
        i++;
      } else {
        current += ch;
        i++;
      }
    }
    lines.push(current);
    return lines;
  }

  /* ---------- utilitas analisis baris ---------- */

  function isInsideBlockComment(lines, idx) {
    let inside = false;
    for (let i = 0; i < idx; i++) {
      const line = lines[i];
      for (let j = 0; j < line.length; j++) {
        const c = line[j];
        const n = line[j + 1];
        if (!inside && (c === '"' || c === "'" || c === "`")) {
          const q = c;
          j++;
          while (j < line.length) {
            if (line[j] === "\\") j++;
            else if (line[j] === q) break;
            j++;
          }
          continue;
        }
        if (!inside && c === "/" && n === "/") break;
        if (!inside && c === "/" && n === "*") {
          inside = true;
          j++;
        } else if (inside && c === "*" && n === "/") {
          inside = false;
          j++;
        }
      }
    }
    return inside;
  }

  function stripTrailingComment(line) {
    let quote = null;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (quote) {
        if (c === "\\") i++;
        else if (c === quote) quote = null;
        continue;
      }
      if (c === '"' || c === "'" || c === "`") {
        quote = c;
        continue;
      }
      if (c === "/" && line[i + 1] === "/") return line.slice(0, i);
    }
    return line;
  }

  function codeOnly(line) {
    let out = "";
    let quote = null;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      const n = line[i + 1];
      if (quote) {
        if (c === "\\") i++;
        else if (c === quote) quote = null;
        continue;
      }
      if (c === '"' || c === "'" || c === "`") {
        quote = c;
        continue;
      }
      if (c === "/" && n === "/") break;
      out += c;
    }
    return out;
  }

  function countChar(text, ch) {
    let count = 0;
    for (const c of text) if (c === ch) count++;
    return count;
  }

  // Cari baris pembuka blok `{` yang ditutup oleh `}` pada idx.
  function findBlockOpener(lines, idx) {
    let depth = 0;
    for (let j = idx - 1; j >= 0; j--) {
      const clean = codeOnly(lines[j]);
      for (let k = clean.length - 1; k >= 0; k--) {
        if (clean[k] === "}") depth++;
        else if (clean[k] === "{") {
          if (depth === 0) return j;
          depth--;
        }
      }
    }
    return -1;
  }

  // Apakah idx berada di dalam blok yang dibuka oleh baris yang cocok dengan regex?
  // Penting: blok yang sudah ditutup sebelum idx tidak boleh dianggap masih membungkus idx.
  function insideBlockFrom(lines, idx, regex) {
    for (let j = idx - 1; j >= 0; j--) {
      const clean = codeOnly(lines[j]).trim();
      const match = clean.match(regex);
      if (!match) continue;
      let depth = countChar(codeOnly(lines[j]), "{") - countChar(codeOnly(lines[j]), "}");
      if (depth <= 0) continue;
      for (let k = j + 1; k < idx; k++) {
        const c = codeOnly(lines[k]);
        depth += countChar(c, "{") - countChar(c, "}");
        if (depth <= 0) break;
      }
      if (depth > 0) return { index: j, line: lines[j].trim(), match };
    }
    return null;
  }

  function goImportBlock(lines, idx) {
    for (let j = idx - 1; j >= 0; j--) {
      const t = codeOnly(lines[j]).trim();
      if (/^import\s*\($/.test(t)) {
        let closed = false;
        for (let k = j + 1; k < idx; k++) {
          if (/^\)\s*$/.test(codeOnly(lines[k]).trim())) closed = true;
        }
        return closed ? -1 : j;
      }
    }
    return -1;
  }

  function describeVerbs(format, lang) {
    const found = [];
    const re = /%[-+ #0]*[0-9]*(?:\.[0-9]+)?[a-zA-Z%]/g;
    let m;
    while ((m = re.exec(format))) {
      const v = m[0];
      let label = "";
      if (v === "%%") label = "tanda persen";
      else if (v.endsWith("d")) label = "bilangan bulat";
      else if (v.endsWith("s")) label = "teks";
      else if (v.endsWith("q")) label = "teks dengan tanda kutip";
      else if (v.endsWith("f")) label = "bilangan desimal";
      else if (v.endsWith("v")) label = "nilai apa adanya";
      else if (v.endsWith("T")) label = "nama tipe";
      else if (v.endsWith("t") && lang === "go") label = "boolean";
      else if (v.endsWith("w")) label = "error yang dibungkus";
      else if (v.endsWith("n") && lang === "java") label = "pindah baris";
      else if (v.endsWith("c")) label = "karakter";
      if (label) found.push(`\`${v}\` untuk ${label}`);
    }
    const uniq = [...new Set(found)];
    return uniq.length ? "Verb format: " + uniq.slice(0, 5).join(", ") + "." : "";
  }

  function commentExplanation(lines, idx) {
    const raw = lines[idx];
    const t = raw.trim();
    if (isInsideBlockComment(lines, idx)) {
      if (t.includes("*/")) return { text: "Penutup komentar blok `*/`. Setelah ini kode kembali dianggap perintah.", related: [] };
      return { text: "Isi komentar blok. Semua teks di antara `/*` dan `*/` diabaikan oleh kompiler.", related: [] };
    }
    if (t.startsWith("//")) {
      const content = t.replace(/^\/\/\s?/, "").trim();
      if (!content) return { text: "Baris komentar kosong; diabaikan oleh kompiler.", related: [] };
      return { text: `Komentar: ${content} — hanya catatan untuk pembaca, tidak dijalankan program.`, related: [] };
    }
    if (t.startsWith("/*")) {
      if (t.indexOf("*/", 2) !== -1) return { text: "Komentar blok satu baris; diabaikan oleh kompiler.", related: [] };
      return { text: "Awal komentar blok `/*`. Semua teks sampai `*/` diabaikan oleh kompiler.", related: [] };
    }
    return null;
  }

  function describeOpener(line, lang) {
    const t = stripTrailingComment(line || "").trim();
    if (lang === "go") {
      if (/^func\s+main\s*\(/.test(t)) return "fungsi `main`";
      if (/^func\s+/.test(t)) {
        const m = t.match(/^func\s+(?:\([^)]*\)\s*)?(\w+)/);
        return m ? `fungsi \`${m[1]}\`` : "fungsi";
      }
      if (/^for\b/.test(t)) return "perulangan `for`";
      if (/^if\b/.test(t)) return "percabangan `if`";
      if (/^switch\b/.test(t)) return "`switch`";
      if (/^type\s+(\w+)\s+struct/.test(t)) return "definisi struct";
      if (/^type\s+(\w+)\s+interface/.test(t)) return "definisi interface";
      if (/^import\s*\($/.test(t)) return "daftar `import`";
      if (/\{\s*$/.test(t) && /(\[\]|map\[|struct\s*\{|=\s*\{)/.test(t)) return "literal data (slice/map/struct)";
      return "blok kode";
    }
    if (/^class\s+\w+/.test(t) || /public\s+(?:final\s+|abstract\s+)?class\s+\w+/.test(t)) return "class";
    if (/^interface\s+\w+/.test(t)) return "interface";
    if (/static\s+void\s+main\s*\(/.test(t)) return "method `main`";
    if (/^for\b/.test(t)) return "perulangan `for`";
    if (/^while\b/.test(t) || /^do\b/.test(t)) return "perulangan";
    if (/^if\b/.test(t)) return "percabangan `if`";
    if (/^else\b/.test(t)) return "blok `else`";
    if (/^switch\b/.test(t)) return "`switch`";
    if (/^try\b/.test(t)) return "blok `try`";
    if (/^catch\b/.test(t)) return "blok `catch`";
    if (/^case\b.*->\s*\{$/.test(t)) return "blok case switch";
    if (/^default\b.*->\s*\{$/.test(t)) return "blok default switch";
    if (/=\s*switch\s*\(/.test(t)) return "ekspresi switch";
    if (/=\s*\{$/.test(t)) return "literal array/data";
    if (/\([^)]*\)\s*(?:throws [^{]+)?\{$/.test(t)) {
      const mm = t.match(/(\w+)\s*\([^)]*\)\s*(?:throws [^{]+)?\{$/);
      if (mm) return /^[A-Z]/.test(mm[1]) ? `constructor \`${mm[1]}\`` : `method \`${mm[1]}\``;
      return "method/constructor";
    }
    return "blok kode";
  }

  function closingExplanation(lines, idx, lang) {
    const opener = findBlockOpener(lines, idx);
    if (opener < 0) {
      return { text: "Menutup blok atau elemen yang dibuka di baris-baris atasnya.", related: [] };
    }
    const what = describeOpener(lines[opener], lang);
    const extra = what === "fungsi `main`" || what === "method `main`"
      ? " Setelah kurung kurawal ini, program selesai."
      : "";
    const isDeclaration = /^(definisi|literal|daftar|class|interface)/.test(what);
    return {
      text: isDeclaration
        ? `Menutup ${what} yang dibuka di baris ${opener + 1}.`
        : `Menutup ${what} yang dibuka di baris ${opener + 1}. Semua perintah di dalam blok sudah selesai dijalankan.${extra}`,
      related: [opener]
    };
  }

  function genericReturn(value, lang) {
    if (!value) {
      return { text: "Keluar dari fungsi saat ini tanpa membawa nilai. Sisa baris di dalam fungsi tidak dijalankan.", related: [] };
    }
    const parts = value.split(",").map((part) => code(part.trim(), 50)).join(", ");
    return {
      text: `Mengembalikan nilai ${parts} kepada pemanggil fungsi, lalu keluar dari fungsi ini.`,
      related: []
    };
  }

  function explainCondition(t, keyword) {
    const body = t.replace(new RegExp(`^${keyword}\\s+`), "").replace(/\s*\{\s*$/, "").trim();
    const semi = body.lastIndexOf(";");
    if (semi >= 0) {
      const init = body.slice(0, semi).trim();
      const cond = body.slice(semi + 1).trim();
      return `Membuka blok \`${keyword}\` dengan inisialisasi ${code(init, 60)}, lalu memeriksa kondisi ${code(cond.replace(/^\((.*)\)$/, "$1"), 70)}. Blok dijalankan jika kondisi bernilai \`true\`.`;
    }
    const display = body.startsWith("(") && body.endsWith(")") ? body.slice(1, -1).trim() : body;
    return `Membuka blok \`${keyword}\`: periksa kondisi ${code(display, 80)}. Jika bernilai \`true\`, baris-baris di dalam blok dijalankan; jika \`false\`, blok dilewati.`;
  }

  /* ======================================================================
     GO
     ====================================================================== */

  function explainGoLine(lines, idx) {
    const raw = lines[idx];
    const indent = (raw.match(/^\s*/) || [""])[0].length;
    const withComment = raw.trim();
    const comment = commentExplanation(lines, idx);
    if (comment) return comment;

    const t = stripTrailingComment(withComment).trim();
    if (!t) return null;
    let m;

    // package & import
    if ((m = t.match(/^package\s+(\w+)/))) {
      return {
        text: m[1] === "main"
          ? "Menandai file ini sebagai program yang bisa dijalankan. File dengan `package main` harus punya fungsi `main`."
          : `Mendeklarasikan package \`${m[1]}\` sebagai wadah kode yang bisa diimpor package lain.`,
        related: []
      };
    }
    if (/^import\s*\($/.test(t)) {
      return { text: "Membuka daftar `import`. Semua package di dalam kurung akan tersedia di file ini.", related: [] };
    }
    if ((m = t.match(/^import\s+"([^"]+)"$/))) {
      const purpose = GO_PACKAGES[m[1]] || "package dari standard library atau package lain";
      return { text: `Mengimpor package \`${m[1]}\` — ${purpose}. Setelah diimpor, isinya dipanggil dengan nama package, misalnya \`${m[1]}.NamaFungsi\`.`, related: [] };
    }
    const importStart = goImportBlock(lines, idx);
    if (importStart >= 0) {
      if (/^\)\s*$/.test(t)) return { text: "Menutup daftar `import` yang dibuka di baris " + (importStart + 1) + ".", related: [importStart] };
      if ((m = t.match(/^(?:(\w+)\s+)?"([^"]+)"$/))) {
        const alias = m[1] ? ` dengan alias \`${m[1]}\`` : "";
        const purpose = GO_PACKAGES[m[2]] || "package lain";
        return { text: `Mengimpor package \`${m[2]}\`${alias} — ${purpose}.`, related: [importStart] };
      }
    }

    // deklarasi tipe
    if ((m = t.match(/^type\s+(\w+)\s+struct\s*\{$/))) {
      return { text: `Mendefinisikan struct \`${m[1]}\`: cetakan data yang berisi field-field di dalam kurung kurawal. Setiap nilai bertipe \`${m[1]}\` punya field tersebut.`, related: [] };
    }
    if ((m = t.match(/^type\s+(\w+)\s+interface\s*\{$/))) {
      return { text: `Mendefinisikan interface \`${m[1]}\`: kontrak berisi daftar method yang wajib dimiliki tipe lain agar dianggap memenuhi interface ini.`, related: [] };
    }
    if ((m = t.match(/^type\s+(\w+)\s+struct\s*\{\s*(.+?)\s*\}$/))) {
      return { text: `Mendefinisikan struct \`${m[1]}\` dalam satu baris dengan field ${code(m[2], 55)}. Struct adalah cetakan data yang bisa punya beberapa field.`, related: [] };
    }
    if ((m = t.match(/^type\s+(\w+)\s+interface\s*\{\s*(.+?)\s*\}$/))) {
      return { text: `Mendefinisikan interface \`${m[1]}\` dalam satu baris dengan kontrak ${code(m[2], 55)}.`, related: [] };
    }
    const interfaceBlock = insideBlockFrom(lines, idx, /^type\s+(\w+)\s+interface\s*\{$/);
    if (interfaceBlock && (m = t.match(/^([A-Za-z_]\w*)\s*\(([^)]*)\)\s*(.*)$/))) {
      const returns = m[3].trim();
      return {
        text: `Method \`${m[1]}\` pada interface \`${interfaceBlock.match[1]}\`${m[2].trim() ? ` dengan parameter ${code(m[2], 45)}` : " tanpa parameter"}${returns ? ` dan mengembalikan ${code(returns, 35)}` : ""}. Interface hanya menuliskan tanda tangannya; tipe yang memenuhi interface wajib punya method ini.`,
        related: [interfaceBlock.index]
      };
    }
    const structBlock = insideBlockFrom(lines, idx, /^type\s+(\w+)\s+struct\s*\{$/);
    if (structBlock && !/^(func|\})/.test(t)) {
      if (/^[A-Za-z_]\w*$/.test(t)) {
        return {
          text: `Embedded field: menyematkan tipe \`${t}\` langsung ke struct \`${structBlock.match[1]}\`. Field dan method milik \`${t}\` ikut bisa diakses lewat struct ini.`,
          related: [structBlock.index]
        };
      }
      if ((m = t.match(/^([A-Za-z_]\w*)\s+(.+)$/))) {
        return {
          text: `Field \`${m[1]}\` pada struct \`${structBlock.match[1]}\` bertipe ${code(m[2], 50)}. Setiap nilai struct ini punya field tersebut.`,
          related: [structBlock.index]
        };
      }
    }

    // go.mod (bukan kode Go, tetapi ditampilkan di materi)
    if ((m = t.match(/^module\s+(\S+)/))) {
      return { text: `Menentukan nama modul \`${m[1]}\` di \`go.mod\`. Nama ini menjadi awalan import untuk package-package di dalam proyek.`, related: [] };
    }
    if ((m = t.match(/^go\s+(\d+\.\d+(?:\.\d+)?)/))) {
      return { text: `Menandai versi minimal Go yang dibutuhkan proyek ini: \`${m[1]}\`.`, related: [] };
    }
    if ((m = t.match(/^require\s+(.+)$/))) {
      return { text: `Mendeklarasikan dependensi (package pihak ketiga) ${code(m[1], 70)} yang diunduh lewat \`go mod tidy\` / \`go get\`.`, related: [] };
    }
    if ((m = t.match(/^toolchain\s+(.+)$/))) {
      return { text: `Menentukan toolchain Go yang dipakai untuk membangun proyek: \`${m[1]}\`.`, related: [] };
    }

    // fungsi & method
    if (/^func\s+main\s*\(\s*\)\s*\{?$/.test(t)) {
      return { text: "Fungsi `main` adalah pintu masuk program Go. Fungsi ini dipanggil otomatis saat program dijalankan.", related: [] };
    }
    if ((m = t.match(/^func\s+\(([^)]+)\)\s+(\w+)\s*\(([^)]*)\)\s*(.*?)\s*\{?$/))) {
      const receiver = m[1].trim();
      const pointer = receiver.startsWith("*");
      const recvType = receiver.replace(/^\w+\s+/, "").replace(/^\*/, "");
      const returns = m[4].trim();
      return {
        text: `Method \`${m[2]}\` milik tipe \`${recvType}\` (${pointer ? "pointer receiver — boleh mengubah nilai asli" : "value receiver — bekerja pada salinan"}). Dipanggil dengan \`obj.${m[2]}(...)\`${returns ? ` dan mengembalikan ${code(returns, 40)}` : ""}.`,
        related: []
      };
    }
    if ((m = t.match(/^func\s+(\w+)\s*\(([^)]*)\)\s*(.*?)\s*\{?$/))) {
      const name = m[1];
      const params = m[2].trim();
      const returns = m[3].trim();
      const variadic = params.includes("...") ? " Parameter variadic (`...`) membuat fungsi menerima jumlah argumen bebas." : "";
      const ret = returns ? ` Mengembalikan ${code(returns, 40)}.` : " Tidak mengembalikan nilai.";
      return {
        text: `Mendefinisikan fungsi \`${name}\`${params ? ` dengan parameter ${code(params, 50)}` : " tanpa parameter"}.${ret}${variadic} Kode di dalam kurung kurawal baru dijalankan saat fungsi dipanggil.`,
        related: []
      };
    }

    // var / const / :=
    if ((m = t.match(/^(var|const)\s+(.+?);?$/))) {
      const keyword = m[1];
      const rest = m[2].trim();
      const keyboard = keyword === "const" ? "konstanta" : "variabel";
      const eq = rest.indexOf("=");
      if (eq >= 0) {
        const lhs = rest.slice(0, eq).trim().replace(/`/g, "'");
        const rhs = rest.slice(eq + 1).trim();
        const parts = lhs.split(/\s+/);
        const explicit = parts.length > 1 && !lhs.includes(",");
        const typeText = explicit ? parts.slice(1).join(" ") : "";
        return {
          text: `Mendeklarasikan ${keyboard} ${code(lhs, 40)} dengan nilai ${code(rhs, 70)}.${typeText ? ` Tipe \`${typeText}\` ditulis eksplisit.` : " Tipenya disimpulkan kompiler dari nilai di sebelah kanan."}${keyword === "const" ? " Nilainya tidak boleh diubah lagi." : ""}`,
          related: []
        };
      }
      const parts = rest.split(/\s+/);
      const names = parts[0];
      const type = parts.slice(1).join(" ");
      return {
        text: `Mendeklarasikan ${keyboard} \`${names}\` bertipe \`${type}\` tanpa nilai awal. Go otomatis memberinya zero value (misalnya \`0\` untuk angka, \`false\` untuk bool, \`""\` untuk string).${keyword === "const" ? " Konstanta harus diberi nilai saat dideklarasikan." : ""}`,
        related: []
      };
    }
    if ((m = t.match(/^([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s*:=\s*(.+)$/))) {
      const rhs = m[2].trim();
      let extra = "";
      if (/^make\(/.test(rhs)) extra = " Fungsi `make` menyiapkan slice, map, atau channel yang siap dipakai.";
      else if (/^append\(/.test(rhs)) extra = " Fungsi `append` menambah elemen ke slice dan mengembalikan slice hasilnya.";
      else if (/^func\b/.test(rhs)) extra = " Di sini dibuat closure (fungsi tanpa nama) yang disimpan dalam variabel.";
      return {
        text: `Membuat variabel baru ${code(m[1], 40)} berisi ${code(rhs, 70)}. Operator \`:=\` mendeklarasikan variabel sekaligus menyimpulkan tipenya dari nilai di sebelah kanan.${extra}`,
        related: []
      };
    }

    // print
    if ((m = t.match(/^fmt\.Println\((.*)\)$/))) {
      const args = m[1].trim();
      return { text: args ? `Mencetak ${code(args, 80)} ke terminal, dipisah spasi, lalu pindah baris (newline).` : "Mencetak baris kosong (pindah baris).", related: [] };
    }
    if ((m = t.match(/^fmt\.Print\((.*)\)$/))) {
      const args = m[1].trim();
      return { text: args ? `Mencetak ${code(args, 80)} ke terminal tanpa pindah baris, sehingga output berikutnya menyambung di baris yang sama.` : "Mencetak tanpa pindah baris.", related: [] };
    }
    if ((m = t.match(/^fmt\.Printf\("((?:\\.|[^"\\])*)"\s*(?:,\s*(.*))?\)$/))) {
      const verbs = describeVerbs(m[1], "go");
      const newline = m[1].includes("\\n") ? " `\\n` di akhir format membuat baris baru." : "";
      return {
        text: `Mencetak dengan format ${code('"' + m[1] + '"', 70)}${m[2] ? ` lalu mengisi formatnya dengan ${code(m[2], 55)}` : ""}. ${verbs}${newline}`.replace(/\s+/g, " ").trim(),
        related: []
      };
    }
    if ((m = t.match(/^fmt\.Sprintf\("((?:\\.|[^"\\])*)"\s*(?:,\s*(.*))?\)$/))) {
      return { text: `Menyusun teks terformat ${code('"' + m[1] + '"', 60)} menjadi string baru (tidak langsung mencetak). Hasilnya biasanya disimpan ke variabel atau dikembalikan dari fungsi.`, related: [] };
    }
    if ((m = t.match(/^fmt\.Sprintf\((.*)\)$/))) {
      return { text: `Menyusun string terformat dari ${code(m[1], 70)} tanpa mencetaknya ke terminal.`, related: [] };
    }

    // if / else
    if (/^if\s+.+\{$/.test(t)) return { text: explainCondition(t, "if"), related: [] };
    if ((m = t.match(/^}\s*else\s+if\s+(.+?)\s*\{$/))) {
      return { text: `Jika kondisi sebelumnya salah, periksa kondisi ${code(m[1], 75)}. Blok ini dijalankan hanya jika kondisi tersebut bernilai \`true\`.` , related: [] };
    }
    if (/^}\s*else\s*\{$/.test(t)) {
      return { text: "Jika semua kondisi `if` / `else if` di atasnya bernilai `false`, jalankan blok `else` ini.", related: [] };
    }

    // switch
    if ((m = t.match(/^switch\s*(.*?)\s*\{$/))) {
      const expr = m[1].trim();
      return {
        text: expr
          ? `Mencocokkan nilai ${code(expr, 60)} dengan setiap \`case\` di bawahnya. Hanya case yang cocok yang dijalankan; Go berhenti otomatis di akhir case.`
          : "`switch` tanpa ekspresi: setiap `case` berisi kondisi boolean, dan case pertama yang bernilai `true` yang dijalankan.",
        related: []
      };
    }
    if ((m = t.match(/^case\s+(.+?):\s*$/))) {
      const sw = insideBlockFrom(lines, idx, /^switch\b/);
      return {
        text: `Case ${code(m[1], 60)}: baris di bawahnya dijalankan jika nilainya cocok dengan \`switch\`${sw ? ` di baris ${sw.index + 1}` : ""}. Go otomatis berhenti di akhir case, jadi tidak perlu \`break\`.`,
        related: sw ? [sw.index] : []
      };
    }
    if (/^default\s*:\s*$/.test(t)) {
      const sw = insideBlockFrom(lines, idx, /^switch\b/);
      return { text: `Case \`default\`: dijalankan jika tidak ada \`case\` yang cocok${sw ? ` dengan switch di baris ${sw.index + 1}` : ""}.`, related: sw ? [sw.index] : [] };
    }
    if (/^fallthrough\s*$/.test(t)) return { text: "`fallthrough` memaksa eksekusi lanjut ke case berikutnya walaupun case itu tidak cocok. Jarang dipakai.", related: [] };

    // for
    if ((m = t.match(/^for\s+(.+?)\s*:=\s*range\s+(.+?)\s*\{$/))) {
      const vars = m[1].split(",").map((v) => v.trim());
      let names;
      if (vars.length > 1) {
        const key = vars[0] === "_" ? "indeks diabaikan dengan `_`" : `\`${vars[0]}\` mendapat indeks (mulai 0)`;
        const value = vars[1] === "_" ? "nilai elemen diabaikan dengan `_`" : `\`${vars[1]}\` mendapat salinan nilai elemen`;
        names = `${key} dan ${value}`;
      } else {
        names = `\`${vars[0]}\` mendapat indeks elemen (mulai 0)`;
      }
      return { text: `Mengulang setiap elemen ${code(m[2], 55)} dengan \`range\`. Di tiap putaran, ${names}.`, related: [] };
    }
    if ((m = t.match(/^for\s+(.+?);\s*(.+?);\s*(.+?)\s*\{$/))) {
      return {
        text: `For klasik dengan tiga bagian: inisialisasi ${code(m[1], 40)} (sekali di awal), kondisi ${code(m[2], 50)} (diperiksa sebelum tiap putaran), dan ${code(m[3], 40)} (dijalankan setelah tiap putaran). Loop berhenti saat kondisi bernilai \`false\`.`,
        related: []
      };
    }
    if (/^for\s*\{\s*$/.test(t)) {
      return { text: "Infinite loop: blok diulang terus-menerus. Harus ada `break` atau `return` di dalamnya agar program tidak berjalan selamanya.", related: [] };
    }
    if ((m = t.match(/^for\s+(.+?)\s*\{$/))) {
      return { text: `Loop gaya \`while\`: blok diulang selama kondisi ${code(m[1], 65)} bernilai \`true\`. Kondisi diperiksa sebelum setiap putaran.`, related: [] };
    }
    if (/^break\b/.test(t)) return { text: "`break` menghentikan loop (atau `switch`) terdekat dan melanjutkan eksekusi ke baris setelah blok tersebut.", related: [] };
    if (/^continue\b/.test(t)) return { text: "`continue` melewati sisa perintah pada putaran ini dan langsung lanjut ke putaran berikutnya.", related: [] };
    if ((m = t.match(/^defer\s+(.+)$/))) {
      return { text: `Menunda eksekusi ${code(m[1], 65)} sampai fungsi di sekitarnya selesai. Jika ada beberapa \`defer\`, urutan jalannya terbalik (LIFO).`, related: [] };
    }
    if ((m = t.match(/^go\s+(.+)$/))) {
      return { text: `Menjalankan ${code(m[1], 65)} di goroutine baru, sehingga berjalan bersamaan dengan fungsi utama.`, related: [] };
    }
    if ((m = t.match(/^return\b\s*(.*)$/))) return genericReturn(m[1].trim(), "go");

    // delete / panic / recover
    if ((m = t.match(/^delete\(([^,]+),\s*(.+)\)$/))) {
      return { text: `Menghapus key ${code(m[2], 45)} dari map ${code(m[1], 40)}. Jika key tidak ada, tidak terjadi apa-apa.`, related: [] };
    }
    if (/^panic\(/.test(t)) return { text: "`panic` menghentikan alur normal program dan mencetak pesan kesalahan. Dipakai untuk kondisi darurat yang tidak seharusnya terjadi.", related: [] };
    if (/^recover\(\)/.test(t)) return { text: "`recover()` menangkap panic yang sedang terjadi. Biasanya dipanggil di dalam `defer` agar program tidak berhenti total.", related: [] };

    // label
    if ((m = t.match(/^([A-Za-z_]\w*):$/))) {
      return { text: `Label \`${m[1]}\`: penanda posisi di kode. Label dipakai bersama \`break ${m[1]}\` atau \`continue ${m[1]}\` untuk mengatur perulangan bersarang.`, related: [] };
    }

    // field / elemen literal
    if ((m = t.match(/^([A-Z]\w*)\s*:\s*(.+?),?$/))) {
      return { text: `Mengisi field \`${m[1]}\` dengan nilai ${code(m[2].replace(/,$/, ""), 60)} pada struct literal.`, related: [] };
    }
    if ((m = t.match(/^("(?:\\.|[^"\\])*"|-?\d+)\s*:\s*(.+?),?$/))) {
      return { text: `Pasangan key-value pada map literal: key ${code(m[1], 35)} bernilai ${code(m[2].replace(/,$/, ""), 55)}.`, related: [] };
    }
    if (/^\{.*\},?$/.test(t)) {
      return { text: `Membuat satu elemen baru (struct literal) ${code(t.replace(/,$/, ""), 75)} untuk slice atau array di atasnya.`, related: [] };
    }

    // assignment & increment
    if ((m = t.match(/^\*([A-Za-z_][\w.]*)\s*=\s*(.+)$/))) {
      return { text: `Mengubah nilai di alamat memori yang ditunjuk pointer \`${m[1]}\` menjadi ${code(m[2], 60)}. Tanda \`*\` berarti mengakses nilai yang ditunjuk (dereference), bukan variabel pointer-nya.`, related: [] };
    }
    if ((m = t.match(/^([A-Za-z_]\w*\[[^\]]+\])\s*(=|\+=|-=|\*=|\/=|%=)\s*(.+)$/))) {
      const [, lhs, op, rhs] = m;
      if (op === "=") return { text: `Mengisi elemen map/array ${code(lhs, 50)} dengan nilai ${code(rhs, 60)}. Jika key pada map belum ada, Go akan menambahkannya.`, related: [] };
      return { text: `Mengubah elemen ${code(lhs, 50)} dengan ${code(rhs, 55)} (operator \`${op}\`).`, related: [] };
    }
    if ((m = t.match(/^([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)+)\s*=\s*(.+)$/))) {
      const lhs = m[1].replace(/\s+/g, " ");
      const note = /\b_\b/.test(lhs) ? " Tanda `_` membuang nilai yang tidak dipakai." : "";
      return { text: `Mengisi beberapa variabel sekaligus: ${code(lhs, 40)} mendapat nilai ${code(m[2], 65)} dari kanan sesuai urutan.${note}`, related: [] };
    }
    if ((m = t.match(/^([A-Za-z_][\w.[\]]*)\s*(\+=|-=|\*=|%=|\/=|=)\s*(.+)$/))) {
      const [, lhs, op, rhs] = m;
      if (lhs.includes("[")) {
        return { text: `Mengisi elemen ${code(lhs, 50)} dengan nilai ${code(rhs, 60)}.`, related: [] };
      }
      if (op === "=") {
        if (/^append\(/.test(rhs)) return { text: `Memperbarui \`${lhs}\` dengan hasil \`append\`: menambah elemen ke slice dan menyimpan slice barunya.`, related: [] };
        if (/^make\(/.test(rhs)) return { text: `Mengisi \`${lhs}\` dengan slice/map/channel baru yang dibuat lewat \`make\`.`, related: [] };
        return { text: `Mengubah nilai variabel ${code(lhs, 45)} menjadi ${code(rhs, 65)}. Tanda \`=\` adalah penugasan: hitung kanan dulu, lalu simpan ke kiri.`, related: [] };
      }
      const ops = { "+=": "menambahkan", "-=": "mengurangi", "*=": "mengalikan", "/=": "membagi", "%=": "mengambil sisa bagi" };
      return { text: `\`${op}\` ${ops[op] || "mengubah"} nilai \`${lhs}\` dengan ${code(rhs, 55)}. Bentuk ini singkatan dari \`${lhs} = ${lhs} ${op[0]} ${short(rhs, 40)}\`.`, related: [] };
    }
    if ((m = t.match(/^([A-Za-z_][\w.[\]]*)(\+\+|--)$/))) {
      return { text: `\`${m[2]}\` ${m[2] === "++" ? "menambah 1" : "mengurangi 1"} nilai \`${m[1]}\`. Di Go ini perintah berdiri sendiri, bukan ekspresi.`, related: [] };
    }

    // pemanggilan fungsi / method sebagai perintah
    if ((m = t.match(/^([A-Za-z_][\w.]*)\s*\((.*)\)$/))) {
      const name = m[1];
      const args = m[2].trim();
      if (name.includes(".")) {
        const parts = name.split(".");
        const obj = parts.slice(0, -1).join(".");
        const meth = parts[parts.length - 1];
        return { text: `Memanggil method \`${meth}\` pada \`${obj}\`${args ? ` dengan argumen ${code(args, 55)}` : ""}. Method menjalankan perintah di dalam definisinya${/^(m|t|p|ptr|obj)$/.test(obj) ? " dan bisa mengubah data objek bila receiver-nya pointer" : ""}.`, related: [] };
      }
      const ptrHint = /(^|,)\s*&\w+/.test(args) ? " Tanda `&` mengirim alamat memori variabel, sehingga fungsi dapat mengubah nilai aslinya lewat pointer." : "";
      return { text: `Memanggil fungsi \`${name}\`${args ? ` dengan argumen ${code(args, 55)}` : ""}. Program masuk ke fungsi itu, menjalankan isinya, lalu kembali ke baris ini.${ptrHint}`, related: [] };
    }

    // returning from main / function
    if (/^}$/.test(t) || /^}\s*[,)]*;?$/.test(t)) {
      return closingExplanation(lines, idx, "go");
    }
    if (/^\)\s*$/.test(t)) {
      return { text: "Menutup daftar argumen atau parameter yang dibuka di baris sebelumnya.", related: [] };
    }
    if (/^\/\/\s*$/.test(t) || t === "*") return null;

    // fallback: tetap beri penjelasan yang berguna
    return {
      text: `Baris ini menjalankan perintah ${code(t, 82)}. Perhatikan tanda kurung, titik dua, dan pemanggilan fungsi di sekitarnya.`,
      related: []
    };
  }

  /* ======================================================================
     JAVA
     ====================================================================== */

  function javaTypeRegex() {
    return "(?:var|int|long|short|byte|char|float|double|boolean|String|Integer|Long|Double|Boolean|Character|Scanner|ArrayList(?:<[^>]+>)?|HashMap(?:<[^>]+>)?|List(?:<[^>]+>)?|[A-Z][A-Za-z0-9_]*(?:<[^>]+>)?)(?:\\[\\])*";
  }

  function explainJavaLine(lines, idx) {
    const raw = lines[idx];
    const withComment = raw.trim();
    const comment = commentExplanation(lines, idx);
    if (comment) return comment;

    const t = stripTrailingComment(withComment).trim();
    if (!t) return null;
    let m;

    if ((m = t.match(/^package\s+([\w.]+)\s*;$/))) {
      return { text: `Mendeklarasikan package \`${m[1]}\` sebagai kelompok class ini.`, related: [] };
    }
    if ((m = t.match(/^import\s+(?:static\s+)?([\w.*]+)\s*;$/))) {
      const purpose = JAVA_IMPORTS[m[1]] || `class/package \`${m[1]}\` agar bisa dipakai di file ini`;
      return { text: `Mengimpor ${purpose}. Tanpa import, class tersebut harus ditulis dengan nama package lengkap.`, related: [] };
    }
    if ((m = t.match(/^@(\w+)/))) {
      return { text: `Anotasi \`@${m[1]}\` memberi informasi tambahan ke kompiler.${m[1] === "Override" ? " \`@Override\` memastikan method di bawahnya benar-benar menimpa method dari superclass/interface; jika tidak, kompiler memberi error." : ""}`, related: [] };
    }

    // class & interface
    if ((m = t.match(/^(?:(?:public|private|protected|abstract|final|static)\s+)*class\s+(\w+).*\{$/))) {
      const isPublic = /^public\b/.test(t);
      return {
        text: `Mendefinisikan class \`${m[1]}\`: cetakan untuk membuat object.${isPublic ? ` Karena \`public\`, nama filenya harus \`${m[1]}.java\`.` : ""} Isi class ada di dalam kurung kurawal.`,
        related: []
      };
    }
    if ((m = t.match(/^(?:(?:public|private|protected|abstract)\s+)*interface\s+(\w+).*\{$/))) {
      return { text: `Mendefinisikan interface \`${m[1]}\`: kontrak berisi method yang wajib diimplementasikan class lain.`, related: [] };
    }

    // main
    if (/^(?:public\s+)?(?:static\s+)?void\s+main\s*\(\s*String\s*\[\]\s*\w+\s*\)\s*(?:throws\s+[^{]+)?\{$/.test(t)) {
      return { text: "Method `main` adalah pintu masuk program Java. JVM memanggil method ini pertama kali saat program dijalankan.", related: [] };
    }

    // constructor
    if ((m = t.match(/^(?:(?:public|private|protected)\s+)?(\w+)\s*\(([^)]*)\)\s*(?:throws\s+[^{]+)?\{$/))) {
      const enclosing = insideBlockFrom(lines, idx, /^(?:(?:public|private|protected|abstract|final)\s+)*class\s+(\w+)/);
      if (enclosing && enclosing.match[1] === m[1]) {
        return {
          text: `Constructor class \`${m[1]}\`. Namanya sama dengan class dan tidak punya tipe kembalian. Ia otomatis dijalankan saat object dibuat dengan \`new ${m[1]}(...)\`.`,
          related: [enclosing.index]
        };
      }
    }

    // method
    if ((m = t.match(/^(?:(?:public|private|protected|static|final|synchronized|abstract|native)\s+)*([A-Za-z_$][\w$<>\[\], ?]*)\s+([A-Za-z_$][\w$]*)\s*\(([^)]*)\)\s*(?:throws\s+[^{]+)?\{$/))) {
      const ret = m[1].trim();
      const name = m[2];
      const params = m[3].trim();
      const isStatic = /\bstatic\b/.test(t);
      const retText = ret === "void"
        ? "Tidak mengembalikan nilai (`void`)."
        : `Mengembalikan nilai bertipe \`${ret}\` lewat perintah \`return\`.`;
      return {
        text: `Mendefinisikan method \`${name}\`${isStatic ? " (static, dipanggil lewat nama class)" : ""}${params ? ` dengan parameter ${code(params, 50)}` : " tanpa parameter"}. ${retText} Isinya baru dijalankan saat method dipanggil.`,
        related: []
      };
    }

    // array literal multi-baris: Type[][] nama = {
    if ((m = t.match(new RegExp(`^(?:(?:final|static|public|private|protected)\\s+)*(${javaTypeRegex()})\\s+(\\w+)\\s*=\\s*\\{$`)))) {
      return {
        text: `Mendeklarasikan array \`${m[2]}\` bertipe \`${m[1]}\` dan mulai mengisi elemen-elemennya. Kurung kurawal \`{\` membuka literal array; setiap baris di dalamnya adalah elemen (bisa array lagi untuk array multidimensi).`,
        related: []
      };
    }

    // object creation with declaration: Type var = new Type(...);
    if ((m = t.match(new RegExp(`^(?:(?:final|static|public|private|protected)\\s+)*(${javaTypeRegex()})\\s+(\\w+)\\s*=\\s*new\\s+(\\w+)\\s*\\((.*)\\)\\s*;$`)))) {
      return {
        text: `Membuat object baru dari class \`${m[3]}\` dengan constructor ${code(m[3] + "(" + m[4] + ")", 55)}, lalu menyimpannya di variabel \`${m[2]}\` bertipe \`${m[1]}\`. Constructor menyiapkan field object tersebut.`,
        related: []
      };
    }
    if ((m = t.match(new RegExp(`^(?:(?:final|static|public|private|protected)\\s+)*(${javaTypeRegex()})\\s+(.+?)\\s*;$`)))) {
      const type = m[1];
      const rest = m[2].trim();
      const isFinal = /^final\s/.test(t) || /\bfinal\b/.test(t);
      const eq = rest.indexOf("=");
      if (eq >= 0) {
        const lhs = rest.slice(0, eq).trim();
        const rhs = rest.slice(eq + 1).trim();
        const multi = /,\s*\w+\s*=/.test(rest);
        if (multi) {
          return { text: `Mendeklarasikan beberapa variabel bertipe \`${type}\` sekaligus dalam satu baris: ${code(rest, 65)}. Masing-masing variabel langsung diberi nilai awal.`, related: [] };
        }
        const initText = /^new\s+/.test(rhs) ? ` Object baru dibuat lewat \`new\` dan disimpan di \`${lhs}\`.` : "";
        return {
          text: `Mendeklarasikan variabel \`${lhs}\` bertipe \`${type}\` dan mengisinya dengan ${code(rhs, 65)}.${type === "var" ? " Kata kunci `var` menyuruh kompiler menebak tipe dari nilai di kanan." : ""}${initText}${isFinal ? " Karena `final`, nilainya tidak bisa diubah lagi." : ""}`,
          related: []
        };
      }
      return {
        text: `Mendeklarasikan field/variabel \`${rest}\` bertipe \`${type}\` tanpa nilai awal. Variabel lokal harus diisi dulu sebelum dibaca; field object otomatis bernilai bawaan (0, false, atau null).${isFinal ? " Kata kunci `final` berarti nilainya hanya boleh diisi sekali." : ""}`,
        related: []
      };
    }

    // print
    if ((m = t.match(/^System\.out\.println\((.*)\)\s*;$/))) {
      const args = m[1].trim();
      const concat = /"\s*\+|\+\s*"/.test(args) ? " Tanda `+` menyambung teks dengan nilai variabel menjadi satu string." : "";
      return { text: args ? `Mencetak ${code(args, 80)} ke layar, lalu pindah baris (newline).${concat}` : "Mencetak baris kosong.", related: [] };
    }
    if ((m = t.match(/^System\.out\.print\((.*)\)\s*;$/))) {
      return { text: `Mencetak ${code(m[1].trim(), 80)} ke layar tanpa pindah baris, sehingga output berikutnya menyambung.`, related: [] };
    }
    if ((m = t.match(/^System\.out\.printf\("((?:\\.|[^"\\])*)"\s*(?:,\s*(.*))?\)\s*;$/))) {
      const verbs = describeVerbs(m[1], "java");
      return { text: `Mencetak dengan format ${code('"' + m[1] + '"', 65)}${m[2] ? ` memakai nilai ${code(m[2], 55)}` : ""}. ${verbs}`.replace(/\s+/g, " ").trim(), related: [] };
    }

    // if / else
    if ((m = t.match(/^if\s*\(((?:[^()]|\([^()]*\))+)\)\s*(.+?);$/))) {
      const cond = m[1].trim();
      const action = m[2].trim();
      const actionText = /^return\b/.test(action)
        ? `langsung mengembalikan ${code(action.replace(/^return\s*/, ""), 45)}`
        : `langsung menjalankan ${code(action, 55)}`;
      return { text: `If satu baris: jika kondisi ${code(cond, 65)} bernilai \`true\`, ${actionText}; jika \`false\`, baris ini dilewati.` , related: [] };
    }
    if ((m = t.match(/^}\s*else\s+if\s*\(((?:[^()]|\([^()]*\))+)\)\s*(.+?);$/))) {
      return { text: `Jika kondisi sebelumnya salah dan kondisi ${code(m[1].trim(), 65)} bernilai \`true\`, ${/^return\b/.test(m[2].trim()) ? `langsung mengembalikan ${code(m[2].trim().replace(/^return\s*/, ""), 45)}` : `jalankan ${code(m[2].trim(), 55)}`}.`, related: [] };
    }
    if (/^if\s+.+\{$/.test(t)) return { text: explainCondition(t, "if"), related: [] };
    if ((m = t.match(/^}\s*else\s+if\s*\((.+)\)\s*\{$/))) {
      return { text: `Jika kondisi sebelumnya salah, periksa kondisi ${code(m[1], 70)}. Blok ini dijalankan hanya jika bernilai \`true\`.` , related: [] };
    }
    if (/^}\s*else\s*\{$/.test(t) || /^else\s*\{$/.test(t)) {
      return { text: "Jika semua kondisi `if` / `else if` di atasnya bernilai `false`, jalankan blok `else` ini.", related: [] };
    }

    // loops
    if ((m = t.match(/^for\s*\(\s*([\w<>\[\]]+)\s+(\w+)\s*:\s*(.+)\)\s*\{$/))) {
      return { text: `For-each: di setiap putaran, variabel \`${m[2]}\` bertipe \`${m[1]}\` diisi satu elemen dari ${code(m[3], 55)}, mulai dari elemen pertama sampai terakhir.`, related: [] };
    }
    if ((m = t.match(/^for\s*\((.+?);\s*(.+?);\s*(.+?)\)\s*\{$/))) {
      return {
        text: `For klasik dengan tiga bagian: inisialisasi ${code(m[1], 40)} (sekali di awal), kondisi ${code(m[2], 50)} (diperiksa sebelum tiap putaran), dan ${code(m[3], 40)} (dijalankan setelah tiap putaran). Loop berhenti saat kondisi bernilai \`false\`.`,
        related: []
      };
    }
    if (/^while\s*\(.+\)\s*\{$/.test(t)) {
      const cond = t.replace(/^while\s*\(/, "").replace(/\)\s*\{$/, "");
      return { text: `Loop \`while\`: blok diulang selama kondisi ${code(cond, 65)} bernilai \`true\`. Kondisi diperiksa sebelum setiap putaran.`, related: [] };
    }
    if (/^do\s*\{$/.test(t)) {
      return { text: "Awal blok `do-while`. Isi blok dijalankan dulu minimal satu kali, baru kondisinya diperiksa di bagian akhir.", related: [] };
    }
    if ((m = t.match(/^}\s*while\s*\((.+)\)\s*;\s*$/))) {
      const op = findBlockOpener(lines, idx);
      return { text: `Akhir blok \`do-while\`: setelah isi blok dijalankan, periksa kondisi ${code(m[1], 65)}. Jika \`true\`, ulangi blok${op >= 0 ? ` dari baris ${op + 1}` : ""}.`, related: op >= 0 ? [op] : [] };
    }
    if ((m = t.match(new RegExp(`^(?:(?:final|static|public|private|protected)\\s+)*(${javaTypeRegex()})\\s+(\\w+)\\s*=\\s*switch\\s*\\((.+)\\)\\s*\\{$`)))) {
      return { text: `Mendeklarasikan variabel ${code(m[2], 30)} bertipe ${code(m[1], 30)} dan mengisinya dengan hasil ekspresi ${code("switch (" + short(m[3], 40) + ")", 55)}. Setiap cabang case/default di bawah harus menghasilkan nilai; nilai dari cabang yang cocok disimpan ke variabel ini.`, related: [] };
    }
    if ((m = t.match(/^switch\s*\((.+)\)\s*\{$/))) {
      const expr = t.replace(/^switch\s*\(/, "").replace(/\)\s*\{$/, "");
      return { text: `Mencocokkan nilai ${code(expr, 60)} dengan setiap \`case\` di bawahnya. Hanya case yang cocok yang dijalankan; di switch klasik, tambahkan \`break\` agar tidak lanjut ke case berikutnya.`, related: [] };
    }
    if ((m = t.match(/^case\s+(.+?)\s*->\s*(.+?);\s*$/))) {
      return { text: `Case ${code(m[1], 45)} pada switch bentuk panah: langsung menjalankan ${code(m[2], 45)} tanpa perlu \`break\`.` , related: [] };
    }
    if ((m = t.match(/^case\s+(.+?)\s*->\s*\{$/))) {
      return { text: `Case ${code(m[1], 45)} pada switch bentuk panah: jika cocok, jalankan blok di dalam kurung kurawal ini. Tidak perlu \`break\` karena switch panah tidak jatuh ke case berikutnya.`, related: [] };
    }
    if ((m = t.match(/^default\s*->\s*(.+?);\s*$/))) {
      return { text: `Default pada switch bentuk panah: jika tidak ada case yang cocok, jalankan ${code(m[1], 55)}.`, related: [] };
    }
    if (/^default\s*->\s*\{$/.test(t)) {
      return { text: "Default pada switch bentuk panah: jika tidak ada case yang cocok, jalankan blok di dalam kurung kurawal ini.", related: [] };
    }
    if ((m = t.match(/^case\s+(.+?)\s*:\s*$/))) {
      const sw = insideBlockFrom(lines, idx, /^switch\b/);
      return { text: `Case ${code(m[1], 50)}: dijalankan jika nilainya cocok dengan \`switch\`${sw ? ` di baris ${sw.index + 1}` : ""}. Di switch klasik, akhiri dengan \`break\` agar tidak lanjut ke case berikutnya.`, related: sw ? [sw.index] : [] };
    }
    if (/^default\s*:\s*$/.test(t)) {
      const sw = insideBlockFrom(lines, idx, /^switch\b/);
      return { text: `Case \`default\`: dijalankan jika tidak ada case yang cocok${sw ? ` dengan switch di baris ${sw.index + 1}` : ""}.`, related: sw ? [sw.index] : [] };
    }
    if (/^break\b/.test(t)) return { text: "`break` menghentikan `switch` atau loop terdekat, lalu lanjut ke baris setelah blok tersebut.", related: [] };
    if (/^continue\b/.test(t)) return { text: "`continue` melewati sisa perintah pada putaran loop ini dan langsung lanjut ke putaran berikutnya.", related: [] };
    if ((m = t.match(/^return\b\s*(.*?)\s*;?$/))) return genericReturn(m[1].trim(), "java");

    // field / element literal
    if ((m = t.match(/^([A-Za-z_]\w*)\s*:\s*(.+?),?$/))) {
      return { text: `Mengisi field \`${m[1]}\` dengan nilai ${code(m[2].replace(/,$/, ""), 60)} pada array/literal.`, related: [] };
    }
    if (/^\{.*\},?$/.test(t)) {
      return { text: `Satu elemen literal ${code(t.replace(/,$/, ""), 75)} yang menjadi isi array di atasnya.`, related: [] };
    }

    // assignment
    if ((m = t.match(/^([A-Za-z_][\w.[\]]*)\s*(\+=|-=|\*=|%=|\/=|=)\s*(.+?)\s*;$/))) {
      const [, lhs, op, rhs] = m;
      if (lhs.startsWith("this.")) {
        return { text: `Mengisi field \`${lhs}\` milik object saat ini dengan nilai ${code(rhs, 60)}. \`this\` membedakan field object dari parameter/variabel bernama sama.`, related: [] };
      }
      if (lhs.includes(".") || lhs.includes("[")) {
        if (op === "=") return { text: `Mengisi \`${lhs}\` dengan nilai ${code(rhs, 60)}.`, related: [] };
        const ops = { "+=": "menambahkan", "-=": "mengurangi", "*=": "mengalikan", "/=": "membagi", "%=": "mengambil sisa bagi" };
        return { text: `\`${op}\` ${ops[op] || "mengubah"} nilai \`${lhs}\` dengan ${code(rhs, 55)}.`, related: [] };
      }
      if (op === "=") {
        return { text: `Mengubah nilai variabel ${code(lhs, 45)} menjadi ${code(rhs, 65)}. Tanda \`=\` adalah penugasan: hitung kanan dulu, lalu simpan ke kiri.`, related: [] };
      }
      const ops = { "+=": "menambahkan", "-=": "mengurangi", "*=": "mengalikan", "/=": "membagi", "%=": "mengambil sisa bagi" };
      return { text: `\`${op}\` ${ops[op] || "mengubah"} nilai \`${lhs}\` dengan ${code(rhs, 55)}. Bentuk ini singkatan dari \`${lhs} = ${lhs} ${op[0]} ${short(rhs, 40)}\`.`, related: [] };
    }
    if ((m = t.match(/^([A-Za-z_][\w.[\]]*)(\+\+|--)\s*;$/))) {
      return { text: `\`${m[2]}\` ${m[2] === "++" ? "menambah 1" : "mengurangi 1"} nilai \`${m[1]}\`.`, related: [] };
    }

    // method call
    if ((m = t.match(/^([A-Za-z_][\w.]*)\s*\((.*)\)\s*;$/))) {
      const name = m[1];
      const args = m[2].trim();
      if (name.startsWith("this.")) return { text: `Memanggil method \`${name.slice(5)}\` milik object ini${args ? ` dengan argumen ${code(args, 55)}` : ""}.`, related: [] };
      if (name.includes(".")) {
        const parts = name.split(".");
        const obj = parts.slice(0, -1).join(".");
        const meth = parts[parts.length - 1];
        return { text: `Memanggil method \`${meth}\` pada object \`${obj}\`${args ? ` dengan argumen ${code(args, 55)}` : ""}. Method akan menjalankan baris-baris di dalam definisinya.`, related: [] };
      }
      return { text: `Memanggil method \`${name}\`${args ? ` dengan argumen ${code(args, 55)}` : ""} pada object saat ini (method di class yang sama).`, related: [] };
    }

    // closing
    if (/^}$/.test(t) || /^}\s*[,)]*;?$/.test(t)) {
      return closingExplanation(lines, idx, "java");
    }

    return {
      text: `Baris ini menjalankan perintah ${code(t, 82)}. Perhatikan tanda kurung, titik koma, dan pemanggilan method di sekitarnya.`,
      related: []
    };
  }

  /* ======================================================================
     PYTHON
     ====================================================================== */

  const PY_PACKAGES = {
    math: "berisi fungsi matematika seperti sqrt (akar), pi, dan trigonometri",
    random: "membuat angka acak, memilih item acak, atau mengacak urutan",
    datetime: "bekerja dengan tanggal dan waktu (date, datetime, timedelta)",
    os: "berinteraksi dengan sistem operasi, file, dan variabel lingkungan",
    sys: "mengakses informasi dan pengaturan interpreter Python",
    json: "membaca dan menulis data berformat JSON",
    csv: "membaca dan menulis file tabel CSV",
    collections: "menyediakan struktur data tambahan seperti Counter dan defaultdict",
    time: "berhubungan dengan waktu dan jeda (sleep, time)",
    pathlib: "mengelola path file dan folder dengan cara yang rapi"
  };

  const PY_METHODS = {
    append: "menambahkan elemen baru ke akhir list",
    insert: "menyisipkan elemen pada posisi indeks tertentu",
    remove: "menghapus nilai pertama yang cocok dari list",
    pop: "mengambil lalu menghapus elemen dari list/dictionary",
    clear: "mengosongkan isi list/dictionary",
    copy: "membuat salinan dangkal dari list/dictionary",
    sort: "mengurutkan isi list secara langsung",
    reverse: "membalik urutan isi list",
    upper: "mengubah semua huruf menjadi kapital",
    lower: "mengubah semua huruf menjadi kecil",
    strip: "menghapus spasi atau karakter tertentu di awal dan akhir teks",
    lstrip: "menghapus spasi di awal teks",
    rstrip: "menghapus spasi di akhir teks",
    title: "mengubah huruf pertama setiap kata menjadi kapital",
    replace: "mengganti bagian teks dengan teks baru",
    split: "memecah teks menjadi list berdasarkan pemisah",
    join: "menggabungkan isi list menjadi satu teks",
    find: "mencari posisi potongan teks (-1 jika tidak ditemukan)",
    startswith: "mengecek apakah teks diawali potongan tertentu",
    endswith: "mengecek apakah teks diakhiri potongan tertentu",
    format: "memasukkan nilai ke dalam template teks",
    keys: "mengambil semua key dari dictionary",
    values: "mengambil semua value dari dictionary",
    items: "mengambil pasangan key dan value untuk diulang",
    get: "mengambil nilai key dengan aman (ada nilai cadangan jika tidak ada)",
    update: "menambahkan atau mengganti banyak isi dictionary",
    write: "menulis teks ke file",
    read: "membaca seluruh isi file",
    readlines: "membaca file menjadi list baris",
    close: "menutup file",
    randint: "menghasilkan bilangan bulat acak dalam rentang tertentu",
    choice: "memilih satu elemen acak dari list",
    shuffle: "mengacak urutan isi list",
    sqrt: "menghitung akar kuadrat",
    add: "menambahkan elemen ke set atau list",
    getattr: "mengambil atribut dari object"
  };

  function stripPythonComment(line) {
    let quote = null;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (quote) {
        if (c === "\\") i++;
        else if (c === quote) quote = null;
        continue;
      }
      if (c === '"' || c === "'") {
        quote = c;
        continue;
      }
      if (c === "#") return line.slice(0, i);
    }
    return line;
  }

  function explainPythonLine(lines, idx) {
    const raw = lines[idx];
    const tr = raw.trim();
    if (!tr) return null;

    if (tr.startsWith("#")) {
      const content = tr.replace(/^#\s?/, "").trim();
      return {
        text: content
          ? `Komentar: ${content} — hanya catatan untuk pembaca dan diabaikan oleh Python.`
          : "Baris komentar kosong; diabaikan oleh Python.",
        related: []
      };
    }
    if (tr.startsWith('"""') || tr.startsWith("'''")) {
      return {
        text: "String panjang (biasanya docstring). Python menyimpannya sebagai teks penjelas; tidak mencetak apa pun kecuali dipakai di print().",
        related: []
      };
    }

    const t = stripPythonComment(tr).trim();
    if (!t) return null;
    let m;

    // import
    if ((m = t.match(/^import\s+([A-Za-z_][\w.]*)(?:\s+as\s+(\w+))?$/))) {
      const modName = m[1];
      const root = modName.split(".")[0];
      const purpose = PY_PACKAGES[root] || `modul ${code(modName, 35)} dari standard library atau package lain`;
      return {
        text: `Mengimpor modul ${code(modName, 35)}${m[2] ? ` dengan nama panggilan ${code(m[2], 25)}` : ""} — ${purpose}.${m[2] ? ` Setelah ini modul dipanggil dengan nama ${code(m[2], 25)}.` : ` Setelah ini isinya dipanggil dengan awalan ${code(root + ".", 25)}, misalnya ${code(root + ".fungsi()", 35)}.`}`,
        related: []
      };
    }
    if ((m = t.match(/^from\s+([A-Za-z_][\w.]*)\s+import\s+(.+)$/))) {
      const modName = m[1];
      const names = m[2].trim();
      const root = modName.split(".")[0];
      const purpose = PY_PACKAGES[root] || `modul ${code(modName, 35)}`;
      return {
        text: `Mengambil ${code(names, 55)} langsung dari modul ${code(modName, 35)} (${purpose}). Nama yang diimpor bisa langsung dipakai tanpa awalan nama modul.`,
        related: []
      };
    }

    // def / class
    if ((m = t.match(/^def\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*:$/))) {
      const name = m[1];
      const params = m[2].trim();
      let paramText = "tanpa parameter";
      if (params) {
        const hasDefault = params.includes("=");
        const hasVarargs = params.includes("*");
        paramText = `dengan parameter ${code(params, 55)}`;
        if (hasDefault) paramText += " (ada parameter yang punya nilai bawaan)";
        if (hasVarargs) paramText += " (tanda * menampung jumlah argumen bebas)";
      }
      return {
        text: `Mendefinisikan fungsi ${code(name, 30)} ${paramText}. Isi fungsi ditulis menjorok ke dalam 4 spasi dan baru dijalankan saat fungsi dipanggil, misalnya ${code(name + "(...)", 35)}.`,
        related: []
      };
    }
    if ((m = t.match(/^class\s+([A-Za-z_]\w*)(?:\s*\(([^)]*)\))?\s*:$/))) {
      return {
        text: `Mendefinisikan class ${code(m[1], 35)}${m[2] ? ` yang mewarisi ${code(m[2], 30)}` : ""}: cetakan untuk membuat object dengan atribut dan method sendiri.`,
        related: []
      };
    }

    // return / break / continue / pass / raise
    if ((m = t.match(/^return\b\s*(.*)$/))) {
      const value = m[1].trim();
      if (!value) return { text: "Keluar dari fungsi saat ini tanpa membawa nilai (mengembalikan None).", related: [] };
      return {
        text: `Mengembalikan nilai ${code(value, 70)} kepada pemanggil fungsi, lalu langsung keluar dari fungsi ini. Sisa baris di dalam fungsi tidak dijalankan.`,
        related: []
      };
    }
    if (/^break\b/.test(t)) return { text: "Perintah break: langsung menghentikan loop (for/while) terdekat dan keluar dari loop.", related: [] };
    if (/^continue\b/.test(t)) return { text: "Perintah continue: melewati sisa perintah di putaran ini dan langsung lanjut ke putaran berikutnya.", related: [] };
    if (/^pass\b/.test(t)) return { text: "Perintah pass tidak melakukan apa-apa. Dipakai sebagai penanda sementara agar blok kode yang belum selesai tetap valid.", related: [] };
    if ((m = t.match(/^raise\s+(.+)$/))) return { text: `Melempar error ${code(m[1], 65)} secara sengaja. Error ini bisa ditangkap oleh blok try/except di sekitarnya.`, related: [] };

    // if / elif / else
    if ((m = t.match(/^if\s+(.+?)\s*:$/))) {
      const cond = m[1].trim();
      if (cond === '__name__ == "__main__"' || cond === "__name__ == '__main__'") {
        return { text: "Memeriksa apakah file ini dijalankan langsung sebagai program utama (bukan diimpor dari file lain). Kode di dalam blok ini hanya berjalan saat file dijalankan langsung.", related: [] };
      }
      return { text: `Membuka blok ${code("if")}: periksa kondisi ${code(cond, 75)}. Jika hasilnya ${code("True")}, baris-baris yang menjorok di bawahnya dijalankan; jika ${code("False")}, blok dilewati.`, related: [] };
    }
    if ((m = t.match(/^elif\s+(.+?)\s*:$/))) {
      return { text: `Blok ${code("elif")} (else if): hanya diperiksa jika kondisi if/elif sebelumnya ${code("False")}. Jika kondisi ${code(m[1].trim(), 70)} bernilai ${code("True")}, jalankan blok ini.`, related: [] };
    }
    if (/^else\s*:$/.test(t)) {
      return { text: `Blok ${code("else")}: dijalankan jika semua kondisi if/elif sebelumnya bernilai ${code("False")}.`, related: [] };
    }

    // for
    if ((m = t.match(/^for\s+(.+?)\s+in\s+(.+?)\s*:$/))) {
      const vars = m[1].trim().replace(/\s+/g, " ");
      const iterable = m[2].trim();
      if (/^range\s*\(/.test(iterable)) {
        const argsRaw = iterable.replace(/^range\s*\(/, "").replace(/\)$/, "").trim();
        return {
          text: `Mengulang blok di bawahnya untuk setiap angka dari ${code(iterable, 55)}. Variabel ${code(vars, 25)} berisi angka putaran saat ini. Ingat: angka batas akhir range tidak ikut, jadi ${code("range(1, 4)", 30)} menghasilkan 1, 2, 3.`,
          related: []
        };
      }
      if (/^enumerate\s*\(/.test(iterable)) {
        return {
          text: `Mengulang setiap elemen ${code(iterable, 60)} sambil memberi nomor urut. Variabel ${code(vars, 30)} menerima nomor dan nilai elemennya; start=1 membuat penomoran dimulai dari 1.`,
          related: []
        };
      }
      if (/\.items\s*\(\s*\)$/.test(iterable)) {
        return {
          text: `Mengulang setiap pasangan key dan value dari dictionary ${code(iterable.replace(/\.items\s*\(\s*\)$/, ""), 50)}. Variabel ${code(vars, 30)} menerima key dan value pada setiap putaran.`,
          related: []
        };
      }
      return {
        text: `Mengulang setiap elemen di ${code(iterable, 60)}. Di setiap putaran, variabel ${code(vars, 30)} diisi satu elemen, lalu blok yang menjorok di bawahnya dijalankan.`,
        related: []
      };
    }

    // while
    if ((m = t.match(/^while\s+(.+?)\s*:$/))) {
      return { text: `Loop ${code("while")}: blok di bawahnya diulang terus selama kondisi ${code(m[1].trim(), 70)} bernilai ${code("True")}. Pastikan ada perintah di dalam loop yang mengubah variabel kondisi agar tidak berulang selamanya.`, related: [] };
    }

    // try / except / finally
    if (/^try\s*:$/.test(t)) return { text: "Membuka blok try: perintah di dalamnya dicoba dijalankan. Kalau terjadi error, Python akan mencari blok except yang cocok.", related: [] };
    if ((m = t.match(/^except(?:\s+([A-Za-z_][\w.]*(?:\s*\([^)]*\))?)(?:\s+as\s+(\w+))?)?\s*:$/))) {
      const errName = m[1] ? m[1].trim() : "semua error";
      return { text: `Menangkap error ${code(errName, 40)}${m[2] ? ` dan menyimpannya di variabel ${code(m[2], 25)}` : ""}. Kalau error itu terjadi di blok try, program melompat ke sini alih-alih berhenti.`, related: [] };
    }
    if (/^finally\s*:$/.test(t)) return { text: `Blok ${code("finally")} selalu dijalankan setelah try/except selesai, baik terjadi error maupun tidak. Cocok untuk membersihkan sumber daya.`, related: [] };

    // with open
    if ((m = t.match(/^with\s+open\s*\((.+?)\)\s+as\s+([A-Za-z_]\w*)\s*:$/))) {
      const args = m[1].trim();
      const fileName = (args.match(/^["']([^"']+)["']/) || [])[1] || args;
      const mode = /["']w["']/.test(args) ? "menulis (mode w, isi lama ditimpa)" : /["']a["']/.test(args) ? "menambah di akhir file (mode a)" : "membaca (mode r)";
      return {
        text: `Membuka file ${code(fileName, 40)} untuk ${mode}, lalu memberi nama ${code(m[2], 25)} di dalam blok. Kata kunci ${code("with")} memastikan file otomatis ditutup setelah blok selesai.`,
        related: []
      };
    }

    // print
    if ((m = t.match(/^print\s*\((.*)\)$/))) {
      const args = m[1].trim();
      if (!args) return { text: "Mencetak baris kosong (pindah baris).", related: [] };
      let extra = "";
      if (/sep\s*=/.test(args)) extra += " Parameter sep mengganti pemisah antar nilai (bawaannya spasi).";
      if (/end\s*=/.test(args)) extra += " Parameter end mengganti akhir baris (bawaannya newline).";
      if (/\bf["']/.test(args)) extra += " Teks diawali f berarti f-string: nilai di dalam kurung kurawal ikut dihitung dan disisipkan.";
      return {
        text: `Mencetak ${code(args, 80)} ke layar. Kalau ada beberapa nilai dipisahkan koma, Python memberi spasi di antaranya lalu pindah baris.${extra}`,
        related: []
      };
    }

    // input langsung dalam assignment
    if ((m = t.match(/^([A-Za-z_]\w*)\s*=\s*int\s*\(\s*input\s*\((.*)\)\s*\)$/))) {
      return { text: `Menampilkan pertanyaan ${code(m[2].trim() || "input", 45)} lalu membaca ketikan pengguna, mengubahnya menjadi bilangan bulat dengan ${code("int()", 20)}, dan menyimpannya ke variabel ${code(m[1], 30)}.`, related: [] };
    }
    if ((m = t.match(/^([A-Za-z_]\w*)\s*=\s*float\s*\(\s*input\s*\((.*)\)\s*\)$/))) {
      return { text: `Menampilkan pertanyaan ${code(m[2].trim() || "input", 45)} lalu membaca ketikan pengguna, mengubahnya menjadi bilangan desimal dengan ${code("float()", 20)}, dan menyimpannya ke variabel ${code(m[1], 30)}.`, related: [] };
    }
    if ((m = t.match(/^([A-Za-z_]\w*)\s*=\s*input\s*\((.*)\)$/))) {
      return { text: `Menampilkan pertanyaan ${code(m[2].trim() || "input", 45)} lalu menunggu pengguna mengetik jawaban. Hasil input selalu berupa teks (str) dan disimpan ke variabel ${code(m[1], 30)}.`, related: [] };
    }

    // del
    if ((m = t.match(/^del\s+(.+)$/))) {
      return { text: `Menghapus ${code(m[1].trim(), 50)} (bisa variabel, elemen list, atau key dictionary). Setelah dihapus, nama/key itu tidak bisa diakses lagi.`, related: [] };
    }

    // augmented assignment
    if ((m = t.match(/^([A-Za-z_][\w.[\]"']*)\s*(\+=|-=|\*=|\/=|%=|\/\/=|\*\*=)\s*(.+)$/))) {
      const ops = { "+=": "menambahkan", "-=": "mengurangi", "*=": "mengalikan", "/=": "membagi", "%=": "mengambil sisa bagi", "//=": "membagi bulat", "**=": "memangkatkan" };
      return { text: `Operator ${code(m[2], 12)} ${ops[m[2]] || "mengubah"} nilai ${code(m[1], 35)} dengan ${code(m[3].trim(), 55)}. Bentuk ini singkatan dari ${code(`${m[1]} = ${m[1]} ${m[2].slice(0, -1)} ${m[3].trim()}`, 60)}.`, related: [] };
    }

    // assignment
    if ((m = t.match(/^([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s*=\s*(.+)$/)) && !/^=/.test(m[2])) {
      const lhs = m[1].replace(/\s+/g, " ");
      const rhs = m[2].trim();
      if (/^input\s*\(/.test(rhs)) {
        return { text: `Membaca ketikan pengguna dengan ${code(rhs, 60)} lalu menyimpannya ke variabel ${code(lhs, 30)} sebagai teks (str).`, related: [] };
      }
      if (/^["']/.test(rhs)) {
        return { text: `Menyimpan teks ${code(rhs, 65)} ke variabel ${code(lhs, 30)}. Teks diapit tanda kutip dan bertipe str.`, related: [] };
      }
      if (/^f["']/.test(rhs)) {
        return { text: `Menyusun teks dengan f-string ${code(rhs, 65)}: nilai di dalam kurung kurawal dihitung dan disisipkan ke teks, lalu hasilnya disimpan ke ${code(lhs, 30)}.`, related: [] };
      }
      if (/^-?\d+(\.\d+)?$/.test(rhs)) {
        return { text: `Menyimpan angka ${code(rhs, 30)} ke variabel ${code(lhs, 30)}. Angka tanpa titik desimal bertipe int; yang memakai titik bertipe float.`, related: [] };
      }
      if (/^\[/.test(rhs)) return { text: `Membuat list ${code(rhs, 65)} dan menyimpannya ke variabel ${code(lhs, 30)}. List bisa berisi banyak nilai dalam urutan tertentu.`, related: [] };
      if (/^\{/.test(rhs)) return { text: `Membuat dictionary ${code(rhs, 65)} berisi pasangan key-value, lalu menyimpannya ke variabel ${code(lhs, 30)}.`, related: [] };
      return { text: `Menyimpan hasil ${code(rhs, 70)} ke variabel ${code(lhs, 30)}. Python menghitung sisi kanan lebih dulu, baru menyimpannya ke variabel di kiri.`, related: [] };
    }

    // assignment ke elemen list/dictionary
    if ((m = t.match(/^([A-Za-z_]\w*\[[^\]]+\](?:\.[A-Za-z_]\w*)*)\s*=\s*(.+)$/))) {
      return { text: `Mengisi elemen ${code(m[1], 45)} dengan nilai ${code(m[2].trim(), 60)}. Untuk dictionary, key baru otomatis ditambahkan; untuk list, indeks harus sudah ada.`, related: [] };
    }

    // method call statement
    if ((m = t.match(/^([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)*)\.([A-Za-z_]\w*)\s*\((.*)\)$/))) {
      const obj = m[1];
      const method = m[2];
      const args = m[3].trim();
      const desc = PY_METHODS[method];
      return {
        text: desc
          ? `Memanggil method ${code(method, 25)} pada ${code(obj, 35)}${args ? ` dengan argumen ${code(args, 50)}` : ""}: ${desc}.`
          : `Memanggil method ${code(method, 25)} pada ${code(obj, 35)}${args ? ` dengan argumen ${code(args, 50)}` : ""}. Method bekerja memakai data milik ${code(obj, 35)}.`,
        related: []
      };
    }

    // pasangan key: value di dalam dictionary literal
    if ((m = t.match(/^("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[A-Za-z_]\w*)\s*:\s*(.+?),?\s*$/))) {
      return { text: `Pasangan key-value pada dictionary: key ${code(m[1], 35)} berisi nilai ${code(m[2].replace(/,$/, ""), 55)}.`, related: [] };
    }
    if (/^[}\])],?$/.test(t)) {
      return { text: `Menutup literal data (kurung kurawal, siku, atau kurung) yang dibuka di baris-baris sebelumnya.`, related: [] };
    }

    // fungsi bawaan / pemanggilan fungsi sebagai perintah
    if ((m = t.match(/^([A-Za-z_]\w*)\s*\((.*)\)$/))) {
      const name = m[1];
      const args = m[2].trim();
      if (name === "input") return { text: `Menampilkan pertanyaan ${code(args || "input", 45)} dan menunggu pengguna mengetik jawaban. Hasil input selalu berupa teks.`, related: [] };
      if (name === "len") return { text: `Menghitung jumlah elemen/karakter dari ${code(args, 50)} dengan fungsi len().`, related: [] };
      if (name === "int" || name === "float" || name === "str") return { text: `Mengubah nilai ${code(args, 50)} menjadi tipe ${code(name, 15)} memakai fungsi ${code(name + "()", 20)}.`, related: [] };
      if (name === "sorted") return { text: `Mengembalikan salinan list ${code(args, 55)} yang sudah diurutkan tanpa mengubah list aslinya.`, related: [] };
      if (name === "range") return { text: `Membuat deret angka ${code("range(" + args + ")", 50)} yang bisa dipakai di loop for. Angka batas akhir tidak ikut.`, related: [] };
      return { text: `Memanggil fungsi ${code(name, 30)}${args ? ` dengan argumen ${code(args, 55)}` : ""}. Program masuk ke fungsi itu, menjalankan isinya, lalu melanjutkan baris berikutnya.`, related: [] };
    }

    // fallback
    return {
      text: `Baris ini menjalankan perintah ${code(t, 82)}. Perhatikan titik dua di akhir blok dan indentasi 4 spasi untuk baris-baris di dalam blok.`,
      related: []
    };
  }

  /* ======================================================================
     API publik
     ====================================================================== */

  function build(block, lang = "go") {
    const source = String(block && block.code != null ? block.code : "");
    const lines = source.split("\n");
    const explain = (block && block.explain) || {};
    const relatedMap = (block && block.related) || {};
    const result = lines.map((raw, idx) => {
      if (!raw.trim()) return null;
      const lineNo = idx + 1;
      const override = explain[lineNo] || explain[String(lineNo)];
      if (override) {
        const relatedRaw = relatedMap[lineNo] || relatedMap[String(lineNo)] || [];
        return { text: override, related: relatedRaw.map((n) => Number(n) - 1).filter((n) => n >= 0 && n < lines.length) };
      }
      let explanation = null;
      try {
        explanation = lang === "python" ? explainPythonLine(lines, idx) : lang === "java" ? explainJavaLine(lines, idx) : explainGoLine(lines, idx);
      } catch (err) {
        explanation = null;
      }
      return explanation || { text: `Baris ini: ${code(raw.trim(), 80)}.`, related: [] };
    });
    return { lines, explanations: result };
  }

  window.AnharLabExplain = { highlightLines, build, rich };
})();
