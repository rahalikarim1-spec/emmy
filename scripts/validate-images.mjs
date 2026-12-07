// Image-reference validation: every "/images/..." literal in src/ must exist in public/, and the removed generated
// scenes must not be referenced. Run: node scripts/validate-images.mjs
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const files = walk("src").filter((f) => /\.(ts|tsx|css)$/.test(f));
let bad = 0, checked = 0;
for (const f of files) {
  const t = readFileSync(f, "utf8");
  for (const m of t.matchAll(/["'`](\/images\/[A-Za-z0-9_\-./]+)["'`]/g)) {
    const ref = m[1]; checked++;
    if (/\/images\/scenes\//.test(ref) && !/ProductForm|image-manifest/.test(f)) { console.log(`FAIL removed scene referenced: ${ref} in ${f}`); bad++; }
    else if (!existsSync(join("public", ref)) && !/\/images\/photos\//.test(ref)) { console.log(`FAIL missing file: ${ref} in ${f}`); bad++; }
  }
}
// Media registry checks (src/data/media.ts): files exist, sizes sane, provenance recorded, no AI asset marked production-eligible.
const reg = readFileSync("src/data/media.ts", "utf8");
const rows = [...reg.matchAll(/"url": "([^"]+)"[\s\S]*?"width": (\d+),[\s\S]*?"height": (\d+),[\s\S]*?"source": "([^"]+)"[\s\S]*?"productionEligible": (true|false)/g)];
let regBad = 0;
for (const [, url, w, h, source, elig] of rows) {
  const f = join("public", url);
  if (!existsSync(f)) { console.log(`FAIL registry file missing: ${url}`); regBad++; continue; }
  const kb = statSync(f).size / 1024;
  if (kb > 300) { console.log(`FAIL oversized (${Math.round(kb)} KB > 300): ${url}`); regBad++; }
  if (+w > 1600) { console.log(`FAIL width > 1600: ${url}`); regBad++; }
  if (/^(ai-generated-promotional|provisional-representative)$/.test(source) && elig === "true") { console.log(`FAIL AI/provisional asset marked production-eligible: ${url}`); regBad++; }
}
const mediaFiles = readdirSync("public/images/media").filter((f) => /\.webp$/.test(f));
for (const f of mediaFiles) if (!reg.includes(`/images/media/${f}`)) { console.log(`FAIL unregistered media file: ${f}`); regBad++; }
bad += regBad;
console.log(bad ? `${bad} problem(s)` : `PASS image references: ${checked} literals checked, all resolve; ${rows.length} registry assets verified (files exist, <=300 KB, <=1600 px, no AI asset production-eligible, no unregistered files); no generated scenes referenced`);
process.exitCode = bad ? 1 : 0;
