/* ==========================================================================
   Anhar Lab runtime bridge — dipakai oleh versi WEB dan aplikasi TAURI.

   Tiga mode:
   1. Aplikasi Tauri (window.__TAURI__ tersedia):
        fetch("/api/...") diteruskan ke command Rust `api_request`
        sehingga Go, Java & Python dijalankan di komputer pengguna.
   2. Browser di localhost / 127.0.0.1 / [::1] (peserta menjalankan server.py):
        gate dilewati; fetch("/api/...") memakai backend lokal server.py.
   3. Browser remote (web publik):
        fitur yang menjalankan kode diarahkan ke download.html
        (aplikasi desktop), bukan dijalankan di server.
   ========================================================================== */

(() => {
  "use strict";

  const scriptEl = document.currentScript;
  const scriptUrl = scriptEl && scriptEl.src ? scriptEl.src : new URL("assets/runtime.js", location.href).href;
  const rootUrl = new URL("../", scriptUrl);
  const nativeFetch = window.fetch ? window.fetch.bind(window) : null;

  const tauri = window.__TAURI__;
  const invoke = tauri && tauri.core && typeof tauri.core.invoke === "function"
    ? tauri.core.invoke.bind(tauri.core)
    : null;
  const isDesktop = Boolean(invoke);

  // Origin loopback = browser lokal peserta (mis. http://localhost:8000 dengan server.py).
  // Dianggap lokal hanya jika bukan aplikasi Tauri (Tauri memakai host "localhost" juga).
  function isLoopbackHost(hostname) {
    const host = String(hostname || "").toLowerCase();
    return (
      host === "localhost" ||
      host.endsWith(".localhost") ||
      host === "::1" ||
      host === "[::1]" ||
      /^127(?:\.\d{1,3}){3}$/.test(host)
    );
  }

  const isLocalBrowser = !isDesktop && isLoopbackHost(location.hostname);
  const canRunCode = isDesktop || isLocalBrowser;

  window.__ANHARLAB_DESKTOP__ = isDesktop;

  let redirecting = false;

  function downloadUrl(feature) {
    const url = new URL("download.html", rootUrl);
    if (feature) url.searchParams.set("from", String(feature));
    return url.href;
  }

  function openDownload(feature) {
    if (isDesktop) return true;
    if (redirecting) return false;
    redirecting = true;
    window.location.assign(downloadUrl(feature));
    return false;
  }

  function requireRuntime(feature) {
    if (canRunCode) return true;
    return openDownload(feature);
  }

  window.AnharLabRuntime = {
    isDesktop,
    isLocalhost: isLocalBrowser,
    canRunCode,
    downloadUrl,
    openDownload,
    requireDesktop: requireRuntime,
    requireRuntime
  };

  /* ---------------------------------------------------------------------
     Browser remote: gate semua hal yang menjalankan kode.
     Browser localhost (isLocalBrowser) TIDAK masuk blok ini — ia memakai
     backend lokal server.py lewat fetch biasa.
     --------------------------------------------------------------------- */

  if (!canRunCode) {
    const BLOCKED_HASHES = [/^#\/playground(\/|\?|$)/, /^#\/latihan(\/|\?|$)/];

    function gateHash(feature) {
      if (BLOCKED_HASHES.some((re) => re.test(location.hash || ""))) {
        openDownload(feature || "playground");
        return true;
      }
      return false;
    }

    gateHash("playground");
    window.addEventListener("hashchange", () => gateHash("playground"));
    window.addEventListener("popstate", () => gateHash("playground"));

    // Tombol/alat di slide yang membuka atau menjalankan kode.
    const GATED_CLICKS = [
      ['#teachDock [data-tool="code"]', "live-coding"],
      ["#lpRun", "live-coding"],
      ["#lpRun2", "live-coding"],
      ["#lpFmt", "live-coding"],
      [".pk-run", "praktikum"],
      [".pk-run2", "praktikum"],
      [".ex-run", "ujian"],
      [".py-run", "live-coding"]
    ];

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      for (const [selector, feature] of GATED_CLICKS) {
        if (target.closest(selector)) {
          event.preventDefault();
          event.stopImmediatePropagation();
          openDownload(feature);
          return;
        }
      }
    }, true);

    // Pintasan E pada slide = buka Live Coding.
    document.addEventListener("keydown", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (!document.getElementById("labPanel")) return;
      const t = event.target instanceof Element ? event.target : null;
      if (t && (t.closest("input, textarea, select, [contenteditable]") || t.isContentEditable)) return;
      if (event.key && event.key.toLowerCase() === "e") {
        event.preventDefault();
        event.stopImmediatePropagation();
        openDownload("live-coding");
      }
    }, true);

    // Backstop: panggilan API apa pun di browser = butuh aplikasi desktop.
    if (nativeFetch) {
      window.fetch = function (input, init) {
        let url;
        try {
          const raw = typeof input === "string" ? input : input instanceof Request ? input.url : String(input);
          url = new URL(raw, location.href);
        } catch {
          url = null;
        }
        if (url && url.pathname.startsWith("/api/")) {
          openDownload("kode");
          return Promise.reject(new Error("Fitur menjalankan kode tersedia di aplikasi desktop Anhar Lab."));
        }
        return nativeFetch(input, init);
      };
    }
  }

  /* ---------------------------------------------------------------------
     Desktop (Tauri): jembatan fetch("/api/...") -> Rust invoke()
     --------------------------------------------------------------------- */

  if (isDesktop) {
    window.fetch = async function (input, init) {
      const options = init || {};
      let url;
      try {
        const raw = typeof input === "string" ? input : input instanceof Request ? input.url : String(input);
        url = new URL(raw, location.href);
      } catch {
        return nativeFetch ? nativeFetch(input, init) : Promise.reject(new Error("URL tidak valid"));
      }

      if (!url.pathname.startsWith("/api/")) {
        return nativeFetch ? nativeFetch(input, init) : Promise.reject(new Error("fetch tidak tersedia"));
      }

      const method = String(options.method || (input instanceof Request ? input.method : "GET")).toUpperCase();
      let body = null;
      if (options.body != null) {
        if (typeof options.body === "string") {
          try { body = JSON.parse(options.body); } catch { body = options.body; }
        } else {
          body = options.body;
        }
      }

      try {
        const response = await invoke("api_request", {
          method,
          path: url.pathname,
          body
        });
        const status = response && Number.isFinite(response.status) ? response.status : 200;
        const payload = response && response.body !== undefined ? response.body : {};
        return new Response(JSON.stringify(payload), {
          status,
          headers: { "Content-Type": "application/json; charset=utf-8" }
        });
      } catch (error) {
        return new Response(
          JSON.stringify({
            ok: false,
            error: "Gagal menghubungi mesin lokal Anhar Lab: " + (error && error.message ? error.message : String(error))
          }),
          { status: 500, headers: { "Content-Type": "application/json; charset=utf-8" } }
        );
      }
    };
  }
})();
