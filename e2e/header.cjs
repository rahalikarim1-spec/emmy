// Header/logo checks across widths: overflow, overlap, size stability while scrolling, CLS, image dims.
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:3102";
const widths = [296, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
(async () => {
  const b = await chromium.launch(); const rows = []; let bad = 0;
  for (const w of widths) {
    const mobile = w < 768;
    const ctx = await b.newContext({ viewport: { width: w, height: mobile ? 800 : 900 }, hasTouch: mobile, isMobile: mobile });
    for (const path of ["/", "/experiences/bangkok-dinner-cruise"]) {
      const p = await ctx.newPage();
      await p.addInitScript(() => { window.__cls = 0; window.__logoShift = false; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) { window.__cls += e.value; for (const s of e.sources || []) if (s.node && s.node.closest && s.node.closest("header") && (s.node.tagName === "IMG" || s.node.querySelector?.("img"))) window.__logoShift = true; } }).observe({ type: "layout-shift", buffered: true }); });
      await p.goto(BASE + path, { waitUntil: "networkidle" });
      const before = await p.evaluate(() => {
        const hd = document.querySelector("header"); const lg = hd.querySelector('a[href="/"] img'); const r = lg.getBoundingClientRect(); const hr = hd.getBoundingClientRect();
        const others = [...hd.querySelectorAll("a, button")].filter((e) => !e.contains(lg) && e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility !== "hidden" && e.offsetParent !== null).map((e) => e.getBoundingClientRect());
        const overlap = others.some((o) => o.left < r.right && o.right > r.left && o.top < r.bottom && o.bottom > r.top);
        const gap = Math.min(...others.filter((o) => o.left >= r.right - 1).map((o) => o.left - r.right));
        return { logoW: +r.width.toFixed(1), logoH: +r.height.toFixed(1), headerH: +hr.height.toFixed(1), overlap, gapToNext: +gap.toFixed(1), overflow: document.documentElement.scrollWidth - innerWidth, natural: lg.naturalWidth + "x" + lg.naturalHeight, attrs: lg.getAttribute("width") + "x" + lg.getAttribute("height"), alt: lg.alt, rowWrap: [...hd.querySelectorAll("nav[aria-label=Primary] a")].filter((a) => a.getBoundingClientRect().height > 40).length };
      });
      // scroll up/down repeatedly, check nothing about the header/logo changes
      const seen = new Set();
      for (let i = 0; i < 3; i++) for (const y of [0, 30, 300, 900, 30, 0]) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(60); seen.add(await p.evaluate(() => { const hd = document.querySelector("header"); const r = hd.querySelector("a[href='/'] img").getBoundingClientRect(); return [hd.getBoundingClientRect().height, r.width, r.height, hd.getBoundingClientRect().top].map((n) => n.toFixed(1)).join("/"); })); }
      const cls = await p.evaluate(() => window.__cls); const logoShift = await p.evaluate(() => window.__logoShift);
      const stable = seen.size === 1;
      const ok = !before.overlap && before.overflow <= 0 && stable && !logoShift && cls < 0.1 && before.alt === "Sawasdee Thai Trip — Home";
      if (!ok) bad++;
      rows.push(`${ok ? "PASS" : "FAIL"} ${String(w).padStart(4)} ${path.padEnd(36)} logo ${before.logoW}x${before.logoH} header ${before.headerH} gapToNext ${before.gapToNext} overflow ${before.overflow} stable-while-scrolling ${stable} CLS ${cls.toFixed(4)} logoShifted ${logoShift} navWrap ${before.rowWrap} img ${before.natural} attrs ${before.attrs}`);
      await p.close();
    }
    await ctx.close();
  }
  console.log(rows.join("\n")); console.log(bad ? `${bad} FAILED` : "ALL PASS"); await b.close(); process.exit(bad ? 1 : 0);
})();
