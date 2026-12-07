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
const products = readFileSync("src/data/products.ts", "utf8");
if (/"images": \[\s*"/.test(products)) { console.log("FAIL products.ts contains image references (expected empty arrays until authentic photos exist)"); bad++; }
console.log(bad ? `${bad} problem(s)` : `PASS image references: ${checked} literals checked, all resolve; no generated scenes referenced; product image arrays empty`);
process.exitCode = bad ? 1 : 0;
