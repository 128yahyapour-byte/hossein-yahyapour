/**
 * One-shot avatar optimizer: converts public/avatar.png into a slim
 * public/avatar.webp sized for its display slot (~320px wide @3x) and
 * removes the heavy PNG. Run by .github/workflows/optimize-avatar.yml.
 * No-ops when only the WebP exists.
 */
import { existsSync, rmSync } from "node:fs";
import sharp from "sharp";

const SRC = "public/avatar.png";
const OUT = "public/avatar.webp";

if (!existsSync(SRC)) {
  console.log("optimize-avatar: no avatar.png, nothing to do.");
  process.exit(0);
}

const meta = await sharp(SRC).metadata();
const width = Math.min(1100, meta.width ?? 1100);

await sharp(SRC)
  .resize({ width, withoutEnlargement: true })
  .webp({ quality: 80, alphaQuality: 90 })
  .toFile(OUT);

rmSync(SRC);

const kb = ((await import("node:fs")).statSync(OUT).size / 1024).toFixed(0);
console.log(`optimize-avatar: wrote ${OUT} (${width}×, ${kb} KB) and removed the PNG.`);
