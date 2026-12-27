// Binary brand assets (logo icons, OG image, case-study photography) are
// stored base64-encoded in /assets so they can travel through text-only
// tooling, and decoded into place before every build.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const mapping = {
  "icon.png.b64": "src/app/icon.png",
  "apple-icon.png.b64": "src/app/apple-icon.png",
  "favicon.ico.b64": "src/app/favicon.ico",
  "public-icon.png.b64": "public/icon.png",
  "og-image.png.b64": "public/og-image.png",
  "case-fashion.jpg.b64": "public/images/case_fashion.jpg",
  "case-b2b.jpg.b64": "public/images/case_b2b.jpg",
  "case-fitness.jpg.b64": "public/images/case_fitness.jpg",
};

for (const [src, dest] of Object.entries(mapping)) {
  const encoded = readFileSync(join(root, "assets", src), "utf8");
  const target = join(root, dest);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, Buffer.from(encoded, "base64"));
}
console.log(`Decoded ${Object.keys(mapping).length} brand assets.`);
