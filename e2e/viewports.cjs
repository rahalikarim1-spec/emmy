const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.env.BASE || "http://localhost:3100";
const widths = [360, 390, 430, 768, 1024, 1440, 1920];
const pages = ["/", "/experiences", "/bangkok", "/bangkok/dinner-cruises", "/experiences/bangkok-dinner-cruise", "/travel-guide", "/contact"];
const inter = (a, b) => a && b && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
(async () => {
  const b = await chromium.launch();
  const rows = [];
  for (const w of widths) {
    const touch = w < 1024;
    const ctx = await b.newContext({ viewport: { width: w, height: w < 768 ? 800 : 900 }, hasTouch: touch, isMobile: w < 768 });
    for (const path of pages) {
      const p = await ctx.newPage();
      const errs = [];
      p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
      p.on("pageerror", (e) => errs.push(String(e)));
      await p.goto(BASE + path, { waitUntil: "networkidle" });
      const r = await p.evaluate((touch) => {
        const vis = (e) => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && r.width > 0 && r.height > 0; };
        const rect = (e) => e && (({ left, right, top, bottom }) => ({ left, right, top, bottom }))(e.getBoundingClientRect());
        const out = { overflow: document.documentElement.scrollWidth - innerWidth, h1: parseFloat(getComputedStyle(document.querySelector("h1")).fontSize), small: [] };
        if (touch) {
          const sel = 'button, select, input:not([type=hidden]):not([type=checkbox]), a.btn, header a, footer a, nav a, summary';
          for (const e of document.querySelectorAll(sel)) {
            if (!vis(e) || e.closest("[aria-hidden=true]")) continue;
            const r = e.getBoundingClientRect();
            if (r.height < 43.5 || r.width < 43.5) out.small.push(`${e.tagName.toLowerCase()}:${(e.getAttribute("aria-label") || e.textContent || "").trim().slice(0, 28)} ${Math.round(r.width)}x${Math.round(r.height)}`);
          }
        }
        const fab = document.querySelector('button[aria-controls="contact-panel"]');
        const bn = document.querySelector('nav[aria-label="Mobile navigation"]');
        const bar = [...document.querySelectorAll("div.fixed")].find((d) => d.textContent.includes("Check availability") && d.className.includes("md:hidden"));
        out.fab = rect(fab); out.bn = bn && vis(bn) ? rect(bn) : null; out.bar = bar && vis(bar) ? rect(bar) : null;
        const cta = bar && [...bar.querySelectorAll("a")].find((a) => /Check availability/.test(a.textContent));
        out.barCta = cta ? rect(cta) : null;
        const hdr = document.querySelector("header");
        window.scrollTo(0, 600);
        return out;
      }, touch);
      await p.waitForTimeout(150);
      r.headerTop = await p.evaluate(() => Math.round(document.querySelector("header").getBoundingClientRect().top));
      r.overlap = inter(r.fab, r.bn) || inter(r.fab, r.bar) || inter(r.fab, r.barCta);
      // booking bar vs bottom nav must never coexist
      r.bothBars = !!(r.bn && r.bar);
      if (path === "/" && w < 768) {
        const c = await p.evaluate(() => { const ul = document.querySelector("#dest-h + ul"); const lis = [...ul.children].map((l) => l.getBoundingClientRect()); return { scrolls: ul.scrollWidth > ul.clientWidth, partialNext: lis.some((l) => l.left < innerWidth && l.right > innerWidth + 4) }; });
        r.carousel = c;
      }
      rows.push({ w, path, ...r, errs });
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync("e2e/results-viewports.json", JSON.stringify(rows, null, 1));
  const bad = (f) => rows.filter(f);
  console.log("overflow:", bad((r) => r.overflow > 0).map((r) => `${r.w}${r.path}+${r.overflow}`));
  console.log("console errors:", bad((r) => r.errs.length).map((r) => `${r.w}${r.path}`));
  console.log("sticky header broken:", bad((r) => r.headerTop !== 0).map((r) => `${r.w}${r.path}=${r.headerTop}`));
  console.log("fixed overlap:", bad((r) => r.overlap).map((r) => `${r.w}${r.path}`));
  console.log("bottom nav + booking bar together:", bad((r) => r.bothBars).map((r) => `${r.w}${r.path}`));
  console.log("carousel:", rows.filter((r) => r.carousel).map((r) => `${r.w}:${JSON.stringify(r.carousel)}`).join(" "));
  console.log("h1 px by width:", widths.map((w) => `${w}:${rows.find((r) => r.w === w && r.path === "/").h1}`).join(" "));
  const small = {};
  for (const r of rows) for (const s of r.small || []) small[s.replace(/ \d+x\d+$/, "")] = (small[s.replace(/ \d+x\d+$/, "")] || []).concat(`${r.w}`).slice(0, 1) && s;
  console.log("touch targets <44px (unique):", Object.values(small));
})();
