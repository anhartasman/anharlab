/* ==========================================================================
   JavaLab (Anhar Lab) — application
   ========================================================================== */

(() => {
  "use strict";

  const DATA = window.DATA;
  const LESSONS = [...DATA.lessons].sort((a, b) => a.order - b.order);
  const LESSON_MAP = new Map(LESSONS.map((l) => [l.id, l]));
  const MODULE_MAP = new Map(DATA.modules.map((m) => [m.id, m]));
  const CHALLENGE_MAP = new Map(DATA.challenges.map((c) => [c.id, c]));
  const TOTAL_LESSONS = LESSONS.length;
  const TOTAL_CHALLENGES = DATA.challenges.length;
  const STORAGE_KEY = "javalab.state.v1";
  const MODULE_COLORS = {
    cyan: "var(--brand)",
    mint: "var(--mint)",
    amber: "var(--amber)",
    violet: "var(--violet)"
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const app = $("#app");
  const IS_DESKTOP_RUNTIME = Boolean(window.__ANHARLAB_DESKTOP__);
  const IS_LOCAL_RUNTIME = !IS_DESKTOP_RUNTIME && (["localhost", "127.0.0.1", "::1", "[::1]"].includes(location.hostname) || location.protocol === "file:");

  let currentRoute = null;
  let codeStore = new Map();
  let codeExplain = new Map();
  let codeSeq = 0;
  let fillStore = new Map();
  let orderStore = new Map();
  let tocObserver = null;
  let pendingPlaygroundCode = null;
  let pendingPlaygroundStdin = null;
  let pg = null;

  /* ------------------------------------------------------------------------
     Icons
     ------------------------------------------------------------------------ */

  const ICONS = {
    home: '<path d="M3 10.4 12 3l9 7.4"/><path d="M5.5 9.2V21h13V9.2"/><path d="M9.5 21v-6h5v6"/>',
    setup: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1l-5.8 5.8a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.3-.5-.5-2.3 2.6-2.6Z"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2.4"/><path d="m7 9 3 3-3 3"/><path d="M12.5 15H17"/>',
    presentation: '<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v4M8 21h8M9.5 7.5l4 2.5-4 2.5V7.5Z"/>',
    lab: '<path d="M9 3h6"/><path d="M10 3v6.2L4.6 18.6A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-2.4L14 9.2V3"/><path d="M7.4 15h9.2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/><path d="M8 7h8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z"/>',
    play: '<path d="m9 6 9 6-9 6V6Z"/>',
    copy: '<rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    external: '<path d="M14 4h6v6"/><path d="m20 4-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    warning: '<path d="m12 3 9.5 17h-19L12 3Z"/><path d="M12 9v5M12 17.2v.1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.1"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M8.2 14.7A6 6 0 1 1 15.8 14.7c-.8.6-1.3 1.4-1.3 2.3h-5c0-.9-.5-1.7-1.3-2.3Z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
    variable: '<path d="M8 4c0 4-2 5-4 5 2 0 4 1 4 5M16 4c0 4 2 5 4 5-2 0-4 1-4 5"/>',
    flow: '<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6.5 9v4.5A2.5 2.5 0 0 0 9 16h5"/>',
    function: '<path d="M9 21c-2 0-3-1-3-3V9c0-2 1-3 3-3M6 13h7"/><path d="M13 12h7M16.5 8.5v7"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    box: '<path d="m12 3 9 5v8l-9 5-9-5V8l9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17v.1"/>',
    plug: '<path d="M9 3v6M15 3v6M6 9h12v3a6 6 0 0 1-12 0V9ZM12 18v3"/>',
    command: '<path d="M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6Z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    wand: '<path d="m4 20 11-11M14 3l.8 2.2L17 6l-2.2.8L14 9l-.8-2.2L11 6l2.2-.8L14 3ZM19 12l.6 1.4L21 14l-1.4.6L19 16l-.6-1.4L17 14l1.4-.6L19 12Z"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m16 8-2.3 5.7L8 16l2.3-5.7L16 8Z"/>',
    bolt: '<path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9Z"/>',
    bookOpen: '<path d="M12 6.5C10 4.8 7 4 3 4v15c4 0 7 .8 9 2.5 2-1.7 5-2.5 9-2.5V4c-4 0-7 .8-9 2.5Z"/><path d="M12 6.5V21"/>',
    shield: '<path d="M12 3 20 6v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3Z"/><path d="m9 12 2 2 4-4"/>',
    route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h5a3 3 0 0 0 3-3V8M6 17V8a3 3 0 0 1 3-3h7"/>'
  };

  function icon(name, cls = "") {
    return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;
  }

  function hydrateStaticIcons() {
    $$("[data-icon]").forEach((el) => {
      el.innerHTML = icon(el.dataset.icon);
      el.removeAttribute("data-icon");
    });
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */

  function esc(value = "") {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function slugify(text) {
    return String(text)
      .toLowerCase()
      .replace(/&[a-z]+;/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 50);
  }

  function stripTags(html = "") {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || "";
  }

  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.length > 1 && arr.every((v, i) => v === array[i])) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  }

  function normalizeOutput(text = "") {
    return String(text)
      .replace(/\r\n/g, "\n")
      .replace(/[ \t]+$/gm, "")
      .trim();
  }

  function debounce(fn, wait = 160) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */

  const defaultState = {
    completed: [],
    challenges: [],
    lastLesson: null,
    theme: null
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        completed: Array.isArray(raw.completed) ? raw.completed.filter((id) => LESSON_MAP.has(id)) : [],
        challenges: Array.isArray(raw.challenges) ? raw.challenges.filter((id) => CHALLENGE_MAP.has(id)) : [],
        lastLesson: LESSON_MAP.has(raw.lastLesson) ? raw.lastLesson : null,
        theme: raw.theme === "light" || raw.theme === "dark" ? raw.theme : null
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* private mode / storage penuh */
    }
  }

  function initTheme() {
    const theme = state.theme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.dataset.theme = theme;
    updateThemeButton(theme);
    updateThemeColor(theme);
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    state.theme = next;
    saveState();
    updateThemeButton(next);
    updateThemeColor(next);
  }

  function updateThemeButton(theme) {
    const btn = $("#themeBtn");
    if (!btn) return;
    btn.innerHTML = icon(theme === "dark" ? "sun" : "moon");
    btn.setAttribute("aria-label", theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap");
  }

  function updateThemeColor(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#07111f" : "#f4f8fc");
  }

  function completedCount() {
    return state.completed.length;
  }

  function progressPercent() {
    return Math.round((completedCount() / TOTAL_LESSONS) * 100);
  }

  function isDone(id) {
    return state.completed.includes(id);
  }

  function nextIncomplete() {
    return LESSONS.find((l) => !isDone(l.id)) || LESSONS[0];
  }

  /* ------------------------------------------------------------------------
     Syntax highlighting
     ------------------------------------------------------------------------ */

  const GO_KEYWORDS = new Set([
    "abstract", "assert", "break", "case", "catch", "class", "continue", "default", "do",
    "else", "enum", "extends", "final", "finally", "for", "if", "implements", "import",
    "instanceof", "interface", "native", "new", "package", "private", "protected", "public",
    "record", "return", "static", "super", "switch", "synchronized", "this", "throw", "throws",
    "transient", "try", "var", "void", "volatile", "while", "yield"
  ]);

  const GO_TYPES = new Set(["boolean", "byte", "char", "double", "float", "int", "long", "short"]);

  const GO_BUILTINS = new Set([]);

  const GO_CONSTANTS = new Set(["true", "false", "null"]);

  function highlightCode(code = "", lang = "java") {
    if (lang === "text" || lang === "plain") return esc(code);
    const src = String(code);
    let out = "";
    let i = 0;

    while (i < src.length) {
      const c = src[i];
      const n = src[i + 1];

      // line comment
      if (c === "/" && n === "/") {
        const start = i;
        while (i < src.length && src[i] !== "\n") i++;
        out += `<span class="tk-com">${esc(src.slice(start, i))}</span>`;
        continue;
      }

      // block comment
      if (c === "/" && n === "*") {
        const start = i;
        i += 2;
        while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++;
        i = Math.min(i + 2, src.length);
        out += `<span class="tk-com">${esc(src.slice(start, i))}</span>`;
        continue;
      }

      // text block """ ... """
      if (c === '"' && n === '"' && src[i + 2] === '"') {
        const start = i;
        i += 3;
        while (i < src.length && !(src[i] === '"' && src[i + 1] === '"' && src[i + 2] === '"')) i++;
        i = Math.min(i + 3, src.length);
        out += `<span class="tk-str">${esc(src.slice(start, i))}</span>`;
        continue;
      }

      // annotation
      if (c === "@" && /[A-Za-z]/.test(n || "")) {
        const start = i;
        i++;
        while (i < src.length && /[A-Za-z0-9_]/.test(src[i])) i++;
        out += `<span class="tk-kw">${esc(src.slice(start, i))}</span>`;
        continue;
      }

      // string / char
      if (c === '"' || c === "'") {
        const quote = c;
        const start = i;
        i++;
        while (i < src.length) {
          if (src[i] === "\\") {
            i += 2;
            continue;
          }
          if (src[i] === quote) {
            i++;
            break;
          }
          i++;
        }
        const cls = quote === "'" ? "tk-rune" : "tk-str";
        out += `<span class="${cls}">${esc(src.slice(start, i))}</span>`;
        continue;
      }

      // number
      if (/[0-9]/.test(c)) {
        const start = i;
        while (i < src.length && /[0-9a-zA-Z_.]/.test(src[i])) i++;
        out += `<span class="tk-num">${esc(src.slice(start, i))}</span>`;
        continue;
      }

      // identifier
      if (/[A-Za-z_$]/.test(c)) {
        const start = i;
        while (i < src.length && /[A-Za-z0-9_$]/.test(src[i])) i++;
        const word = src.slice(start, i);
        let rest = i;
        while (rest < src.length && (src[rest] === " " || src[rest] === "\t")) rest++;
        if (GO_KEYWORDS.has(word)) {
          out += `<span class="tk-kw">${word}</span>`;
        } else if (GO_TYPES.has(word)) {
          out += `<span class="tk-typ">${word}</span>`;
        } else if (GO_CONSTANTS.has(word)) {
          out += `<span class="tk-const">${word}</span>`;
        } else if (src[rest] === "(") {
          out += `<span class="tk-fn">${esc(word)}</span>`;
        } else if (/^[A-Z][a-z0-9]/.test(word)) {
          out += `<span class="tk-typ">${esc(word)}</span>`;
        } else {
          out += esc(word);
        }
        continue;
      }

      // punctuation / whitespace
      if ("{}()[],.:;+-*/%&|^!<>=~".includes(c)) {
        const start = i;
        while (i < src.length && "{}()[],.:;+-*/%&|^!<>=~".includes(src[i])) i++;
        out += `<span class="tk-op">${esc(src.slice(start, i))}</span>`;
        continue;
      }

      out += esc(c);
      i++;
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     Sidebar / shell
     ------------------------------------------------------------------------ */

  function renderSidebar() {
    const primary = $("#primaryNav");
    if (primary) {
      const items = [
        { id: "home", label: "Beranda", icon: "home", url: "#/" },
        { id: "setup", label: "Panduan Setup", icon: "setup", url: "#/setup" },
        { id: "playground", label: "Playground", icon: "terminal", url: "#/playground" },
        { id: "latihan", label: "Latihan", icon: "lab", url: "#/latihan", badge: `${Math.max(TOTAL_CHALLENGES - state.challenges.length, 0)}` },
        { id: "cheatsheet", label: "Cheatsheet", icon: "bookOpen", url: "#/cheatsheet" },
        { id: "slides", label: "Mode Slide", icon: "presentation", url: "slides.html" }
      ];
      const activePage = currentRoute?.page || "home";
      primary.innerHTML = items
        .map(
          (item) => `<a class="nav-link ${activePage === item.id ? "active" : ""}" href="${item.url}" ${activePage === item.id ? 'aria-current="page"' : ""}>
            ${icon(item.icon)}
            <span>${item.label}</span>
            ${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ""}
          </a>`
        )
        .join("");
    }

    const nav = $("#moduleNav");
    if (nav) {
      nav.innerHTML = DATA.modules
        .map((mod) => {
          const modLessons = LESSONS.filter((l) => l.module === mod.id);
          const color = MODULE_COLORS[mod.color] || "var(--brand)";
          return `<div class="module-block">
            <div class="module-title">
              <span class="module-dot" style="background:${color};color:${color}"></span>
              <span>${esc(mod.title)}</span>
              <span class="module-no">${mod.no}</span>
            </div>
            ${modLessons
              .map((lesson) => {
                const active = currentRoute?.page === "lesson" && currentRoute.lessonId === lesson.id;
                return `<a class="lesson-nav-link ${active ? "active" : ""} ${isDone(lesson.id) ? "done" : ""}" href="#/lesson/${lesson.id}" data-lesson-nav="${lesson.id}" ${active ? 'aria-current="page"' : ""}>
                  <span class="lesson-nav-num"><span>${String(lesson.order).padStart(2, "0")}</span></span>
                  <span class="lesson-nav-title">${esc(lesson.title)}</span>
                  <span class="lesson-nav-check">${icon("check")}</span>
                </a>`;
              })
              .join("")}
          </div>`;
        })
        .join("");
    }
    updateProgressUI();
  }

  function updateProgressUI() {
    const count = completedCount();
    const pct = progressPercent();

    const sideText = $("#sideProgressText");
    const sideBar = $("#sideProgressBar");
    const sideNote = $("#sideProgressNote");
    if (sideText) sideText.textContent = `${count}/${TOTAL_LESSONS}`;
    if (sideBar) sideBar.style.width = `${pct}%`;
    if (sideNote) {
      sideNote.textContent =
        count === 0
          ? "Mulai dari materi pertama."
          : count === TOTAL_LESSONS
            ? "Semua materi selesai. Luar biasa!"
            : `${TOTAL_LESSONS - count} materi lagi menuju selesai.`;
    }

    const ring = $("#progressRing");
    if (ring) ring.style.setProperty("--p", pct);
    const ringText = $("#progressRingText");
    if (ringText) ringText.textContent = `${pct}%`;
    const topCount = $("#topProgressCount");
    if (topCount) topCount.textContent = `${count}/${TOTAL_LESSONS}`;

    $$("[data-lesson-nav]").forEach((link) => {
      link.classList.toggle("done", isDone(link.dataset.lessonNav));
    });
  }

  function updateBreadcrumb(route) {
    const bc = $("#breadcrumb");
    if (!bc) return;
    let parts = [];
    if (route.page === "home") {
      parts = [{ label: "Beranda", current: true }];
    } else if (route.page === "lesson") {
      const lesson = LESSON_MAP.get(route.lessonId);
      const mod = lesson ? MODULE_MAP.get(lesson.module) : null;
      parts = [
        { label: "Beranda", url: "#/" },
        { label: mod ? mod.title : "Materi" },
        { label: lesson ? lesson.title : "Materi", current: true }
      ];
    } else if (route.page === "playground") {
      parts = [{ label: "Beranda", url: "#/" }, { label: "Playground", current: true }];
    } else if (route.page === "latihan") {
      parts = [{ label: "Beranda", url: "#/" }, { label: "Latihan", current: true }];
    } else if (route.page === "cheatsheet") {
      parts = [{ label: "Beranda", url: "#/" }, { label: "Cheatsheet", current: true }];
    } else if (route.page === "setup") {
      parts = [{ label: "Beranda", url: "#/" }, { label: "Panduan Setup", current: true }];
    } else {
      parts = [{ label: "Beranda", url: "#/" }, { label: "Tidak ditemukan", current: true }];
    }

    bc.innerHTML = parts
      .map((part, index) => {
        const sep = index > 0 ? `<span class="crumb-sep">${icon("chevronDown")}</span>` : "";
        if (part.current) return `${sep}<span class="crumb-current" aria-current="page">${esc(part.label)}</span>`;
        if (!part.url) return `${sep}<span class="crumb-parent">${esc(part.label)}</span>`;
        return `${sep}<a class="crumb-parent" href="${part.url}">${esc(part.label)}</a>`;
      })
      .join("");
    const sepIcon = $(".crumb-sep .icon", bc);
    if (sepIcon) sepIcon.style.transform = "rotate(-90deg)";
  }

  function setDocumentMeta(title, description) {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute("content", description);
  }

  /* ------------------------------------------------------------------------
     Routing
     ------------------------------------------------------------------------ */

  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#\/?/, "");
    const [pathPart, queryPart] = raw.split("?");
    const parts = pathPart.split("/").filter(Boolean).map(decodeURIComponent);
    const query = new URLSearchParams(queryPart || "");

    if (parts.length === 0) return { page: "home", query };
    if (parts[0] === "lesson" && parts[1]) return { page: "lesson", lessonId: parts[1], query };
    if (parts[0] === "playground") return { page: "playground", query };
    if (parts[0] === "latihan") return { page: "latihan", query };
    if (parts[0] === "cheatsheet") return { page: "cheatsheet", query };
    if (parts[0] === "setup") return { page: "setup", query };
    return { page: "notfound", query };
  }

  function handleRoute() {
    currentRoute = parseHash();
    closeSidebar();
    closeSearch();
    if (tocObserver) {
      tocObserver.disconnect();
      tocObserver = null;
    }
    codeStore = new Map();
    codeExplain = new Map();
    fillStore = new Map();
    orderStore = new Map();
    codeSeq = 0;
    pg = null;

    if (currentRoute.page === "home") renderHome();
    else if (currentRoute.page === "lesson" && LESSON_MAP.has(currentRoute.lessonId)) renderLesson(currentRoute.lessonId);
    else if (currentRoute.page === "playground") renderPlayground(currentRoute.query);
    else if (currentRoute.page === "latihan") renderLab();
    else if (currentRoute.page === "cheatsheet") renderCheatsheet();
    else if (currentRoute.page === "setup") renderSetup();
    else renderNotFound();

    updateBreadcrumb(currentRoute);
    renderSidebar();
    updateProgressUI();
    closeSidebar();
    window.scrollTo(0, 0);
    requestAnimationFrame(() => window.scrollTo(0, 0));
    app.focus({ preventScroll: true });
  }

  /* ------------------------------------------------------------------------
     Home
     ------------------------------------------------------------------------ */

  function renderHome() {
    const count = completedCount();
    const pct = progressPercent();
    const resume = state.lastLesson && !isDone(state.lastLesson) ? LESSON_MAP.get(state.lastLesson) : nextIncomplete();
    const resumeIndex = LESSONS.findIndex((l) => l.id === resume.id);
    const resumeLabel = count === 0 ? "Mulai dari nol" : count === TOTAL_LESSONS ? "Ulangi dari awal" : "Lanjutkan belajar";
    const quizCount = LESSONS.reduce(
      (sum, lesson) => sum + lesson.blocks.filter((b) => b.t === "quiz").reduce((n, b) => n + b.questions.length, 0),
      0
    );

    const heroCode = `public class Main {
    public static void main(String[] args) {
        System.out.println("Halo, Java!");
    }
}`;
    const heroOutput = "Halo, Java!";

    app.innerHTML = `<div class="page home">
      <section class="hero">
        <div class="hero-copy">
          <div class="hero-badge"><span class="badge-icon">${icon("spark")}</span> Kursus interaktif · 100% bahasa Indonesia</div>
          <h1>Belajar <span class="gradient-text">Java</span>.<br>Dari nol, sampai <span class="underline-art">bisa.</span></h1>
          <p class="hero-lead">Java dipakai untuk aplikasi Android, sistem perbankan, sampai server perusahaan besar. Di kelas dasar ini kamu belajar dari program pertama sampai class dan object. <strong>${TOTAL_LESSONS} materi bertahap, kuis interaktif, dan playground yang menjalankan Java sungguhan</strong>, tanpa perlu pengalaman coding sebelumnya.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/lesson/${resume.id}">${icon(count > 0 ? "play" : "compass")} ${resumeLabel}</a>
            <a class="btn btn-secondary" href="#/playground">${icon("terminal")} Coba playground</a>
            <a class="btn btn-ghost" href="#/setup">${icon("setup")} Panduan setup</a>
            <a class="btn btn-ghost" href="slides.html">${icon("presentation")} Mode slide</a>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><strong>${TOTAL_LESSONS}</strong><span>Materi</span></div>
            <div class="hero-stat-divider"></div>
            <div class="hero-stat"><strong>${quizCount}</strong><span>Kuis</span></div>
            <div class="hero-stat-divider"></div>
            <div class="hero-stat"><strong>${TOTAL_CHALLENGES}</strong><span>Latihan</span></div>
            <div class="hero-stat-divider"></div>
            <div class="hero-stat"><strong>${pct}%</strong><span>Progresmu</span></div>
          </div>
        </div>

        <div class="hero-visual" aria-hidden="true">
          <div class="hero-glow"></div>
          <div class="hero-ring"></div>
          <div class="code-window">
            <div class="code-window-bar">
              <span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span>
              <span class="code-window-title">Main.java</span>
              <span class="code-window-live">runnable</span>
            </div>
            <pre><code>${highlightCode(heroCode)}</code></pre>
            <div class="code-out"><span class="code-out-label">output</span>${esc(heroOutput)}</div>
          </div>
          <div class="float-chip chip-a"><span class="chip-dot"></span>java Main.java</div>
          <div class="float-chip chip-b"><span class="chip-dot"></span>class &amp; object</div>
          <div class="float-chip chip-c"><span class="chip-dot"></span>JVM</div>
          <svg class="hero-gopher" viewBox="0 0 120 120" fill="none">
            <path d="M44 14c-6 7 6 11 0 19M60 10c-7 8 7 13 0 23M76 14c-6 7 6 11 0 19" stroke="#ffd29a" stroke-width="4" stroke-linecap="round" opacity=".85"/>
            <path d="M22 42h70v26c0 21-15 36-35 36S22 89 22 68V42Z" fill="#f89820"/>
            <path d="M92 50h6c8 0 13 5 13 12s-5 12-13 12h-9" stroke="#f89820" stroke-width="7" stroke-linecap="round"/>
            <rect x="22" y="40" width="70" height="9" rx="4.5" fill="#ffb85c"/>
            <ellipse cx="45" cy="66" rx="5" ry="7" fill="#3a1d05"/>
            <ellipse cx="69" cy="66" rx="5" ry="7" fill="#3a1d05"/>
            <circle cx="46.8" cy="63.6" r="1.9" fill="#fff"/>
            <circle cx="70.8" cy="63.6" r="1.9" fill="#fff"/>
            <path d="M49 80c2.6 3.4 5.4 5 8 5s5.4-1.6 8-5" stroke="#3a1d05" stroke-width="3.6" stroke-linecap="round"/>
            <path d="M14 106h86" stroke="#ffb85c" stroke-width="5" stroke-linecap="round"/>
          </svg>
        </div>
      </section>

      <section class="home-section">
        <div class="section-head">
          <div>
            <div class="eyebrow">Peta perjalanan</div>
            <h2>Empat modul untuk dasar Java yang kuat.</h2>
            <p>Materi disusun berurutan. Setiap materi dilengkapi contoh kode, kuis, dan latihan supaya konsepnya benar-benar dipahami.</p>
          </div>
          ${count > 0 ? `<a class="link-arrow" href="#/lesson/${resume.id}">${count === TOTAL_LESSONS ? "Ulangi materi" : "Lanjut belajar"} ${icon("arrowRight")}</a>` : ""}
        </div>
        <div class="journey-grid">
          ${DATA.modules.map((mod) => moduleCard(mod)).join("")}
        </div>
      </section>

      <section class="home-section">
        <div class="section-head">
          <div>
            <div class="eyebrow">Kenapa Java?</div>
            <h2>Kenapa Java masih banyak dipakai?</h2>
            <p>Java sudah ada sejak 1995 dan sampai sekarang tetap jadi salah satu bahasa yang paling banyak dicari di dunia kerja. Konsep yang kamu pelajari di sini juga terpakai di banyak bahasa lain.</p>
          </div>
        </div>
        <div class="feature-grid">
          <article class="feature-card">
            <div class="feature-icon">${icon("bolt")}</div>
            <h3>Ditulis sekali, jalan di mana saja</h3>
            <p>Kode Java dijalankan oleh JVM. Program yang sama bisa berjalan di Windows, macOS, maupun Linux tanpa diubah.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">${icon("route")}</div>
            <h3>Dipakai di mana-mana</h3>
            <p>Aplikasi Android, sistem bank, toko online, sampai server perusahaan besar banyak yang dibangun dengan Java.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">${icon("shield")}</div>
            <h3>Kesalahan ketahuan lebih awal</h3>
            <p>Setiap variabel punya tipe yang jelas. Banyak kesalahan sudah ditangkap compiler sebelum program sempat dijalankan.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">${icon("box")}</div>
            <h3>Fondasi OOP</h3>
            <p>Java mengajarkan class dan object dengan jelas. Setelah paham Java, belajar C#, Kotlin, atau bahasa lain terasa jauh lebih mudah.</p>
          </article>
        </div>
      </section>

      <section class="playground-banner">
        <div class="pb-copy">
          <div class="eyebrow">Ruang bereksperimen</div>
          <h2>Tulis Java langsung di browser.</h2>
          <p>Edit kode, beri input, jalankan, lalu lihat output asli dari JDK di komputermu. Semua contoh materi bisa dibuka ke playground dengan satu klik.</p>
          <a class="btn btn-mint" href="#/playground">${icon("play")} Buka Playground</a>
        </div>
        <div class="pb-terminal" aria-hidden="true">
          <div class="pb-terminal-bar">
            <span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span>
            <span>java Main.java</span>
          </div>
          <pre><span class="pb-success">$</span> java Main.java
Halo, Java!
<span class="pb-success">$</span> _

<span class="tk-com">// dikompilasi &amp; dijalankan oleh JDK</span></pre>
        </div>
      </section>

      <footer class="home-footer">
        <span class="footer-brand">
<svg viewBox="0 0 48 48" fill="none"><path d="M10 18h24v10c0 7.5-5.4 13-12 13S10 35.5 10 28V18Z" fill="#f89820"/><path d="M34 21h2.5c3 0 5 2 5 4.6s-2 4.6-5 4.6H33" stroke="#f89820" stroke-width="3" stroke-linecap="round"/><path d="M17 7c-2 2.4 2 3.6 0 6M23 5c-2.4 2.8 2.4 4.4 0 8M29 7c-2 2.4 2 3.6 0 6" stroke="#ffb85c" stroke-width="1.8" stroke-linecap="round"/></svg>
          JavaLab
        </span>
        <span>Dibuat untuk belajar. Progres tersimpan di browser ini.</span>
        <span>${TOTAL_LESSONS} materi · ${quizCount} kuis · ${TOTAL_CHALLENGES} latihan</span>
      </footer>
    </div>`;

    setDocumentMeta(
      "JavaLab — Belajar Java Dasar",
      "Kelas Java dasar interaktif berbahasa Indonesia: materi bertahap, kuis, latihan, dan playground Java sungguhan."
    );
  }

  function moduleCard(mod) {
    const lessons = LESSONS.filter((l) => l.module === mod.id);
    const done = lessons.filter((l) => isDone(l.id)).length;
    const pct = Math.round((done / lessons.length) * 100);
    return `<article class="module-card" data-color="${mod.color}">
      <div class="module-card-top">
        <div class="module-number">${mod.no}</div>
        <div>
          <h3>${esc(mod.title)}</h3>
        </div>
      </div>
      <p class="module-card-desc">${esc(mod.desc)}</p>
      <div class="module-lessons">
        ${lessons
          .map(
            (lesson) => `<a class="module-lesson ${isDone(lesson.id) ? "done" : ""}" href="#/lesson/${lesson.id}">
              <span class="mini-num">${String(lesson.order).padStart(2, "0")}</span>
              <span class="mini-title">${esc(lesson.title)}</span>
              <span class="mini-status">${icon(isDone(lesson.id) ? "check" : "arrowRight")}</span>
            </a>`
          )
          .join("")}
      </div>
      <div class="module-card-foot">
        <span class="module-progress-mini">
          <span class="progress-track"><span style="width:${pct}%;background:var(--accent)"></span></span>
          <strong>${done}/${lessons.length}</strong>
        </span>
        <span>${lessons.reduce((n, l) => n + l.duration, 0)} menit</span>
      </div>
    </article>`;
  }

  /* ------------------------------------------------------------------------
     Lesson page
     ------------------------------------------------------------------------ */

  function renderLesson(id) {
    const lesson = LESSON_MAP.get(id);
    const mod = MODULE_MAP.get(lesson.module);
    const index = LESSONS.findIndex((l) => l.id === id);
    const prev = LESSONS[index - 1];
    const next = LESSONS[index + 1];
    const done = isDone(id);

    state.lastLesson = id;
    saveState();

    let h2n = 0;
    const toc = [];
    const blocks = lesson.blocks.map((block) => {
      if (block.t === "h2") {
        h2n++;
        const sectionId = `s-${h2n}-${slugify(block.text)}`;
        toc.push({ id: sectionId, text: block.text });
        return { ...block, _id: sectionId };
      }
      return block;
    });

    app.innerHTML = `<div class="page">
      <div class="lesson-layout">
        <article class="lesson">
          <header class="lesson-head">
            <div class="lesson-kicker">
              <span class="kicker-module">${icon("bookOpen")} ${esc(mod.title)}</span>
              <span class="kicker-meta">${icon("clock")} ${lesson.duration} menit baca</span>
              <span class="kicker-meta">${icon("target")} ${esc(lesson.level)}</span>
            </div>
            <h1>${esc(lesson.title)}</h1>
            <p class="lesson-subtitle">${esc(lesson.subtitle)}</p>
          </header>

          <div class="goals-card">
            <h3>${icon("target")} Setelah materi ini, kamu bisa</h3>
            <ul>${lesson.goals.map((goal) => `<li>${esc(goal)}</li>`).join("")}</ul>
          </div>

          <div class="prose">
            ${blocks.map((block) => renderBlock(block)).join("")}
          </div>

          <section class="lesson-complete ${done ? "done" : ""}" id="lessonComplete">
            <div class="lc-copy">
              <div class="lc-icon">${icon(done ? "check" : "trophy")}</div>
              <div>
                <h3>${done ? "Materi selesai!" : "Sudah paham materinya?"}</h3>
                <p>${done ? "Progresmu tersimpan di browser ini. Lanjut ke materi berikutnya, atau ulangi kapan saja." : "Tandai selesai untuk menyimpan progres. Kamu bisa kembali ke materi ini kapan pun."}</p>
              </div>
            </div>
            ${
              done
                ? next
                  ? `<a class="btn btn-primary btn-sm" href="#/lesson/${next.id}">Materi berikutnya ${icon("arrowRight")}</a>`
                  : `<a class="btn btn-mint btn-sm" href="#/playground">${icon("terminal")} Buka Playground</a>`
                : `<button class="btn btn-primary" id="completeBtn" data-lesson-id="${lesson.id}">${icon("check")} Tandai selesai</button>`
            }
          </section>

          <nav class="lesson-pager" aria-label="Navigasi materi">
            ${
              prev
                ? `<a class="pager-link prev" href="#/lesson/${prev.id}">${icon("arrowLeft")}<span class="pager-copy"><small>Sebelumnya</small><span>${esc(prev.title)}</span></span></a>`
                : `<a class="pager-link prev" href="#/">${icon("arrowLeft")}<span class="pager-copy"><small>Kembali</small><span>Beranda</span></span></a>`
            }
            ${
              next
                ? `<a class="pager-link next" href="#/lesson/${next.id}"><span class="pager-copy"><small>Selanjutnya</small><span>${esc(next.title)}</span></span>${icon("arrowRight")}</a>`
                : `<a class="pager-link next" href="#/latihan"><span class="pager-copy"><small>Langkah berikutnya</small><span>Latihan kode</span></span>${icon("arrowRight")}</a>`
            }
          </nav>
        </article>

        <aside class="lesson-aside">
          <div class="toc">
            <div class="toc-title">${icon("compass")} Di halaman ini</div>
            <nav class="toc-nav">
              ${toc.map((item) => `<a class="toc-link" href="#" data-scroll-target="${item.id}">${esc(item.text)}</a>`).join("") || `<span class="toc-link">Pengenalan</span>`}
            </nav>
          </div>
          <div class="aside-progress">
            <div class="aside-progress-label"><span>Progres kursus</span><strong>${progressPercent()}%</strong></div>
            <div class="progress-track"><span style="width:${progressPercent()}%"></span></div>
            <p>${completedCount()} dari ${TOTAL_LESSONS} materi selesai</p>
          </div>
        </aside>
      </div>
    </div>`;

    setDocumentMeta(
      `${lesson.title} — JavaLab`,
      `${lesson.subtitle} Materi Java dasar interaktif.`
    );
    setupToc(blocks);
  }

  function renderBlock(block) {
    switch (block.t) {
      case "lead":
        return `<p class="lead">${block.html}</p>`;
      case "h2":
        return `<h2 id="${block._id}">${esc(block.text)}</h2>`;
      case "p":
        return `<p>${block.html}</p>`;
      case "h3":
        return `<h3>${esc(block.text)}</h3>`;
      case "list": {
        const tag = block.style === "numbered" ? "ol" : "ul";
        const cls = block.style === "feature" ? " feature-list" : "";
        return `<${tag} class="${cls}">${block.items.map((item) => `<li>${item}</li>`).join("")}</${tag}>`;
      }
      case "note":
      case "tip":
      case "warning": {
        const kind = block.t === "note" ? block.kind || "info" : block.t;
        return `<div class="callout ${kind}">
          ${block.title ? `<strong class="callout-title">${esc(block.title)}</strong>` : ""}
          ${block.html || `<p>${esc(block.text || "")}</p>`}
        </div>`;
      }
      case "table":
        return `<div class="table-wrap"><table><thead><tr>${block.head
          .map((h) => `<th>${esc(h)}</th>`)
          .join("")}</tr></thead><tbody>${block.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
          .join("")}</tbody></table></div>`;
      case "terminal":
        return `<div class="terminal-block">
          <div class="terminal-bar">${icon("terminal")} ${esc(block.title || "Terminal")}</div>
          <div class="terminal-body">${(block.lines || [])
            .map((line) => {
              if (line.prompt) {
                return `<div class="term-line"><span class="term-prompt">${esc(line.prompt)}</span><span class="term-cmd">${esc(line.text)}</span></div>`;
              }
              return `<div class="term-line term-output">${esc(line.output || line.text || "")}</div>`;
            })
            .join("")}</div>
        </div>`;
      case "code":
        return renderCodeBlock(block);
      case "quiz":
        return renderQuiz(block);
      case "fill":
        return renderFill(block);
      case "order":
        return renderOrder(block);
      default:
        return "";
    }
  }

  function renderCodeBlock(block) {
    const id = `code-${++codeSeq}`;
    codeStore.set(id, block);
    const code = block.code || "";
    const lang = block.lang || "java";
    const runnable = lang !== "text" && block.run !== false;
    const explainApi = window.AnharLabExplain;
    const interactive = lang !== "text" && Boolean(explainApi);
    let bodyHtml;
    if (interactive) {
      const built = explainApi.build(block, lang);
      codeExplain.set(id, built);
      const highlighted = explainApi.highlightLines(highlightCode, code, lang);
      const rows = built.lines.map((line, idx) => {
        if (!line.trim()) return `<div class="cl-gap" aria-hidden="true"></div>`;
        const lineNo = idx + 1;
        return `<div class="cl-row" data-line="${idx}">
          <button type="button" class="cl-line" data-explain-code="${id}" data-line="${idx}" aria-expanded="false" title="Klik untuk penjelasan baris ${lineNo}">
            <span class="cl-no">${lineNo}</span><span class="cl-code">${highlighted[idx] || ""}</span>
          </button>
          <div class="cl-exp" hidden></div>
        </div>`;
      }).join("");
      bodyHtml = `<div class="code-lines" data-code-id="${id}">${rows}</div>`;
    } else {
      bodyHtml = `<pre><code>${highlightCode(code, lang)}</code></pre>`;
    }
    return `<div class="code-block${interactive ? " code-interactive" : ""}">
      <div class="code-head">
        <div class="code-dots"><i></i><i></i><i></i></div>
        <span class="code-file">${esc(block.file || "Main.java")}</span>
        <span class="code-lang">${lang === "text" ? "text" : "java"}</span>
        ${interactive ? `<span class="code-hint">Klik baris untuk penjelasan</span>` : ""}
        <div class="code-actions">
          <button class="code-action" data-copy-code="${id}" title="Salin kode">${icon("copy")} <span>Salin</span></button>
          ${!runnable ? "" : `<button class="code-action" data-try-code="${id}" title="Buka di Playground">${icon("terminal")} <span>Coba</span></button>`}
        </div>
      </div>
      ${bodyHtml}
      ${block.note ? `<div class="code-note">${esc(block.note)}</div>` : ""}
      ${block.stdin ? `<div class="code-output code-stdin"><span class="code-output-label">Input yang diketik</span><pre>${esc(block.stdin)}</pre></div>` : ""}
      ${block.out ? `<div class="code-output"><span class="code-output-label">Output</span><pre>${esc(block.out)}</pre></div>` : ""}
    </div>`;
  }

  function renderQuiz(block) {
    const questions = block.questions || [];
    return `<section class="quiz-card" data-quiz>
      <div class="quiz-head">
        <div class="quiz-heading">
          <div class="quiz-icon">${icon("bulb")}</div>
          <div>
            <h3>Cek pemahaman</h3>
            <p>${questions.length} pertanyaan singkat · tanpa nilai minimum</p>
          </div>
        </div>
        <span class="quiz-score" data-quiz-score>0/${questions.length}</span>
      </div>
      <div class="quiz-body">
        ${questions
          .map(
            (q, qi) => `<div class="quiz-question" data-qindex="${qi}" data-answer="${q.answer}" data-explain="${esc(q.explain || "")}">
              <p class="q-text"><span class="q-number">${qi + 1}</span><span>${esc(q.q)}</span></p>
              <div class="q-options">
                ${q.options
                  .map(
                    (opt, oi) => `<button class="q-option" type="button" data-qi="${qi}" data-oi="${oi}" aria-pressed="false">
                      <span class="q-radio"></span><span>${esc(opt)}</span>
                    </button>`
                  )
                  .join("")}
              </div>
              <div class="q-feedback" data-feedback="${qi}"></div>
            </div>`
          )
          .join("")}
        <div class="quiz-actions">
          <button class="btn btn-primary btn-sm" data-quiz-check>${icon("check")} Cek jawaban</button>
          <span class="quiz-hint">Pilih satu jawaban per pertanyaan</span>
        </div>
      </div>
    </section>`;
  }

  function renderFill(block) {
    const id = `fill-${fillStore.size + 1}`;
    fillStore.set(id, block);
    return `<section class="exercise" data-fill="${id}">
      <div class="exercise-head">${icon("wand")} Isi bagian kosong</div>
      <p class="exercise-prompt">${esc(block.prompt)}</p>
      <div class="fill-code"><span>${esc(block.before || "")}</span><input class="fill-input" data-fill-input="${id}" placeholder="${esc(block.placeholder || "…")}" aria-label="${esc(block.prompt)}" autocomplete="off" spellcheck="false"><span>${esc(block.after || "")}</span></div>
      <div class="exercise-foot">
        <button class="btn btn-secondary btn-sm" data-fill-check="${id}">${icon("check")} Periksa</button>
        <div class="exercise-feedback" data-fill-feedback="${id}"></div>
      </div>
    </section>`;
  }

  function renderOrder(block) {
    const id = `order-${orderStore.size + 1}`;
    orderStore.set(id, block);
    const shuffled = shuffle(block.correct);
    return `<section class="exercise" data-order="${id}">
      <div class="exercise-head">${icon("layers")} Susun urutan kode</div>
      <p class="exercise-prompt">${esc(block.prompt)}</p>
      <div class="order-list" data-order-list="${id}">
        ${shuffled
          .map(
            (line, i) => `<div class="order-item" draggable="true" data-order-item data-line="${esc(line)}">
              <span class="order-handle">⋮⋮</span>
              <span class="order-text">${esc(line.trim())}</span>
              <span class="order-move">
                <button type="button" data-order-move="up" aria-label="Naikkan baris">↑</button>
                <button type="button" data-order-move="down" aria-label="Turunkan baris">↓</button>
              </span>
            </div>`
          )
          .join("")}
      </div>
      <div class="exercise-foot">
        <button class="btn btn-secondary btn-sm" data-order-check="${id}">${icon("check")} Periksa urutan</button>
        <div class="exercise-feedback" data-order-feedback="${id}"></div>
      </div>
    </section>`;
  }

  function setupToc(blocks) {
    const links = $$(".toc-link[data-scroll-target]");
    const headings = blocks.filter((b) => b.t === "h2").map((b) => document.getElementById(b._id)).filter(Boolean);
    if (!headings.length) return;

    links.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const target = document.getElementById(link.dataset.scrollTarget);
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 92;
          window.scrollTo({ top: y, behavior: "smooth" });
          history.replaceState(null, "", `#/lesson/${currentRoute.lessonId}`);
        }
      });
    });

    tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          const id = visible[0].target.id;
          links.forEach((l) => l.classList.toggle("active", l.dataset.scrollTarget === id));
        }
      },
      { rootMargin: "-96px 0px -68% 0px", threshold: 0 }
    );
    headings.forEach((h) => tocObserver.observe(h));
  }

  /* ------------------------------------------------------------------------
     Game interactions (quiz, fill, order)
     ------------------------------------------------------------------------ */

  function handleOptionClick(option) {
    const quiz = option.closest("[data-quiz]");
    if (!quiz || quiz.dataset.checked === "true") return;
    const qi = option.dataset.qi;
    const group = quiz.querySelectorAll(`.q-option[data-qi="${qi}"]`);
    group.forEach((opt) => {
      opt.classList.remove("selected");
      opt.setAttribute("aria-pressed", "false");
    });
    option.classList.add("selected");
    option.setAttribute("aria-pressed", "true");
  }

  function checkQuiz(button) {
    const quiz = button.closest("[data-quiz]");
    if (!quiz || quiz.dataset.checked === "true") return;
    const questions = quiz.querySelectorAll(".quiz-question");
    let allAnswered = true;
    let score = 0;

    questions.forEach((question) => {
      const selected = question.querySelector(".q-option.selected");
      if (!selected) {
        allAnswered = false;
        return;
      }
    });

    if (!allAnswered) {
      showToast("Pilih satu jawaban untuk setiap pertanyaan dulu.", "warning");
      return;
    }

    questions.forEach((question) => {
      const qi = Number(question.dataset.qindex);
      const selected = question.querySelector(".q-option.selected");
      const correctIndex = Number(selected?.dataset.oi);
      const answer = Number(question.dataset.answer);
      const feedback = question.querySelector("[data-feedback]");
      const explain = question.dataset.explain || "";

      question.querySelectorAll(".q-option").forEach((opt) => {
        opt.disabled = true;
        const oi = Number(opt.dataset.oi);
        if (oi === answer) opt.classList.add("correct");
        if (oi === correctIndex && oi !== answer) opt.classList.add("wrong");
      });

      if (correctIndex === answer) {
        score++;
        feedback.classList.add("show");
        feedback.innerHTML = `<strong>Benar.</strong> ${esc(explain)}`;
      } else {
        feedback.classList.add("show");
        feedback.innerHTML = `<strong>Belum tepat.</strong> Jawaban yang benar ditandai hijau. ${esc(explain)}`;
      }
    });

    quiz.dataset.checked = "true";
    const scoreEl = quiz.querySelector("[data-quiz-score]");
    if (scoreEl) scoreEl.textContent = `${score}/${questions.length}`;
    button.innerHTML = `${icon("refresh")} Ulangi`;
    button.dataset.quizReset = "true";
    if (score === questions.length) {
      showToast("Semua jawaban benar. Materi ini sudah kamu kuasai!", "success");
    }
  }

  function resetQuiz(button) {
    const quiz = button.closest("[data-quiz]");
    if (!quiz) return;
    quiz.dataset.checked = "false";
    quiz.querySelectorAll(".q-option").forEach((opt) => {
      opt.classList.remove("selected", "correct", "wrong");
      opt.disabled = false;
      opt.setAttribute("aria-pressed", "false");
    });
    quiz.querySelectorAll(".q-feedback").forEach((f) => {
      f.classList.remove("show");
      f.innerHTML = "";
    });
    const scoreEl = quiz.querySelector("[data-quiz-score]");
    if (scoreEl) scoreEl.textContent = `0/${quiz.querySelectorAll(".quiz-question").length}`;
    button.innerHTML = `${icon("check")} Cek jawaban`;
    delete button.dataset.quizReset;
  }

  function checkFill(button) {
    const id = button.dataset.fillCheck;
    const block = fillStore.get(id);
    const section = button.closest("[data-fill]");
    const input = section?.querySelector("[data-fill-input]");
    const feedback = section?.querySelector("[data-fill-feedback]");
    if (!block || !input || !feedback) return;

    const accepted = Array.isArray(block.answer) ? block.answer : [block.answer];
    const value = input.value.trim();
    const isCorrect = accepted.some((answer) => String(answer).trim() === value);

    input.classList.remove("correct", "wrong");
    input.classList.add(isCorrect ? "correct" : "wrong");
    feedback.classList.add("show", isCorrect ? "ok" : "no");
    feedback.textContent = isCorrect
      ? `Tepat! ${block.explain || ""}`
      : `Belum tepat. Coba lagi — perhatikan operator atau sintaks yang diminta.`;
  }

  function moveOrderItem(button, direction) {
    const item = button.closest(".order-item");
    const list = item?.parentElement;
    if (!item || !list) return;
    if (direction === "up" && item.previousElementSibling) {
      list.insertBefore(item, item.previousElementSibling);
    } else if (direction === "down" && item.nextElementSibling) {
      list.insertBefore(item.nextElementSibling, item);
    }
  }

  function checkOrder(button) {
    const id = button.dataset.orderCheck;
    const block = orderStore.get(id);
    const section = button.closest("[data-order]");
    const items = [...section.querySelectorAll(".order-item")];
    const feedback = section.querySelector("[data-order-feedback]");
    if (!block || !feedback) return;

    const current = items.map((item) => item.dataset.line.trim());
    const expected = block.correct.map((line) => line.trim());
    const correct = current.every((line, i) => line === expected[i]);

    items.forEach((item, i) => {
      item.classList.remove("correct", "wrong");
      item.classList.add(item.dataset.line.trim() === expected[i] ? "correct" : "wrong");
    });
    feedback.classList.add("show", correct ? "ok" : "no");
    feedback.textContent = correct
      ? `Urutan tepat! ${block.explain || ""}`
      : "Belum tepat. Baris yang posisinya sudah benar ditandai hijau.";
    if (correct) showToast("Urutan kode benar!", "success");
  }

  /* ------------------------------------------------------------------------
     Completion
     ------------------------------------------------------------------------ */

  function completeLesson(button) {
    const id = button.dataset.lessonId;
    if (!id || isDone(id)) return;
    state.completed.push(id);
    saveState();
    updateProgressUI();
    const card = $("#lessonComplete");
    if (card) {
      card.classList.add("done");
      card.innerHTML = `<div class="lc-copy">
        <div class="lc-icon">${icon("check")}</div>
        <div>
          <h3>Materi selesai!</h3>
          <p>Progresmu tersimpan di browser ini. Lanjut ke materi berikutnya, atau ulangi kapan saja.</p>
        </div>
      </div>
      ${
        LESSONS.findIndex((l) => l.id === id) < LESSONS.length - 1
          ? `<a class="btn btn-primary btn-sm" href="#/lesson/${LESSONS[LESSONS.findIndex((l) => l.id === id) + 1].id}">Materi berikutnya ${icon("arrowRight")}</a>`
          : `<a class="btn btn-mint btn-sm" href="#/playground">${icon("terminal")} Buka Playground</a>`
      }`;
    }
    showToast("Materi ditandai selesai. Progres tersimpan!", "success");
    burstConfetti();
  }

  function burstConfetti() {
    const layer = $("#confettiLayer");
    if (!layer) return;
    const colors = ["#00add8", "#5eead4", "#fbbf24", "#a78bfa", "#fb7185", "#34d399"];
    for (let i = 0; i < 34; i++) {
      const el = document.createElement("span");
      el.className = "confetti";
      el.style.left = `${Math.random() * 100}%`;
      el.style.top = `${10 + Math.random() * 22}%`;
      el.style.background = colors[i % colors.length];
      el.style.setProperty("--dx", `${(Math.random() - 0.5) * 280}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 720}deg`);
      el.style.animationDelay = `${Math.random() * 0.25}s`;
      el.style.animationDuration = `${1.3 + Math.random() * 0.8}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 2400);
    }
  }

  /* ------------------------------------------------------------------------
     Playground templates & page
     ------------------------------------------------------------------------ */

  const PG_TEMPLATES = [
    {
      id: "hello",
      name: "Hello, World!",
      code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Halo, Java!");
    }
}`
    },
    {
      id: "variabel",
      name: "Variabel & tipe data",
      code: `public class Main {
    public static void main(String[] args) {
        String nama = "Sari";
        int umur = 17;
        double tinggi = 158.5;
        boolean pelajar = true;

        System.out.println("Nama   : " + nama);
        System.out.println("Umur   : " + umur + " tahun");
        System.out.printf("Tinggi : %.1f cm%n", tinggi);
        System.out.println("Pelajar? " + pelajar);
    }
}`
    },
    {
      id: "input",
      name: "Input dengan Scanner",
      stdin: "Budi\n20",
      code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);

        System.out.print("Siapa namamu? ");
        String nama = input.nextLine();
        System.out.print("Berapa umurmu? ");
        int umur = input.nextInt();

        System.out.println();
        System.out.println("Halo " + nama + ", tahun depan umurmu " + (umur + 1) + " tahun.");
    }
}`
    },
    {
      id: "loop",
      name: "Perulangan & array",
      code: `public class Main {
    public static void main(String[] args) {
        String[] buah = {"apel", "jeruk", "mangga"};

        for (int i = 0; i < buah.length; i++) {
            System.out.println((i + 1) + ". " + buah[i]);
        }
    }
}`
    },
    {
      id: "method",
      name: "Method",
      code: `public class Main {
    static int luasPersegiPanjang(int panjang, int lebar) {
        return panjang * lebar;
    }

    static boolean genap(int n) {
        return n % 2 == 0;
    }

    public static void main(String[] args) {
        System.out.println("Luas: " + luasPersegiPanjang(8, 5));
        System.out.println("7 genap? " + genap(7));
    }
}`
    },
    {
      id: "class",
      name: "Class & object",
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
}

public class Main {
    public static void main(String[] args) {
        Siswa a = new Siswa("Rina", 88);
        Siswa b = new Siswa("Doni", 70);

        System.out.println(a.nama + " lulus? " + a.lulus());
        System.out.println(b.nama + " lulus? " + b.lulus());
    }
}`
    }
  ];

  function renderPlayground(query) {
    const challengeId = query.get("challenge");
    const challenge = challengeId ? CHALLENGE_MAP.get(challengeId) : null;
    const template = PG_TEMPLATES[0];
    const code = challenge ? challenge.starter : pendingPlaygroundCode || template.code;
    const stdin = challenge ? challenge.stdin || "" : pendingPlaygroundCode ? pendingPlaygroundStdin || "" : template.stdin || "";
    pendingPlaygroundCode = null;
    pendingPlaygroundStdin = null;
    const challengeDone = challenge ? state.challenges.includes(challenge.id) : false;

    app.innerHTML = `<div class="page">
      <div class="page-head">
        <div class="page-head-copy">
          <div class="eyebrow">${challenge ? "Latihan terarah" : "Ruang eksperimen"}</div>
          <h1>${challenge ? esc(challenge.title) : "Playground Java"}</h1>
          <p>${challenge ? "Selesaikan tantangan di bawah. Output harus cocok persis dengan target." : "Tulis kode Java, isi input bila perlu, lalu jalankan. Kode dikompilasi dan dijalankan oleh runner Java yang terhubung."}</p>
        </div>
        <div class="head-actions">
          <span class="runner-status" id="runnerStatus">Memeriksa runner…</span>
        </div>
      </div>

      <div class="runner-note" id="runnerNote">
        ${icon("warning")}
        <div><strong>Runner Java belum aktif.</strong> ${IS_DESKTOP_RUNTIME
          ? `JDK 11+ belum terdeteksi di komputer ini. Pasang JDK (mis. Temurin 17/21 dari <code>adoptium.net</code>), lalu buka ulang aplikasi Anhar Lab.`
          : IS_LOCAL_RUNTIME
            ? `Pastikan JDK 11 atau lebih baru sudah terpasang, jalankan <code>python3 server.py</code> di folder proyek, lalu buka <code>http://localhost:8000/java/</code>.`
            : `Fitur menjalankan kode tersedia di aplikasi desktop Anhar Lab.`} <a href="#/setup">Buka Panduan Setup Java →</a> Tanpa runner, kamu tetap bisa menulis kode dan menyalinnya ke Java Playground online.</div>
      </div>

      ${
        challenge
          ? `<div class="challenge-bar">
              <div class="challenge-mark">${icon("target")}</div>
              <div class="challenge-copy">
                <h2>${esc(challenge.title)} <span class="badge brand">${esc(challenge.topic)}</span> <span class="badge">${esc(challenge.level)}</span></h2>
                <p>${esc(challenge.prompt)}</p>
                <div class="challenge-target"><span class="challenge-target-label">Target output</span><code>${esc(challenge.expect.split("\n")[0])}${challenge.expect.includes("\n") ? " …" : ""}</code><span class="challenge-target-label">${challenge.minutes} menit</span></div>
                <div class="challenge-success ${challengeDone ? "show" : ""}" id="challengeSuccess">${icon("check")} Tantangan ini sudah kamu selesaikan.</div>
              </div>
              <div class="challenge-tools">
                <button class="btn btn-secondary btn-sm" id="hintBtn">${icon("bulb")} Petunjuk</button>
                <button class="btn btn-ghost btn-sm" id="solutionBtn">${icon("code")} Solusi</button>
              </div>
            </div>
            <div class="challenge-reveal" id="hintReveal"><strong>Petunjuk</strong>${esc(challenge.hint)}</div>
            <div class="challenge-reveal" id="solutionReveal"><strong>Solusi</strong>${
              challenge.solution
                ? `<pre class="solution-code"><code>${highlightCode(challenge.solution)}</code></pre>`
                : `<p>Belum tersedia. Coba selesaikan dengan petunjuk yang ada.</p>`
            }</div>`
          : ""
      }

      <div class="playground-toolbar">
        ${
          challenge
            ? `<span class="badge">${icon("target")} ${esc(challenge.topic)}</span>`
            : `<label class="template-picker"><span>Contoh</span><select id="templateSelect">${PG_TEMPLATES.map(
                (t) => `<option value="${t.id}">${esc(t.name)}</option>`
              ).join("")}</select></label>`
        }
        <div class="toolbar-spacer"></div>
        <div class="toolbar-actions" style="display:flex;gap:6px;align-items:center">
          <button class="btn btn-secondary btn-sm" id="resetCodeBtn">${icon("refresh")} Reset</button>
          <button class="btn btn-secondary btn-sm" id="formatCodeBtn" title="Rapikan indentasi">${icon("wand")} Rapikan</button>
          <button class="btn btn-primary btn-sm" id="runCodeBtn">${icon("play")} Jalankan</button>
        </div>
      </div>

      <div class="playground-grid">
        <div class="editor-panel">
          <div class="panel-bar">
            <div class="panel-tab"><span class="tab-dot"></span><span id="editorFileName">Main.java</span></div>
            <div class="panel-actions">
              <button class="panel-btn" id="copyEditorBtn">${icon("copy")} Salin</button>
              <button class="panel-btn" id="openPlaygroundBtn">${icon("external")} dev.java</button>
            </div>
          </div>
          <div class="editor-shell">
            <div class="editor-gutter"><div class="editor-gutter-inner" id="editorGutter">1</div></div>
            <div class="editor-code">
              <pre class="editor-highlight" id="editorHighlight" aria-hidden="true"></pre>
              <textarea class="editor-input" id="editorInput" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Editor kode Java"></textarea>
            </div>
          </div>
          <div class="editor-foot">
            <span class="foot-hint"><kbd>⌘</kbd> + <kbd>↵</kbd> untuk menjalankan</span>
            <span class="foot-right"><span id="editorStats">0 baris</span><span>UTF-8</span><span>Java</span></span>
          </div>
        </div>

        <div class="console-panel">
          <div class="panel-bar">
            <div class="panel-tab"><span class="tab-dot" style="background:var(--mint);box-shadow:0 0 7px var(--mint)"></span>Output</div>
            <span class="console-status" id="consoleStatus"><span class="status-dot"></span>siap</span>
          </div>
          <div class="console-body" id="consoleBody">
            <div class="console-empty"><strong>Output akan muncul di sini.</strong>Tekan Jalankan atau ⌘/Ctrl + Enter untuk mengompilasi dan mengeksekusi kode.</div>
          </div>
          <div class="stdin-box">
            <label for="stdinInput"><span>Input program (stdin)</span><small>satu baris untuk setiap nextLine() / nextInt()</small></label>
            <textarea id="stdinInput" rows="3" spellcheck="false" placeholder="Kosongkan jika program tidak meminta input"></textarea>
          </div>
          <div class="console-foot"><span>stdout + stderr</span><span class="go-version" id="javaVersion">JDK lokal</span></div>
        </div>
      </div>

      <div class="lab-tip">
        ${icon("bulb")}
        <div><strong>Tips:</strong> ${challenge ? "Bandingkan output dengan target persis, termasuk spasi dan baris baru. Gunakan tombol Petunjuk jika buntu, dan Solusi hanya sebagai pembanding terakhir." : "Ubah satu hal kecil dari contoh, lalu tebak hasilnya sebelum menekan Jalankan. Program yang memakai Scanner membaca isian kotak Input di bawah output, baris demi baris. Ingat: nama public class harus sama dengan nama file, dan file playground otomatis mengikuti nama class-mu."}</div>
      </div>
    </div>`;

    setDocumentMeta(
      challenge ? `${challenge.title} — Latihan JavaLab` : "Playground Java — JavaLab",
      "Tulis dan jalankan kode Java langsung di browser."
    );

    initPlayground({ code, stdin, challenge, challengeDone });
  }

  function javaClassName(code) {
    const m = /\bpublic\s+(?:final\s+|abstract\s+)*class\s+([A-Za-z_$][\w$]*)/.exec(code) || /\bclass\s+([A-Za-z_$][\w$]*)/.exec(code);
    return m ? m[1] : "Main";
  }

  // Perapi sederhana: atur ulang indentasi berdasarkan kurung kurawal (4 spasi).
  function formatJava(code) {
    const lines = code.replace(/\t/g, "    ").split("\n");
    let depth = 0;
    let inBlock = false;
    const out = [];
    for (const raw of lines) {
      const line = raw.trim();
      if (!line) {
        out.push("");
        continue;
      }
      // hitung kurung di luar string, char, dan komentar
      let opens = 0;
      let closes = 0;
      let leading = 0;
      let seenCode = false;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (inBlock) {
          if (c === "*" && line[i + 1] === "/") {
            inBlock = false;
            i++;
          }
          continue;
        }
        if (c === "/" && line[i + 1] === "/") break;
        if (c === "/" && line[i + 1] === "*") {
          inBlock = true;
          i++;
          continue;
        }
        if (c === '"' || c === "'") {
          const q = c;
          i++;
          while (i < line.length && line[i] !== q) {
            if (line[i] === "\\") i++;
            i++;
          }
          seenCode = true;
          continue;
        }
        if (c === "{") opens++;
        else if (c === "}") {
          if (!seenCode && opens === 0) leading++;
          else if (opens > 0) opens--;
          else closes++;
        }
        if (c !== "}" && c !== " ") seenCode = true;
      }
      depth = Math.max(depth - leading, 0);
      const isCont = line.startsWith("*");
      out.push("    ".repeat(depth) + (isCont ? " " : "") + line);
      depth = Math.max(depth + opens - closes, 0);
    }
    return out.join("\n").replace(/\n{3,}/g, "\n\n").replace(/\s+$/, "") + "\n";
  }

  function initPlayground({ code, stdin = "", challenge, challengeDone }) {
    const textarea = $("#editorInput");
    const highlight = $("#editorHighlight");
    const gutter = $("#editorGutter");
    const stats = $("#editorStats");
    const runBtn = $("#runCodeBtn");
    const statusEl = $("#runnerStatus");
    const noteEl = $("#runnerNote");
    const consoleBody = $("#consoleBody");
    const consoleStatus = $("#consoleStatus");
    const formatBtn = $("#formatCodeBtn");
    const stdinInput = $("#stdinInput");
    const fileNameEl = $("#editorFileName");
    if (stdinInput) stdinInput.value = stdin;
    pg = {
      challenge,
      challengeDone,
      code,
      running: false,
      runnerOnline: false,
      initialCode: code
    };

    const updateEditor = () => {
      const value = textarea.value;
      highlight.innerHTML = `${highlightCode(value)}${value.endsWith("\n") ? "\n" : "\n"}`;
      const lines = value.split("\n").length;
      gutter.textContent = Array.from({ length: Math.max(lines, 1) }, (_, i) => i + 1).join("\n");
      stats.textContent = `${lines} baris`;
      if (fileNameEl) fileNameEl.textContent = `${javaClassName(value)}.java`;
      pg.code = value;
    };

    const syncScroll = () => {
      highlight.scrollTop = textarea.scrollTop;
      highlight.scrollLeft = textarea.scrollLeft;
      gutter.parentElement.scrollTop = textarea.scrollTop;
    };

    textarea.value = code;
    updateEditor();
    requestAnimationFrame(() => {
      textarea.scrollTop = 0;
      syncScroll();
      textarea.focus();
      textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    });

    textarea.addEventListener("input", updateEditor);
    textarea.addEventListener("scroll", syncScroll);
    textarea.addEventListener("keydown", (event) => {
      if (event.key === "Tab") {
        event.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.setRangeText("    ", start, end, "end");
        updateEditor();
        return;
      }
      if (event.key === "Enter") {
        const start = textarea.selectionStart;
        const before = textarea.value.slice(0, start);
        const lineStart = before.lastIndexOf("\n") + 1;
        const currentLine = before.slice(lineStart);
        const indent = currentLine.match(/^\s*/)?.[0] || "";
        if (currentLine.trimEnd().endsWith("{")) {
          event.preventDefault();
          textarea.setRangeText(`\n${indent}    `, start, textarea.selectionEnd, "end");
          updateEditor();
          syncScroll();
        }
      }
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        runCode();
      }
    });

    async function checkRunner() {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 20000);
        const res = await fetch("/api/java/health", { signal: controller.signal, cache: "no-store" });
        clearTimeout(timer);
        if (!res.ok) throw new Error("offline");
        const data = await res.json();
        if (!data.ok) throw new Error("offline");
        pg.runnerOnline = true;
        const ver = $("#javaVersion");
        if (ver && data.version) ver.textContent = data.version.replace(/^(openjdk|java) version /, "Java ").replace(/"/g, "").split(" ").slice(0, 2).join(" ");
        statusEl.className = "runner-status online";
        statusEl.textContent = "Runner aktif";
        noteEl.classList.remove("show");
      } catch {
        pg.runnerOnline = false;
        statusEl.className = "runner-status offline";
        statusEl.textContent = "Runner offline";
        noteEl.classList.add("show");
      }
    }
    checkRunner();

    function setConsole(status, html) {
      if (status === "running") {
        consoleStatus.className = "console-status running";
        consoleStatus.innerHTML = `<span class="status-dot"></span>menjalankan…`;
      } else if (status === "success") {
        consoleStatus.className = "console-status success";
        consoleStatus.innerHTML = `<span class="status-dot"></span>selesai`;
      } else if (status === "wrong") {
        consoleStatus.className = "console-status error";
        consoleStatus.innerHTML = `<span class="status-dot"></span>output beda`;
      } else if (status === "error") {
        consoleStatus.className = "console-status error";
        consoleStatus.innerHTML = `<span class="status-dot"></span>error`;
      } else {
        consoleStatus.className = "console-status";
        consoleStatus.innerHTML = `<span class="status-dot"></span>siap`;
      }
      consoleBody.innerHTML = html;
    }

    const COMPILE_STEPS = [
      ["📖", "Membaca kode"],
      ["🔎", "Memeriksa sintaks & tipe"],
      ["⚙️", "javac mengompilasi"],
      ["☕", "JVM menjalankan program"]
    ];
    const COMPILE_ART = `<div class="cmp-gopher"><span class="cmp-gear g2">⚙️</span><svg viewBox="0 0 120 120" fill="none" aria-hidden="true"><path d="M46 14c-6 7 6 11 0 19M60 10c-6 8 6 13 0 22M74 14c-6 7 6 11 0 19" stroke="#ffc46b" stroke-width="4" stroke-linecap="round" opacity=".85"/><path d="M22 42h70v26c0 21-15.7 36-35 36S22 89 22 68V42Z" fill="#f89820"/><path d="M92 50h6c8.3 0 14 5.6 14 13s-5.7 13-14 13h-7" stroke="#f89820" stroke-width="7" stroke-linecap="round"/><path d="M22 42h70v9H22z" fill="#c2610a"/><ellipse cx="44" cy="68" rx="5" ry="7" fill="#1a0f05"/><ellipse cx="70" cy="68" rx="5" ry="7" fill="#1a0f05"/><circle cx="45.8" cy="65.4" r="1.9" fill="#fff"/><circle cx="71.8" cy="65.4" r="1.9" fill="#fff"/><path d="M49 84c2.4 2.6 5.2 3.9 8 3.9s5.6-1.3 8-3.9" stroke="#1a0f05" stroke-width="3.5" stroke-linecap="round"/><path d="M14 106h86" stroke="#c2610a" stroke-width="6" stroke-linecap="round"/></svg><span class="cmp-gear">⚙️</span></div>`;

    function startCompilingAnimation() {
      const t0 = performance.now();
      consoleBody.innerHTML = `<div class="cmp">${COMPILE_ART}<div class="cmp-main"><div class="cmp-step"></div><div class="cmp-bar"><span></span></div><div class="cmp-track">${COMPILE_STEPS.map((s) => `<span>${s[1]}</span>`).join("")}</div></div></div>`;
      const stepEl = $(".cmp-step", consoleBody);
      const bar = $(".cmp-bar span", consoleBody);
      const chips = $$(".cmp-track span", consoleBody);
      let k = -1;
      const show = (n, pct) => {
        if (n !== k) {
          k = n;
          stepEl.innerHTML = `<span class="cmp-ic swap">${COMPILE_STEPS[n][0]}</span><span class="swap">${COMPILE_STEPS[n][1]}</span><span class="cmp-dots"><i></i><i></i><i></i></span>`;
          chips.forEach((c, i) => { c.className = i < n ? "done" : i === n ? "now" : ""; });
        }
        bar.style.width = (pct == null ? ((n + 1) / COMPILE_STEPS.length) * 88 : pct) + "%";
      };
      show(0);
      const iv = setInterval(() => { if (k < COMPILE_STEPS.length - 1) show(k + 1); }, 380);
      return (min = 1400) => new Promise((resolve) => {
        const wait = Math.max(0, min - (performance.now() - t0));
        setTimeout(() => {
          clearInterval(iv);
          show(COMPILE_STEPS.length - 1, 100);
          chips.forEach((c) => { c.className = "done"; });
          setTimeout(resolve, 260);
        }, wait);
      });
    }

    function offlineMessage() {
      if (IS_DESKTOP_RUNTIME) {
        return `<div class="err">JDK 11+ belum terdeteksi di komputer ini.</div>
