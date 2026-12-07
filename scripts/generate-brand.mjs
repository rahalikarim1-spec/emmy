// Raster derivatives of the Get & Go brand SVGs (run after scripts/generate-brand.py): node scripts/generate-brand.mjs
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
const d = "public/images/brand";
const svg = (n) => readFileSync(`${d}/${n}`);
const webp = async (src, h, out) => { const r = await sharp(svg(src), { density: 400 }).resize({ height: h }).webp({ quality: 90, alphaQuality: 100 }).toBuffer({ resolveWithObject: true }); writeFileSync(`${d}/${out}`, r.data); console.log(out, r.info.width + "x" + r.info.height, r.data.length + "B"); };
// 2x pixel density of the displayed sizes (desktop 40px, mobile 32px, footer 56px high).
await webp("getngo-logo-horizontal.svg", 80, "getngo-logo-desktop.webp");
await webp("getngo-logo-compact.svg", 64, "getngo-logo-mobile.webp");
await webp("getngo-logo-horizontal.svg", 112, "getngo-logo-footer.webp");
const png = async (size, out, bg) => { const r = await sharp(svg("getngo-icon.svg"), { density: 600 }).resize(size, size).png().toBuffer(); writeFileSync(`${d}/${out}`, r); console.log(out, size + "x" + size, r.length + "B"); };
await png(512, "getngo-icon.png");
await png(180, "getngo-apple-touch-icon.png");
// Social share image 1200x630: violet canvas, centred logo, tagline.
const logo = await sharp(svg("getngo-logo-horizontal.svg"), { density: 600 }).resize({ width: 760 }).png().toBuffer();
const tag = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="90"><text x="600" y="60" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="34" letter-spacing="8" fill="#FFE39A">DISCOVER. BOOK. GO.</text></svg>`);
const social = await sharp({ create: { width: 1200, height: 630, channels: 4, background: "#3B0D5C" } }).composite([{ input: logo, top: 190, left: 220 }, { input: tag, top: 400, left: 0 }]).png().toBuffer();
writeFileSync(`${d}/getngo-social.png`, social); console.log("getngo-social.png 1200x630", social.length + "B");
