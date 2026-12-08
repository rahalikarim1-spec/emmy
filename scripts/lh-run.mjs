// Lighthouse lab runner (NOT real-user data). Requires: npm i --no-save lighthouse@12 chrome-launcher (kept out of package.json).
// Usage: LH_DIR=/path/with/node_modules BASE=http://localhost:3102 OUT=results.json RUNS=3 node scripts/lh-run.mjs
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire((process.env.LH_DIR || process.cwd()) + "/");
const lighthouse = (await import(require.resolve("lighthouse"))).default;
const chromeLauncher = require("chrome-launcher");
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:3102", RUNS = +(process.env.RUNS || 3), OUT = process.env.OUT || "lh-results.json";
const routes = { home: "/", destination: "/bangkok", category: "/categories/dinner-cruises", product: "/experiences/bangkok-dinner-cruise", search: "/experiences?destination=phuket", guide: "/travel-guide/phuket-vs-krabi", booking: "/booking?product=bangkok-dinner-cruise&date=2027-01-15&adults=2&children=0" };
const median = (a) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const results = {};
for (const form of ["mobile", "desktop"]) for (const [name, path] of Object.entries(routes)) {
  const runs = [];
  for (let i = 0; i < RUNS; i++) {
    const chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags: ["--headless=new", "--no-sandbox"] });
    try {
      const flags = { port: chrome.port, output: "json", logLevel: "error", onlyCategories: ["performance", "accessibility", "best-practices", "seo"], formFactor: form, screenEmulation: form === "desktop" ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false } : undefined, throttlingMethod: "simulate" };
      const r = await lighthouse(BASE + path, flags, form === "desktop" ? { extends: "lighthouse:default", settings: { formFactor: "desktop", screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1, requestLatencyMs: 0, downloadThroughputKbps: 0, uploadThroughputKbps: 0 } } } : undefined);
      const l = r.lhr, a = l.audits, c = l.categories;
      const bytes = (t) => (l.audits["resource-summary"].details.items.find((x) => x.resourceType === t)?.transferSize || 0);
      runs.push({ perf: Math.round(c.performance.score * 100), a11y: Math.round(c.accessibility.score * 100), bp: Math.round(c["best-practices"].score * 100), seo: Math.round(c.seo.score * 100), lcp: a["largest-contentful-paint"].numericValue, cls: a["cumulative-layout-shift"].numericValue, tbt: a["total-blocking-time"].numericValue, fcp: a["first-contentful-paint"].numericValue, si: a["speed-index"].numericValue, jsKB: bytes("script") / 1024, imgKB: bytes("image") / 1024, fontKB: bytes("font") / 1024, totalKB: bytes("total") / 1024, requests: a["network-requests"].details.items.length, renderBlocking: (a["render-blocking-resources"]?.details?.items || []).map((x) => x.url.split("/").pop()), a11yFails: Object.values(l.audits).filter((x) => c.accessibility.auditRefs.some((ar) => ar.id === x.id) && x.score === 0).map((x) => x.id) });
    } finally { await chrome.kill(); }
  }
  const keys = ["perf", "a11y", "bp", "seo", "lcp", "cls", "tbt", "fcp", "si", "jsKB", "imgKB", "fontKB", "totalKB", "requests"];
  results[`${form}:${name}`] = { path, runs: runs.length, median: Object.fromEntries(keys.map((k) => [k, +median(runs.map((r) => r[k])).toFixed(3)])), renderBlocking: runs[0].renderBlocking, a11yFails: [...new Set(runs.flatMap((r) => r.a11yFails))] };
  console.log(form, name, JSON.stringify(results[`${form}:${name}`].median));
  writeFileSync(OUT, JSON.stringify(results, null, 1));
}