<div class="meta">Pasang JDK (mis. Temurin 17/21 dari https://adoptium.net), lalu buka ulang aplikasi Anhar Lab.</div>
<div class="meta"><a href="#/setup" style="color:inherit;text-decoration:underline">Buka Panduan Setup Java →</a> untuk langkah lengkap dan tautan unduhan resmi.</div>
<div class="meta">Alternatif: salin kode dan jalankan di https://dev.java/playground/</div>`;
      }
      if (!IS_LOCAL_RUNTIME) {
        return `<div class="err">Fitur menjalankan kode membutuhkan aplikasi desktop Anhar Lab.</div>
<div class="meta">Unduh aplikasinya di halaman download, lalu buka kelas ini dari aplikasi.</div>
<div class="meta">Alternatif: salin kode dan jalankan di https://dev.java/playground/</div>`;
      }
      return `<div class="err">Runner Java lokal tidak terdeteksi.</div>
<div class="meta">Pastikan JDK 11+ terpasang (cek dengan: java -version), lalu jalankan dari folder proyek:</div>
<span class="success-line">$ python3 server.py</span>
<div class="meta">dan buka http://localhost:8000/java/</div>
<div class="meta"><a href="#/setup" style="color:inherit;text-decoration:underline">Buka Panduan Setup Java →</a> untuk langkah lengkap dan tautan unduhan resmi.</div>
<div class="meta">Alternatif: salin kode dan jalankan di https://dev.java/playground/</div>`;
    }

    async function runCode() {
      if (pg.running) return;
      if (!pg.runnerOnline) {
        // Coba sekali lagi bila server baru dinyalakan.
        await checkRunner();
        if (!pg.runnerOnline) {
          setConsole("error", offlineMessage());
          showToast(IS_DESKTOP_RUNTIME ? "JDK 11+ belum terdeteksi. Pasang JDK lalu buka ulang aplikasi." : IS_LOCAL_RUNTIME ? "Runner Java offline. Jalankan python3 server.py (butuh JDK 11+)." : "Fitur menjalankan kode tersedia di aplikasi desktop Anhar Lab.", "warning");
          return;
        }
      }
      pg.running = true;
      runBtn.disabled = true;
      runBtn.innerHTML = `${icon("refresh")} Menjalankan…`;
      setConsole("running", "");
      const finishCompiling = startCompilingAnimation();
      let compileDone = false;
      const finish = async (min = 1400) => {
        if (compileDone) return;
        compileDone = true;
        await finishCompiling(min);
      };

      try {
        const res = await fetch("/api/java/run", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code: textarea.value, stdin: stdinInput ? stdinInput.value.replace(/\n?$/, "\n") : "" })
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);

        const stdout = data.stdout || "";
        const stderr = data.stderr || "";
        const errors = data.errors || "";
        const vet = data.vet || "";

        if (errors) {
          await finish();
          setConsole("error", `<div class="err">${esc(errors)}</div>${stderr ? `<div class="err">${esc(stderr)}</div>` : ""}`);
          if (challenge) maybeChallenge(false, stdout);
          return;
        }

        let html = "";
        if (stdout) html += `<div class="out">${esc(stdout)}</div>`;
        if (stderr) html += `<div class="err">${esc(stderr)}</div>`;
        if (vet) html += `<div class="meta">${esc(vet)}</div>`;
        if (!html) html = `<div class="meta">Program selesai tanpa output.</div>`;

        await finish();
        const isChallengeSuccess = challenge ? maybeChallenge(true, stdout) : false;
        if (isChallengeSuccess) {
          html += `<div class="success-line" style="margin-top:10px">✓ Output cocok dengan target. Tantangan selesai!</div>`;
          setConsole("success", html);
        } else if (challenge) {
          html += `<div class="meta" style="margin-top:10px">Output belum cocok dengan target. Bandingkan spasi dan urutan baris.</div>`;
          setConsole("wrong", html);
        } else {
          setConsole("success", html);
        }
      } catch (error) {
        await finish();
        setConsole("error", `<div class="err">${esc(error.message || "Gagal menjalankan kode.")}</div>`);
      } finally {
        pg.running = false;
        runBtn.disabled = false;
        runBtn.innerHTML = `${icon("play")} Jalankan`;
      }
    }

    function maybeChallenge(ok, stdout) {
      if (!challenge) return false;
      if (!ok) return false;
      if (normalizeOutput(stdout) !== normalizeOutput(challenge.expect)) return false;
      if (!state.challenges.includes(challenge.id)) {
        state.challenges.push(challenge.id);
        saveState();
        renderSidebar();
        burstConfetti();
        showToast("Tantangan selesai! Jawabanmu benar.", "success");
      }
      const success = $("#challengeSuccess");
      if (success) success.classList.add("show");
      const link = $("#challengeSuccess");
      if (link && !link.querySelector("a")) {
        link.insertAdjacentHTML("beforeend", ` <a href="#/latihan" style="color:inherit;text-decoration:underline;margin-left:4px">Lihat semua latihan</a>`);
      }
      return true;
    }

    runBtn?.addEventListener("click", runCode);
    $("#resetCodeBtn")?.addEventListener("click", () => {
      textarea.value = challenge ? challenge.starter : pg.initialCode;
      if (stdinInput) stdinInput.value = stdin;
      updateEditor();
      setConsole("idle", `<div class="console-empty"><strong>Output akan muncul di sini.</strong>Tekan Jalankan atau ⌘/Ctrl + Enter untuk mengompilasi dan mengeksekusi kode.</div>`);
      showToast("Kode dikembalikan ke awal.", "info");
    });

    $("#copyEditorBtn")?.addEventListener("click", () => copyText(textarea.value));
    $("#openPlaygroundBtn")?.addEventListener("click", () => {
      copyText(textarea.value, false);
      window.open("https://dev.java/playground/", "_blank", "noopener");
      showToast("Kode disalin. Tempel di Java Playground lalu tekan Run.", "info");
    });

    $("#templateSelect")?.addEventListener("change", (event) => {
      const template = PG_TEMPLATES.find((t) => t.id === event.target.value);
      if (!template) return;
      textarea.value = template.code;
      if (stdinInput) stdinInput.value = template.stdin || "";
      updateEditor();
      setConsole("idle", `<div class="console-empty"><strong>Contoh dimuat.</strong>Jalankan untuk melihat outputnya, lalu ubah satu hal dan coba lagi.</div>`);
    });

    $("#hintBtn")?.addEventListener("click", () => {
      $("#hintReveal")?.classList.toggle("show");
    });
    $("#solutionBtn")?.addEventListener("click", () => {
      const reveal = $("#solutionReveal");
      if (!reveal) return;
      if (!challenge.solution) {
        reveal.innerHTML = `<strong>Solusi</strong>Belum tersedia. Coba selesaikan dengan petunjuk yang ada — prosesnya lebih berharga daripada jawabannya.`;
      }
      reveal.classList.toggle("show");
    });

    formatBtn?.addEventListener("click", () => {
      const formatted = formatJava(textarea.value);
      if (formatted === textarea.value) {
        showToast("Kode sudah rapi.", "info");
        return;
      }
      textarea.value = formatted;
      updateEditor();
      showToast("Indentasi dirapikan (4 spasi).", "success");
    });

    setConsole("idle", `<div class="console-empty"><strong>Output akan muncul di sini.</strong>Tekan Jalankan atau ⌘/Ctrl + Enter untuk mengompilasi dan mengeksekusi kode.</div>`);
  }

  /* ------------------------------------------------------------------------
     Lab
     ------------------------------------------------------------------------ */

  function renderLab() {
    const done = state.challenges.length;
    app.innerHTML = `<div class="page">
      <div class="page-head">
        <div class="page-head-copy">
          <div class="eyebrow">Lab latihan</div>
          <h1>Kode bukan untuk dibaca saja.</h1>
          <p>Uji pemahamanmu dengan tantangan singkat. Tulis solusi di playground, jalankan, dan cocokkan outputnya secara otomatis.</p>
        </div>
        <div class="head-actions">
          <span class="runner-status" id="labRunnerStatus">Runner Java</span>
        </div>
      </div>

      <div class="lab-summary">
        <div class="lab-progress">
          <div class="lab-progress-top"><span>Tantangan selesai</span><strong>${done}/${TOTAL_CHALLENGES}</strong></div>
          <div class="progress-track"><span style="width:${Math.round((done / TOTAL_CHALLENGES) * 100)}%"></span></div>
        </div>
        <div class="filter-row" id="labFilters">
          <button class="filter-chip active" data-filter="semua">Semua</button>
          ${[...new Set(DATA.challenges.map((c) => c.topic))].map((topic) => `<button class="filter-chip" data-filter="${esc(topic)}">${esc(topic)}</button>`).join("")}
        </div>
      </div>

      <div class="challenge-grid" id="challengeGrid">
        ${DATA.challenges.map((challenge) => challengeCard(challenge)).join("")}
      </div>

      <div class="lab-tip">
        ${icon("bulb")}
        <div><strong>Butuh bantuan?</strong> Setiap tantangan punya petunjuk di playground. Kalau masih buntu, buka kembali materi terkait, lalu coba lagi tanpa melihat solusi. Latihan ini tidak dinilai — yang penting proses berpikirmu.</div>
      </div>
    </div>`;

    setDocumentMeta("Latihan Kode Java — JavaLab", "Tantangan Java dasar dengan pengecekan output otomatis.");

    const filters = $("#labFilters");
    filters?.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-filter]");
      if (!chip) return;
      filters.querySelectorAll(".filter-chip").forEach((c) => c.classList.toggle("active", c === chip));
      const filter = chip.dataset.filter;
      $$("#challengeGrid .challenge-card").forEach((card) => {
        card.style.display = filter === "semua" || card.dataset.topic === filter ? "" : "none";
      });
    });

    fetch("/api/java/health", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        const status = $("#labRunnerStatus");
        if (status && data.ok) {
          status.classList.add("online");
          status.textContent = "Runner aktif";
        } else throw new Error();
      })
      .catch(() => {
        const status = $("#labRunnerStatus");
        if (status) {
          status.classList.add("offline");
          status.textContent = "Runner offline";
          status.title = IS_DESKTOP_RUNTIME ? "Pasang JDK 11+ lalu buka ulang aplikasi" : IS_LOCAL_RUNTIME ? "Pasang JDK 11+ dan jalankan python3 server.py untuk mengaktifkan runner" : "Fitur menjalankan kode tersedia di aplikasi desktop";
        }
      });
  }

  function challengeCard(challenge) {
    const done = state.challenges.includes(challenge.id);
    return `<article class="challenge-card ${done ? "done" : ""}" data-topic="${esc(challenge.topic)}">
      <div class="challenge-card-top">
        <span class="challenge-topic">${esc(challenge.topic)}</span>
        ${done ? `<span class="challenge-done-badge">${icon("check")} Selesai</span>` : `<span class="challenge-done-badge" style="color:var(--muted-2)">${esc(challenge.level)}</span>`}
      </div>
      <h3>${esc(challenge.title)}</h3>
      <p>${esc(challenge.prompt)}</p>
      <div class="challenge-card-foot">
        <div class="challenge-meta">
          <span>${icon("clock")} ${challenge.minutes} menit</span>
          <span>${icon("terminal")} Output otomatis</span>
        </div>
        <a class="btn ${done ? "btn-secondary" : "btn-primary"}" href="#/playground?challenge=${challenge.id}">${done ? "Ulangi" : "Kerjakan"} ${icon("arrowRight")}</a>
      </div>
    </article>`;
  }

  /* ------------------------------------------------------------------------
     Cheatsheet
     ------------------------------------------------------------------------ */

  function renderCheatsheet() {
    app.innerHTML = `<div class="page">
      <div class="page-head">
        <div class="page-head-copy">
          <div class="eyebrow">Referensi cepat</div>
          <h1>Cheatsheet Java.</h1>
          <p>Semua sintaks penting dalam satu halaman. Simpan, bookmark, atau buka saat sedang ngoding.</p>
        </div>
        <div class="head-actions">
          <a class="btn btn-secondary btn-sm" href="#/playground">${icon("terminal")} Buka Playground</a>
        </div>
      </div>

      <div class="sheet-grid">
        ${DATA.cheatsheet
          .map(
            (sheet) => `<section class="sheet-card">
              <div class="sheet-head">${icon(sheet.icon)}<h2>${esc(sheet.title)}</h2></div>
              <div class="sheet-items">
                ${sheet.items
                  .map(
                    (item) => `<div class="sheet-item">
                      <h3>${esc(item.title)}</h3>
                      <pre class="sheet-code"><code>${highlightCode(item.code)}</code></pre>
                    </div>`
                  )
                  .join("")}
              </div>
            </section>`
          )
          .join("")}
      </div>

      <div class="sheet-flow">
        <div class="flow-step"><strong>Tulis</strong><span>kode di editor</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-step"><strong>Jalankan</strong><span>java Main.java</span></div>
        <div class="flow-arrow">→</div>
        <div class="flow-step"><strong>Perbaiki</strong><span>baca error, ulangi</span></div>
      </div>

      <div class="lab-tip">
        ${icon("bookOpen")}
        <div><strong>Saran:</strong> jangan hafal semuanya. Gunakan cheatsheet sebagai teman saat latihan. Semakin sering menulis, semakin cepat sintaksnya terasa alami.</div>
      </div>
    </div>`;

    setDocumentMeta("Cheatsheet Java — JavaLab", "Referensi sintaks Java dasar: variabel, operator, percabangan, perulangan, array, method, dan class.");
  }

  /* ------------------------------------------------------------------------
     Panduan setup (#/setup) — isi dari assets/setup.js (window.SETUP)
     ------------------------------------------------------------------------ */

  function detectOS() {
    const p = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "").toLowerCase();
    if (p.includes("win")) return "windows";
    if (p.includes("mac") || p.includes("iphone") || p.includes("ipad")) return "macos";
    return "linux";
  }

  function setupCmds(cmds, prompt, title) {
    if (!cmds || !cmds.length) return "";
    return `<div class="terminal-block su-term">
      <div class="terminal-bar">${icon("terminal")} ${esc(title || "Terminal")}</div>
      <div class="terminal-body">${cmds
        .map((c) => `<div class="term-line su-cmd"><span class="term-prompt">${esc(prompt)}</span><span class="term-cmd">${esc(c)}</span><button type="button" class="su-copy" data-su-copy="${esc(c)}" aria-label="Salin perintah">${icon("copy")}</button></div>`)
        .join("")}</div>
    </div>`;
  }

  function renderSetup() {
    const S = window.SETUP;
    if (!S) { renderNotFound(); return; }
    const LSK = "anharlab.setup." + S.lang.toLowerCase();
    let done = {};
    try { done = JSON.parse(localStorage.getItem(LSK) || "{}"); } catch {}
    let os = localStorage.getItem("anharlab.setup.os") || detectOS();
    const LEVEL = { wajib: "Wajib", disarankan: "Disarankan", opsional: "Opsional" };
    const first = S.first;

    app.innerHTML = `<div class="page setup-page">
      <div class="page-head">
        <div class="page-head-copy">
          <div class="eyebrow">Persiapan</div>
          <h1>${esc(S.title)}.</h1>
          <p>${S.lead}</p>
        </div>
        <div class="head-actions">
          <a class="btn btn-secondary btn-sm" href="#/lesson/setup">${icon("book")} Materi: program pertama</a>
          <a class="btn btn-ghost btn-sm" href="#/playground">${icon("terminal")} Playground online</a>
        </div>
      </div>

      <section class="su-section">
        <div class="su-h"><span class="su-num">1</span><h2>Yang perlu diinstall</h2><span class="su-progress" id="suProgress"></span></div>
        <div class="su-needs">
          ${S.needs
            .map(
              (n, i) => `<label class="su-need lvl-${n.level}">
                <input type="checkbox" data-su-need="${i}" ${done[i] ? "checked" : ""}>
                <span class="su-need-ic">${n.icon}</span>
                <span class="su-need-body">
                  <span class="su-need-top"><strong>${esc(n.name)}</strong><span class="su-tag">${LEVEL[n.level] || n.level}</span></span>
                  <span class="su-need-why">${n.why}</span>
                  ${n.url ? `<a class="su-link" href="${n.url}" target="_blank" rel="noopener">${icon("external")} ${esc(n.link)}</a>` : ""}
                </span>
                <span class="su-check" aria-hidden="true">${icon("check")}</span>
              </label>`
            )
            .join("")}
        </div>
      </section>

      <section class="su-section">
        <div class="su-h"><span class="su-num">2</span><h2>Pasang ${esc(S.lang)}</h2></div>
        <div class="su-os" role="tablist" aria-label="Sistem operasi">
          ${Object.entries(S.os).map(([k, v]) => `<button type="button" role="tab" class="su-os-btn" data-su-os="${k}">${esc(v.label)}</button>`).join("")}
          <span class="su-os-hint">dipilih otomatis sesuai komputermu</span>
        </div>
        <ol class="su-steps" id="suSteps"></ol>
      </section>

      <section class="su-section">
        <div class="su-h"><span class="su-num">3</span><h2>Cek hasilnya</h2></div>
        <p>Kalau semua perintah di bawah menampilkan nomor versi (bukan pesan error), instalasimu berhasil.</p>
        ${renderBlock({ t: "terminal", title: "Terminal", lines: S.verify })}
      </section>

      <section class="su-section">
        <div class="su-h"><span class="su-num">4</span><h2>Siapkan editor</h2></div>
        <ol class="su-list">${S.editor.map((x) => `<li>${x}</li>`).join("")}</ol>
      </section>

      <section class="su-section">
        <div class="su-h"><span class="su-num">5</span><h2>Program pertama di komputermu</h2></div>
        <p>Buat folder proyek, lalu buat file <code>${esc(first.file)}</code> di dalamnya.</p>
        ${setupCmds(first.cmds, "$", "Terminal")}
        ${renderBlock({ t: "code", file: first.file, code: first.code, out: first.out })}
        <p>Jalankan dari folder yang sama:</p>
        ${setupCmds(first.run, "$", "Terminal")}
        <div class="callout tip"><p>${first.note}</p></div>
      </section>

      <section class="su-section">
        <div class="su-h"><span class="su-num">6</span><h2>Menjalankan situs kelas ini secara lokal</h2></div>
        <p>${S.site.html}</p>
        ${setupCmds(["python3 server.py"], "$", "Terminal · folder kelas")}
        <div class="callout info"><p>${S.site.need}</p></div>
      </section>

      <section class="su-section">
        <div class="su-h"><span class="su-num">?</span><h2>Kalau ada masalah</h2></div>
        <div class="su-trouble">
          ${S.trouble.map((t) => `<details class="su-q"><summary>${t.q}</summary><p>${t.a}</p></details>`).join("")}
        </div>
      </section>

      <div class="lab-tip">
        ${icon("spark")}
        <div><strong>Belum bisa memasang apa pun?</strong> Tidak apa-apa. Semua materi bisa dicoba dulu di <a href="#/playground">Playground</a>, lalu pasang alatnya saat kamu siap.</div>
      </div>
    </div>`;

    function drawSteps() {
      const o = S.os[os] || S.os.linux;
      $$("[data-su-os]").forEach((b) => { const on = b.dataset.suOs === os; b.classList.toggle("active", on); b.setAttribute("aria-selected", on); });
      $("#suSteps").innerHTML = o.steps
        .map((st) => `<li class="su-step"><h3>${esc(st.title)}</h3><p>${st.html}</p>${setupCmds(st.cmds, o.prompt, o.label === "Windows" ? "PowerShell" : "Terminal")}</li>`)
        .join("");
    }
    function drawProgress() {
      const req = S.needs.map((n, i) => [n, i]).filter(([n]) => n.level === "wajib");
      const ok = req.filter(([, i]) => done[i]).length;
      const el = $("#suProgress");
      el.textContent = ok === req.length ? "✓ alat wajib siap" : `${ok} dari ${req.length} alat wajib siap`;
      el.classList.toggle("ok", ok === req.length);
    }
    app.querySelector(".su-os").addEventListener("click", (e) => {
      const b = e.target.closest("[data-su-os]"); if (!b) return;
      os = b.dataset.suOs; localStorage.setItem("anharlab.setup.os", os); drawSteps();
    });
    app.querySelector(".su-needs").addEventListener("change", (e) => {
      const c = e.target.closest("[data-su-need]"); if (!c) return;
      done[c.dataset.suNeed] = c.checked; localStorage.setItem(LSK, JSON.stringify(done)); drawProgress();
    });
    app.querySelector(".setup-page").addEventListener("click", (e) => {
      const b = e.target.closest("[data-su-copy]"); if (!b) return;
      navigator.clipboard?.writeText(b.dataset.suCopy);
      b.classList.add("done"); setTimeout(() => b.classList.remove("done"), 1200);
    });
    drawSteps(); drawProgress();
    setDocumentMeta(`${S.title} — Anhar Lab`, `Cara memasang ${S.lang} di Windows, macOS, dan Linux: apa saja yang perlu diinstall, cara mengecek, dan solusi masalah umum.`);
  }

  function renderNotFound() {
    app.innerHTML = `<div class="page">
      <div style="max-width:560px;margin:10vh auto;text-align:center">
        <div class="eyebrow" style="justify-content:center">404</div>
        <h1 style="font-size:clamp(38px,6vw,62px);letter-spacing:-0.05em;margin-bottom:12px">Halaman tidak ditemukan.</h1>
        <p style="color:var(--muted);margin-bottom:24px">Sepertinya tautan ini tidak menuju materi mana pun. Kembali ke beranda dan pilih jalur belajarmu.</p>
        <a class="btn btn-primary" href="#/">${icon("home")} Kembali ke beranda</a>
      </div>
    </div>`;
    setDocumentMeta("Tidak ditemukan — JavaLab");
  }

  /* ------------------------------------------------------------------------
     Search
     ------------------------------------------------------------------------ */

  let searchIndex = [];
  let searchActive = 0;
  let searchResultsCache = [];

  function lessonSearchText(lesson) {
    const parts = [];
    lesson.blocks.forEach((block) => {
      [
        block.text,
        block.title,
        block.prompt,
        block.html,
        block.note,
        block.out,
        block.explain,
        block.file
      ].forEach((value) => {
        if (value) parts.push(stripTags(String(value)));
      });
      if (block.items) parts.push(block.items.map((item) => stripTags(String(item))).join(" "));
      if (block.head) parts.push(block.head.join(" "));
      if (block.rows) parts.push(block.rows.flat().map((cell) => stripTags(String(cell))).join(" "));
      if (block.questions) {
        block.questions.forEach((question) => {
          parts.push(question.q, question.explain || "", (question.options || []).join(" "));
        });
      }
      if (block.code) parts.push(block.code);
    });
    return parts.join(" ");
  }

  function buildSearchIndex() {
    searchIndex = [];
    LESSONS.forEach((lesson) => {
      const mod = MODULE_MAP.get(lesson.module);
      searchIndex.push({
        type: "Materi",
        title: lesson.title,
        meta: `${mod?.title || ""} · ${lesson.duration} menit`,
        url: `#/lesson/${lesson.id}`,
        icon: "bookOpen",
        text: `${lesson.title} ${lesson.subtitle} ${lesson.goals.join(" ")} ${mod?.title || ""} ${lessonSearchText(lesson)}`
      });
    });
    DATA.challenges.forEach((challenge) => {
      searchIndex.push({
        type: "Latihan",
        title: challenge.title,
        meta: `${challenge.topic} · ${challenge.level}`,
        url: `#/playground?challenge=${challenge.id}`,
        icon: "lab",
        text: `${challenge.title} ${challenge.prompt} ${challenge.topic} ${challenge.level}`
      });
    });
    DATA.cheatsheet.forEach((sheet) => {
      sheet.items.forEach((item) => {
        searchIndex.push({
          type: "Cheatsheet",
          title: `${sheet.title}: ${item.title}`,
          meta: "Referensi sintaks",
          url: "#/cheatsheet",
          icon: sheet.icon,
          text: `${sheet.title} ${item.title} ${item.code}`
        });
      });
    });
    [
      { type: "Halaman", title: "Beranda", meta: "Ringkasan kursus", url: "#/", icon: "home" },
      { type: "Halaman", title: "Playground", meta: "Tulis dan jalankan Java", url: "#/playground", icon: "terminal" },
      { type: "Halaman", title: "Latihan", meta: "Tantangan kode", url: "#/latihan", icon: "lab" },
      { type: "Halaman", title: "Cheatsheet", meta: "Referensi cepat", url: "#/cheatsheet", icon: "bookOpen" }
    ].forEach((page) => searchIndex.push({ ...page, text: `${page.title} ${page.meta}` }));
  }

  function openSearch() {
    const modal = $("#searchModal");
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const input = $("#searchInput");
    input.value = "";
    renderSearchResults("");
    setTimeout(() => input.focus(), 30);
  }

  function closeSearch() {
    const modal = $("#searchModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    $("#searchInput")?.blur();
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    let results;
    if (!q) {
      results = searchIndex.filter((item) => item.type === "Materi").slice(0, 6);
      results.push(...searchIndex.filter((item) => item.type === "Halaman"));
    } else {
      const terms = q.split(/\s+/).filter(Boolean);
      results = searchIndex
        .map((item) => {
          const hay = item.text.toLowerCase();
          let score = 0;
          terms.forEach((term) => {
            if (item.title.toLowerCase().includes(term)) score += 8;
            if (item.title.toLowerCase().startsWith(term)) score += 8;
            if (hay.includes(term)) score += 2;
          });
          return { item, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map((r) => r.item);
    }

    searchResultsCache = results;
    searchActive = 0;
    const container = $("#searchResults");
    if (!container) return;

    if (!results.length) {
      container.innerHTML = `<div class="search-empty"><strong>Tidak ada hasil untuk “${esc(query)}”.</strong>Coba kata kunci lain seperti “slice”, “error”, atau “perulangan”.</div>`;
      return;
    }

    let html = "";
    let lastType = "";
    results.forEach((item, index) => {
      if (item.type !== lastType) {
        html += `<div class="search-group-label">${item.type}</div>`;
        lastType = item.type;
      }
      html += `<a class="search-result ${index === 0 ? "active" : ""}" href="${item.url}" data-search-index="${index}">
        <span class="search-result-icon">${icon(item.icon)}</span>
        <span class="search-result-copy"><span class="search-result-title">${esc(item.title)}</span><span class="search-result-meta">${esc(item.meta || "")}</span></span>
        ${icon("arrowRight")}
      </a>`;
    });
    container.innerHTML = html;
  }

  function moveSearchActive(direction) {
    if (!searchResultsCache.length) return;
    searchActive = (searchActive + direction + searchResultsCache.length) % searchResultsCache.length;
    $$(".search-result").forEach((el, index) => el.classList.toggle("active", index === searchActive));
    const active = $(".search-result.active");
    active?.scrollIntoView({ block: "nearest" });
  }

  function chooseSearchResult(index) {
    const item = searchResultsCache[index];
    if (!item) return;
    closeSearch();
    if (location.hash === item.url) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    location.hash = item.url;
  }

  /* ------------------------------------------------------------------------
     Sidebar mobile, toast, copy
     ------------------------------------------------------------------------ */

  function openSidebar() {
    document.body.classList.add("menu-open");
    $("#menuBtn")?.setAttribute("aria-expanded", "true");
  }

  function closeSidebar() {
    document.body.classList.remove("menu-open");
    $("#menuBtn")?.setAttribute("aria-expanded", "false");
  }

  function showToast(message, type = "success") {
    const wrap = $("#toastWrap");
    if (!wrap) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    const iconName = type === "warning" ? "warning" : type === "info" ? "info" : "check";
    toast.innerHTML = `<span class="toast-icon">${icon(iconName)}</span><span>${esc(message)}</span>`;
    wrap.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("out");
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  async function copyText(text, notify = true) {
    try {
      await navigator.clipboard.writeText(text);
      if (notify) showToast("Kode disalin ke clipboard.", "success");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        if (notify) showToast("Kode disalin ke clipboard.", "success");
      } catch {
        if (notify) showToast("Tidak bisa menyalin otomatis. Pilih dan salin manual.", "warning");
      }
      ta.remove();
    }
  }

  function closeLineExplanations(blockEl) {
    if (!blockEl) return;
    blockEl.querySelectorAll(".cl-row.open").forEach((row) => {
      row.classList.remove("open");
      const line = row.querySelector(".cl-line");
      if (line) line.setAttribute("aria-expanded", "false");
      const exp = row.querySelector(".cl-exp");
      if (exp) {
        exp.hidden = true;
        exp.innerHTML = "";
      }
    });
    blockEl.querySelectorAll(".cl-row.rel").forEach((row) => row.classList.remove("rel"));
  }

  function openLineExplanation(blockEl, idx, toggle = false) {
    if (!blockEl) return;
    const targetIdx = Number(idx);
    const row = blockEl.querySelector(`.cl-row[data-line="${targetIdx}"]`);
    if (!row) return;
    if (toggle && row.classList.contains("open")) {
      closeLineExplanations(blockEl);
      return;
    }
    const data = codeExplain.get(blockEl.dataset.codeId);
    const ex = data && data.explanations[targetIdx];
    if (!ex) return;
    closeLineExplanations(blockEl);

    const explainable = [];
    data.explanations.forEach((item, i) => {
      if (item && data.lines[i].trim()) explainable.push(i);
    });
    const pos = explainable.indexOf(targetIdx);
    const prev = pos > 0 ? explainable[pos - 1] : null;
    const next = pos >= 0 && pos < explainable.length - 1 ? explainable[pos + 1] : null;
    const related = (ex.related || []).filter((n) => n >= 0 && n < data.lines.length && n !== targetIdx && data.lines[n].trim());

    row.classList.add("open");
    row.querySelector(".cl-line")?.setAttribute("aria-expanded", "true");
    related.forEach((n) => {
      const relRow = blockEl.querySelector(`.cl-row[data-line="${n}"]`);
      if (relRow) relRow.classList.add("rel");
    });

    const codeId = esc(blockEl.dataset.codeId);
    const relHtml = related.length
      ? `<div class="cl-exp-rel"><span>Lihat juga</span>${related.map((n) => `<button type="button" class="cl-jump" data-explain-code="${codeId}" data-line="${n}">baris ${n + 1}</button>`).join("")}</div>`
      : "";
    const navHtml = `<div class="cl-exp-nav">
      <button type="button" class="cl-nav" data-explain-code="${codeId}" ${prev != null ? `data-line="${prev}"` : "disabled"}>← Sebelumnya</button>
      <span>${pos + 1} / ${explainable.length}</span>
      <button type="button" class="cl-nav" data-explain-code="${codeId}" ${next != null ? `data-line="${next}"` : "disabled"}>Berikutnya →</button>
    </div>`;
    const exp = row.querySelector(".cl-exp");
    exp.innerHTML = `<div class="cl-exp-lbl">Penjelasan baris ${targetIdx + 1}</div><p>${window.AnharLabExplain ? window.AnharLabExplain.rich(ex.text) : esc(ex.text)}</p>${relHtml}${navHtml}`;
    exp.hidden = false;
    requestAnimationFrame(() => row.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  }

  /* ------------------------------------------------------------------------
     Event delegation
     ------------------------------------------------------------------------ */

  app.addEventListener("click", (event) => {
    const option = event.target.closest(".q-option");
    if (option) {
      handleOptionClick(option);
      return;
    }

    const lineBtn = event.target.closest(".cl-line[data-explain-code]");
    if (lineBtn) {
      openLineExplanation(lineBtn.closest(".code-lines"), lineBtn.dataset.line, true);
      return;
    }

    const jumpBtn = event.target.closest(".cl-jump[data-explain-code], .cl-nav[data-explain-code]");
    if (jumpBtn) {
      if (jumpBtn.disabled || !jumpBtn.dataset.line) return;
      openLineExplanation(jumpBtn.closest(".code-lines"), jumpBtn.dataset.line, false);
      return;
    }

    const copyBtn = event.target.closest("[data-copy-code]");
    if (copyBtn) {
      const block = codeStore.get(copyBtn.dataset.copyCode);
      if (block) copyText(block.code);
      return;
    }

    const tryBtn = event.target.closest("[data-try-code]");
    if (tryBtn) {
      const block = codeStore.get(tryBtn.dataset.tryCode);
      if (block) {
        pendingPlaygroundCode = block.code;
        pendingPlaygroundStdin = block.stdin || "";
        location.hash = "#/playground";
        showToast("Kode dimuat ke Playground.", "info");
      }
      return;
    }

    const quizBtn = event.target.closest("[data-quiz-check]");
    if (quizBtn) {
      if (quizBtn.dataset.quizReset) resetQuiz(quizBtn);
      else checkQuiz(quizBtn);
      return;
    }

    const fillBtn = event.target.closest("[data-fill-check]");
    if (fillBtn) {
      checkFill(fillBtn);
      return;
    }

    const moveBtn = event.target.closest("[data-order-move]");
    if (moveBtn) {
      moveOrderItem(moveBtn, moveBtn.dataset.orderMove);
      return;
    }

    const orderBtn = event.target.closest("[data-order-check]");
    if (orderBtn) {
      checkOrder(orderBtn);
      return;
    }

    const completeBtn = event.target.closest("#completeBtn");
    if (completeBtn) {
      completeLesson(completeBtn);
      return;
    }
  });

  app.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches(".fill-input")) {
      const id = event.target.dataset.fillInput;
      const btn = document.querySelector(`[data-fill-check="${id}"]`);
      btn?.click();
    }
  });

  // drag & drop urutan kode
  let dragSource = null;
  app.addEventListener("dragstart", (event) => {
    const item = event.target.closest(".order-item");
    if (!item) return;
    dragSource = item;
    item.classList.add("dragging");
    event.dataTransfer.effectAllowed = "move";
  });
  app.addEventListener("dragend", () => {
    dragSource?.classList.remove("dragging");
    $$(".order-item.drag-over").forEach((el) => el.classList.remove("drag-over"));
    dragSource = null;
  });
  app.addEventListener("dragover", (event) => {
    const item = event.target.closest(".order-item");
    if (!item || !dragSource || item === dragSource) return;
    event.preventDefault();
    $$(".order-item.drag-over").forEach((el) => el.classList.remove("drag-over"));
    item.classList.add("drag-over");
  });
  app.addEventListener("drop", (event) => {
    const item = event.target.closest(".order-item");
    if (!item || !dragSource || item === dragSource) return;
    event.preventDefault();
    const list = item.parentElement;
    const items = [...list.children];
    const from = items.indexOf(dragSource);
    const to = items.indexOf(item);
    if (from < to) list.insertBefore(dragSource, item.nextElementSibling);
    else list.insertBefore(dragSource, item);
    item.classList.remove("drag-over");
  });

  // Global UI
  $("#menuBtn")?.addEventListener("click", () => {
    if (document.body.classList.contains("menu-open")) closeSidebar();
    else openSidebar();
  });
  $("#sidebarClose")?.addEventListener("click", closeSidebar);
  $("#sidebarBackdrop")?.addEventListener("click", closeSidebar);
  $("#themeBtn")?.addEventListener("click", toggleTheme);
  $("#searchTrigger")?.addEventListener("click", openSearch);

  $("#searchModal")?.addEventListener("click", (event) => {
    if (event.target.closest("[data-close-search]")) closeSearch();
    const result = event.target.closest(".search-result");
    if (result) {
      event.preventDefault();
      chooseSearchResult(Number(result.dataset.searchIndex));
    }
  });

  $("#searchInput")?.addEventListener("input", (event) => {
    renderSearchResults(event.target.value);
  });

  $("#searchInput")?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      moveSearchActive(1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveSearchActive(-1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      chooseSearchResult(searchActive);
    }
  });

  document.addEventListener("keydown", (event) => {
    const modal = $("#searchModal");
    const isOpen = modal && !modal.hidden;

    if (event.key === "Escape") {
      if (isOpen) closeSearch();
      closeSidebar();
      return;
    }

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (isOpen) closeSearch();
      else openSearch();
      return;
    }

    if (event.key === "/" && !isOpen) {
      const tag = document.activeElement?.tagName;
      if (!["INPUT", "TEXTAREA", "SELECT"].includes(tag) && !document.activeElement?.isContentEditable) {
        event.preventDefault();
        openSearch();
      }
    }
  });

  window.addEventListener("hashchange", handleRoute);
  window.addEventListener("resize", debounce(() => {
    if (window.innerWidth > 1100) closeSidebar();
  }, 120));

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  hydrateStaticIcons();
  initTheme();
  buildSearchIndex();
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  handleRoute();
})();
