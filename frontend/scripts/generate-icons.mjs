import sharp from "sharp";
import { mkdirSync } from "node:fs";

const src = "public/icons/logo-source.png";
mkdirSync("public/icons", { recursive: true });

const targets = [
  { file: "public/icons/icon-192.png", size: 192 },
  { file: "public/icons/icon-512.png", size: 512 },
  { file: "public/icons/icon-maskable-512.png", size: 512, padding: 0.15 },
  { file: "public/apple-touch-icon.png", size: 180 },
  { file: "public/favicon-32.png", size: 32 },
  { file: "public/favicon-16.png", size: 16 },
];

for (const t of targets) {
  const img = sharp(src);
  if (t.padding) {
    const inner = Math.round(t.size * (1 - t.padding * 2));
    await sharp(src)
      .resize(inner, inner)
      .extend({
        top: Math.round((t.size - inner) / 2),
        bottom: Math.round((t.size - inner) / 2),
        left: Math.round((t.size - inner) / 2),
        right: Math.round((t.size - inner) / 2),
        background: { r: 0, g: 0, b: 0, alpha: 1 },
      })
      .png()
      .toFile(t.file);
  } else {
    await img.resize(t.size, t.size).png().toFile(t.file);
  }
  console.log("generated", t.file);
}
