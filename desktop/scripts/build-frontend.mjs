// Menyusun folder dist/ untuk aplikasi Tauri dari situs web di root repo.
// Hanya file web yang disalin — server.py, dokumentasi, dan source Tauri tidak ikut.

import { cp, mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const desktopDir = path.resolve(scriptDir, "..");
const repoRoot = path.resolve(desktopDir, "..");
const distDir = path.resolve(desktopDir, "dist");

const ENTRIES = ["index.html", "download.html", "assets", "golang", "java", "python", "matematika"];
const SKIP_FILES = new Set([".DS_Store", "Thumbs.db", "server.py"]);
const SKIP_EXT = /\.(md|pyc|pyo|map)$/i;

async function copyFiltered(src, dest) {
  const info = await stat(src);
  if (info.isDirectory()) {
    await mkdir(dest, { recursive: true });
    const entries = await readdir(src, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith(".") || entry.name === "__pycache__" || entry.name === "node_modules") continue;
      await copyFiltered(path.join(src, entry.name), path.join(dest, entry.name));
    }
    return;
  }
  if (SKIP_FILES.has(path.basename(src)) || SKIP_EXT.test(src)) return;
  await cp(src, dest);
}

async function main() {
  await rm(distDir, { recursive: true, force: true });
  await mkdir(distDir, { recursive: true });

  for (const entry of ENTRIES) {
    const src = path.join(repoRoot, entry);
    const dest = path.join(distDir, entry);
    try {
      await stat(src);
    } catch {
      console.warn(`[build-frontend] lewati (tidak ada): ${entry}`);
      continue;
    }
    await copyFiltered(src, dest);
  }

  // Pastikan file wajib ada.
  const required = ["index.html", "download.html", "assets/runtime.js", "golang/index.html", "java/index.html"];
  for (const rel of required) {
    try {
      await stat(path.join(distDir, rel));
    } catch {
      throw new Error(`File wajib tidak ditemukan di dist/: ${rel}`);
    }
  }

  console.log(`[build-frontend] dist siap di ${path.relative(repoRoot, distDir)}/`);
}

main().catch((error) => {
  console.error("[build-frontend] GAGAL:", error.message);
  process.exit(1);
});
