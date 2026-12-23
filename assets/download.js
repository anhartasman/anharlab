/* Halaman unduh Anhar Lab — mengambil aset dari rilis GitHub terbaru. */
(() => {
  "use strict";

  const REPO = "anhartasman/anharlab";
  const RELEASES_URL = `https://github.com/${REPO}/releases`;
  const API_URL = `https://api.github.com/repos/${REPO}/releases/latest`;
  const runtime = window.AnharLabRuntime || { isDesktop: Boolean(window.__ANHARLAB_DESKTOP__) };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => [...document.querySelectorAll(sel)];

  const FEATURE_LABELS = {
    playground: "Playground",
    latihan: "Latihan kode",
    "live-coding": "Live Coding di slide",
    praktikum: "Praktikum susun kode",
    ujian: "Ujian kode",
    kode: "menjalankan kode"
  };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[c]));
  }

  function formatSize(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    const units = ["B", "KB", "MB", "GB"];
    let value = bytes;
    let i = 0;
    while (value >= 1024 && i < units.length - 1) { value /= 1024; i++; }
    return `${value >= 10 || i === 0 ? Math.round(value) : value.toFixed(1)} ${units[i]}`;
  }

  /* ---------- Banner konteks ---------- */
  const params = new URLSearchParams(location.search);
  const from = params.get("from");
  if (runtime.isDesktop) {
    $("#desktopBanner")?.classList.add("show");
  } else if (from) {
    const label = FEATURE_LABELS[from] || "menjalankan kode";
    const banner = $("#gateBanner");
    if (banner) {
      banner.classList.add("show");
      const text = $("#gateText");
      if (text) {
        text.innerHTML = `<b>${esc(label)}</b> membutuhkan aplikasi desktop Anhar Lab. Di versi web, kode tidak dijalankan di server — unduh aplikasinya agar kode Go &amp; Java berjalan di komputermu.`;
      }
    }
  }

  /* ---------- Deteksi OS ---------- */
  function detectOS() {
    const ua = String(
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      navigator.userAgent ||
      ""
    ).toLowerCase();
    if (/android/.test(ua)) return "android";
    if (/win/.test(ua)) return "windows";
    if (/mac|iphone|ipad|ipod/.test(ua)) return "macos";
    if (/linux|x11|cros/.test(ua)) return "linux";
    return "windows";
  }

  const detected = detectOS();
  if (["windows", "macos", "linux"].includes(detected)) {
    const card = $(`.pcard[data-os="${detected}"]`);
    card?.classList.add("recommended");
    const rec = card?.querySelector(".rec");
    if (rec) rec.hidden = false;
  }

  /* ---------- Pilih aset rilis ---------- */
  function pickAsset(assets, include, exclude = []) {
    return assets.find((a) => {
      const n = a.name.toLowerCase();
      if (n.endsWith(".sig") || n.endsWith(".json")) return false;
      if (exclude.some((re) => re.test(n))) return false;
      return include.some((re) => re.test(n));
    });
  }

  function setLink(key, asset, label, fallbackLabel = "Belum tersedia") {
    const el = $(`[data-download="${key}"]`);
    if (!el) return;
    el.classList.remove("loading", "unavailable", "ready");
    if (asset) {
      el.href = asset.browser_download_url;
      el.target = "_blank";
      el.rel = "noopener";
      el.textContent = label;
      el.classList.add("ready");
    } else {
      el.href = RELEASES_URL;
      el.target = "_blank";
      el.rel = "noopener";
      el.textContent = fallbackLabel;
      el.classList.add("unavailable");
    }
  }

  function setCaption(os, asset, filenameOnly = false) {
    const el = $(`[data-file="${os}"]`);
    if (!el) return;
    if (!asset) {
      el.textContent = "Belum ada berkas untuk perangkat ini pada rilis terbaru.";
      return;
    }
    const size = formatSize(asset.size);
    el.innerHTML = filenameOnly
      ? `<code>${esc(asset.name)}</code>${size ? ` · ${esc(size)}` : ""}`
      : `Berkas: <code>${esc(asset.name)}</code>${size ? ` · ${esc(size)}` : ""}`;
  }

  function setAlt(key, asset, label) {
    const el = $(`[data-download="${key}"]`);
    if (!el) return;
    if (asset) {
      el.hidden = false;
      el.href = asset.browser_download_url;
      el.target = "_blank";
      el.rel = "noopener";
      el.textContent = label;
    } else {
      el.hidden = true;
    }
  }

  function renderRelease(release) {
    const assets = Array.isArray(release.assets) ? release.assets : [];
    const status = $("#releaseStatus");
    const date = release.published_at
      ? new Date(release.published_at).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })
      : "";
    if (status) {
      status.innerHTML = `Rilis terbaru: <b>${esc(release.tag_name || release.name || "—")}</b>${date ? ` · ${esc(date)}` : ""} · <a href="${esc(release.html_url || RELEASES_URL)}" target="_blank" rel="noopener">catatan rilis</a>`;
    }

    // Windows
    const winExe = pickAsset(assets, [/\.exe$/], [/arm64/]);
    const winMsi = pickAsset(assets, [/\.msi$/], [/arm64/]);
    const winPrimary = winExe || winMsi;
    setLink("windows", winPrimary, winExe ? "⬇️ Unduh untuk Windows" : "⬇️ Unduh untuk Windows (.msi)");
    if (winExe && winMsi) setAlt("windows-alt", winMsi, "Unduh versi MSI (.msi)");
    else setAlt("windows-alt", null);
    setCaption("windows", winPrimary);

    // macOS
    const dmgAssets = assets.filter((a) => {
      const n = a.name.toLowerCase();
      return (n.endsWith(".dmg") || (n.endsWith(".app.tar.gz") && !n.endsWith(".sig"))) && !n.endsWith(".sig");
    });
    const dmgOnly = dmgAssets.filter((a) => a.name.toLowerCase().endsWith(".dmg"));
    const macPool = dmgOnly.length ? dmgOnly : dmgAssets;
    const macUniversal = macPool.find((a) => /universal/.test(a.name.toLowerCase()));
    const macArm = macPool.find((a) => /(aarch64|arm64)/.test(a.name.toLowerCase()));
    const macIntel = macPool.find((a) => /(x64|x86_64|intel|amd64)/.test(a.name.toLowerCase()) && !/(aarch64|arm64)/.test(a.name.toLowerCase()));
    let macPrimary = macUniversal || macArm || macIntel || macPool[0] || null;
    let macPrimaryLabel = "⬇️ Unduh untuk macOS";
    if (macPrimary) {
      const n = macPrimary.name.toLowerCase();
      if (macPrimary === macUniversal) macPrimaryLabel = "⬇️ Unduh untuk macOS (Universal)";
      else if (macPrimary === macArm) macPrimaryLabel = "⬇️ Unduh untuk Apple Silicon";
      else if (macPrimary === macIntel) macPrimaryLabel = "⬇️ Unduh untuk Mac Intel";
    }
    setLink("macos", macPrimary, macPrimaryLabel);
    setCaption("macos", macPrimary);
    if (macPrimary && macArm && macIntel && macPrimary !== macIntel) {
      setAlt("macos-intel", macIntel, "Unduh untuk Mac Intel");
    } else if (macPrimary && macPrimary === macIntel) {
      // sudah menjadi tombol utama
      setAlt("macos-intel", null);
    } else {
      const intelAlt = macIntel && macIntel !== macPrimary ? macIntel : null;
      setAlt("macos-intel", intelAlt, "Unduh untuk Mac Intel");
    }

    // Linux
    const appImage = pickAsset(assets, [/\.appimage$/]);
    const deb = pickAsset(assets, [/\.deb$/]);
    const linuxPrimary = appImage || deb;
    setLink("linux", linuxPrimary, appImage ? "⬇️ Unduh AppImage" : "⬇️ Unduh paket .deb");
    setCaption("linux", linuxPrimary);
    if (appImage && deb) setAlt("linux-deb", deb, "Unduh paket .deb");
    else setAlt("linux-deb", null);

    // Paket lab offline
    const offline = pickAsset(assets, [/offline/, /lab[-_ ]?pack/, /toolchain/]);
    setLink("offline", offline, "⬇️ Unduh Paket Lab Offline");
  }

  function renderEmpty(message) {
    const status = $("#releaseStatus");
    if (status) {
      status.innerHTML = `${esc(message)} · <a href="${RELEASES_URL}" target="_blank" rel="noopener">halaman rilis GitHub</a>`;
    }
    ["windows", "macos", "linux", "offline"].forEach((key) => setLink(key, null, "", "Belum tersedia"));
    ["windows-alt", "macos-intel", "linux-deb"].forEach((key) => setAlt(key, null));
    ["windows", "macos", "linux"].forEach((key) => {
      const el = $(`[data-file="${key}"]`);
      if (el) el.textContent = "Rilis pertama belum tersedia. Tautan unduhan akan muncul otomatis setelah installer dipublikasikan di GitHub Releases.";
    });
  }

  async function loadRelease() {
    try {
      const response = await fetch(API_URL, {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store"
      });
      if (response.status === 404) {
        renderEmpty("Belum ada rilis publik");
        return;
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const release = await response.json();
      renderRelease(release);
    } catch (error) {
      renderEmpty("Tidak bisa mengambil informasi rilis terbaru");
    }
  }

  loadRelease();
})();
