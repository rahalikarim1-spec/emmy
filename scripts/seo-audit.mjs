// Crawls a running server from "/" and audits indexability + internal linking.
// Usage: BASE=http://localhost:3102 node scripts/seo-audit.mjs   (server should run with ALLOW_INDEXING unset or true)
import { writeFileSync } from "node:fs";
const BASE = process.env.BASE || "http://localhost:3000";
const SITE = process.env.SITE_URL || "https://sawasdeethaitrip.com";
const get = async (u) => { const r = await fetch(BASE + u, { redirect: "manual" }); return { status: r.status, html: r.status === 200 ? await r.text() : "" }; };
const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ").trim();

const pages = new Map(); // path -> info
const inbound = new Map(); // path -> Set of source paths (links inside <main> only)
const queue = ["/"]; const seen = new Set(["/"]);
const broken = []; const generic = [];
const skip = /^\/(api|admin|booking|checkout)|\.(svg|png|jpg|xml|txt|ico)$/;
while (queue.length) {
  const path = queue.shift();
  const { status, html } = await get(path);
  if (status !== 200) { broken.push(`${path} → ${status}`); continue; }
  const info = {
    title: strip((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || ""),
    desc: (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "",
    canonical: (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || "",
    robots: [...html.matchAll(/<meta name="robots" content="([^"]*)"/g)].map((m) => m[1]),
    h1: [...html.matchAll(/<h1[\s>]/g)].length,
    breadcrumb: /aria-label="Breadcrumb"/.test(html),
    ld: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
    related: (html.match(/Related experiences/g) || []).length,
    productCards: (html.match(/<article/g) || []).length,
  };
  pages.set(path, info);
  const main = (html.match(/<main[\s\S]*<\/main>/) || [html])[0];
  for (const m of html.matchAll(/<a\b[^>]*?href="([^"#?][^"]*)"[^>]*>([\s\S]*?)<\/a>/g)) {
    let href = m[1].replace(/&amp;/g, "&");
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const clean = href.split("#")[0].split("?")[0] || "/";
    const text = strip(m[2]);
    if (/^(click here|here|read more|more|learn more)$/i.test(text)) generic.push(`${path} → "${text}" (${href})`);
    if (main.includes(m[0])) { if (!inbound.has(clean)) inbound.set(clean, new Set()); inbound.get(clean).add(path); }
    if (!seen.has(clean) && !skip.test(clean)) { seen.add(clean); queue.push(clean); }
  }
}
const out = []; const flag = (ok, msg) => { out.push(`${ok ? "PASS" : "FAIL"}  ${msg}`); return ok; };
const list = [...pages.entries()];
const utility = new Set(["/experiences", "/favorites", "/my-bookings", "/contact"]);
const content = list.filter(([p]) => !utility.has(p));

flag(broken.length === 0, `internal links resolve (crawled ${pages.size} pages)` + (broken.length ? ": " + broken.join("; ") : ""));
const dupe = (arr) => arr.filter((v, i) => arr.indexOf(v) !== i);
const tDup = dupe(content.map(([, i]) => i.title)); flag(tDup.length === 0, "unique <title> across content pages" + (tDup.length ? ": " + [...new Set(tDup)].join(" | ") : ""));
const dDup = dupe(content.map(([, i]) => i.desc)); flag(dDup.length === 0, "unique meta descriptions" + (dDup.length ? ": " + [...new Set(dDup)].join(" | ") : ""));
flag(content.every(([, i]) => i.title && i.desc), "every content page has title + description");
const longT = content.filter(([, i]) => i.title.length > 65); out.push(`INFO  titles >65 chars: ${longT.length}` + longT.map(([p, i]) => ` ${p}(${i.title.length})`).join(""));
const longD = content.filter(([, i]) => i.desc.length > 165); out.push(`INFO  descriptions >165 chars: ${longD.length}` + longD.map(([p, i]) => ` ${p}(${i.desc.length})`).join(""));
const shortD = content.filter(([, i]) => i.desc.length < 70); out.push(`INFO  descriptions <70 chars: ${shortD.length}` + shortD.map(([p]) => ` ${p}`).join(""));
const badCanon = list.filter(([p, i]) => i.canonical.replace(/\/$/, "") !== (SITE + (p === "/" ? "" : p))); flag(badCanon.length === 0, "canonical = site URL + path (no query)" + (badCanon.length ? ": " + badCanon.map(([p, i]) => `${p}→${i.canonical}`).join("; ") : ""));
const badH1 = list.filter(([, i]) => i.h1 !== 1); flag(badH1.length === 0, "exactly one <h1> per page" + (badH1.length ? ": " + badH1.map(([p, i]) => `${p}=${i.h1}`).join("; ") : ""));
const noBc = list.filter(([p, i]) => p !== "/" && !i.breadcrumb); flag(noBc.length === 0, "breadcrumbs on every non-home page" + (noBc.length ? ": " + noBc.map(([p]) => p).join(", ") : ""));
const products = list.filter(([p]) => p.startsWith("/experiences/"));
flag(products.length === 13, `13 product pages crawled (got ${products.length})`);
const canonSet = new Set(products.map(([, i]) => i.canonical)); flag(canonSet.size === products.length, "each product has one unique canonical URL");
flag(products.every(([, i]) => i.robots.some((r) => /noindex/.test(r)) || process.env.ALLOW === "true"), "demo products + staging are noindex");
const fewRel = products.filter(([, i]) => i.productCards < 2); flag(fewRel.length === 0, "every product page links ≥2 related experiences" + (fewRel.length ? ": " + fewRel.map(([p]) => p).join(", ") : ""));
// orphan check: commercial pages must have inbound links from inside <main> content on ≥2 other pages
const commercial = list.map(([p]) => p).filter((p) => p.startsWith("/experiences/") || p.startsWith("/categories/") || /^\/[a-z-]+(\/[a-z-]+)?$/.test(p) && !["/about", "/faq", "/contact", "/destinations", "/categories", "/travel-guide", "/experiences", "/favorites", "/my-bookings", "/privacy-policy", "/terms-and-conditions", "/refund-policy", "/affiliate-disclosure"].includes(p) && !p.startsWith("/travel-guide/"));
const lowIn = commercial.map((p) => [p, [...(inbound.get(p) || [])].filter((s) => s !== p).length]).filter(([, n]) => n < 2);
flag(lowIn.length === 0, `no orphan commercial pages (${commercial.length} checked; each has ≥2 in-content inbound links)` + (lowIn.length ? ": " + lowIn.map(([p, n]) => `${p}(${n})`).join(", ") : ""));
const guides = list.filter(([p]) => p.startsWith("/travel-guide/")).map(([p]) => p); const lowG = guides.filter((p) => (inbound.get(p) || new Set()).size < 2); flag(lowG.length === 0, `travel guides have ≥2 in-content inbound links (${guides.length})` + (lowG.length ? ": " + lowG.join(", ") : ""));
flag(generic.length === 0, "no generic anchor text" + (generic.length ? ": " + generic.slice(0, 5).join("; ") : ""));
// duplicate product URLs must 404
const dupUrls = ["/bangkok/bangkok-dinner-cruise", "/bangkok/dinner-cruises/bangkok-dinner-cruise", "/experiences/bangkok-dinner-cruise/"];
const dupRes = await Promise.all(dupUrls.map(async (u) => [u, (await get(u)).status]));
flag(dupRes.every(([u, s]) => s === 404 || (u.endsWith("/") && (s === 308 || s === 200))), "no alternate URLs for a product: " + dupRes.map(([u, s]) => `${u}=${s}`).join(" "));
// structured data
let ldBad = [], ldFake = [], ldCount = 0;
for (const [p, i] of list) for (const raw of i.ld) { ldCount++; try { const j = JSON.parse(raw); for (const n of [].concat(j)) { const s = JSON.stringify(n); if (/AggregateRating|"review"|"Review"/.test(s)) ldFake.push(p); if (p.startsWith("/experiences/") && /"offers"/.test(s)) ldFake.push(p + " (demo offer)"); } } catch { ldBad.push(p); } }
flag(ldBad.length === 0, `all ${ldCount} JSON-LD blocks parse`); flag(ldFake.length === 0, "no AggregateRating/Review/demo Offer in structured data" + (ldFake.length ? ": " + ldFake.join(", ") : ""));
const types = new Set(); for (const [, i] of list) for (const raw of i.ld) for (const n of [].concat(JSON.parse(raw))) types.add(n["@type"]); out.push("INFO  JSON-LD types present: " + [...types].join(", "));
// sitemap + robots
const sm = (await get("/sitemap.xml")).html; const smUrls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, ""));
flag(!smUrls.some((u) => u.startsWith("/experiences/")), "sitemap excludes demo product pages (by design)"); flag(!smUrls.some((u) => /booking|favorites|my-bookings|admin|\?/.test(u)), "sitemap excludes utility/filtered URLs");
const missing = [...pages.keys()].filter((p) => !utility.has(p) && !p.startsWith("/experiences/") && !smUrls.includes(p) && p !== "/"); flag(missing.length === 0 && smUrls.includes("/"), "every crawled content page is in the sitemap" + (missing.length ? ": " + missing.join(", ") : ""));
const rob = (await get("/robots.txt")).html.replace(/\n/g, " ⏎ "); out.push("INFO  robots.txt: " + rob);
console.log(out.join("\n")); writeFileSync("e2e/results-seo.txt", out.join("\n") + "\n");
