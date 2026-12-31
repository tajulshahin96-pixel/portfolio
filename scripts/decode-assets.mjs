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
  "client-limelight-studio.png.b64": "public/images/clients/limelight-studio.png",
  "client-chef-decor-bd.png.b64": "public/images/clients/chef-decor-bd.png",
  "client-munshi-point.png.b64": "public/images/clients/munshi-point.png",
  "client-ai-batah-express.png.b64": "public/images/clients/ai-batah-express.png",
  "client-veloura-fashion.png.b64": "public/images/clients/veloura-fashion.png",
  "client-nourin-fashion-zone.png.b64": "public/images/clients/nourin-fashion-zone.png",
  "client-euro-cleaning.png.b64": "public/images/clients/euro-cleaning.png",
  "client-chakri-hub.png.b64": "public/images/clients/chakri-hub.png",
  "client-bangla-career.png.b64": "public/images/clients/bangla-career.png",
  "client-food-for-health.svg.b64": "public/images/clients/food-for-health.svg",
  "client-index-sales-center.png.b64": "public/images/clients/index-sales-center.png",
  "blog-facebook-ads-cost.jpg.b64": "public/images/blog/facebook-ads-cost-bangladesh.jpg",
  "blog-meta-capi.jpg.b64": "public/images/blog/meta-capi-setup.jpg",
  "blog-cod-delivery.jpg.b64": "public/images/blog/cod-order-delivery.jpg",
  "blog-creative-targeting.jpg.b64": "public/images/blog/facebook-ads-creative-targeting.jpg",
  "blog-cod-delivered-roas.jpg.b64": "public/images/blog/cod-delivered-roas.jpg",
};

for (const [src, dest] of Object.entries(mapping)) {
  const encoded = readFileSync(join(root, "assets", src), "utf8");
  const target = join(root, dest);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, Buffer.from(encoded, "base64"));
}
console.log(`Decoded ${Object.keys(mapping).length} brand assets.`);
