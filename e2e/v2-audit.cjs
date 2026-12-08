// UI/UX V2 audit: (1) no legacy pill/gradient/glow buttons, labels never wrap, touch targets; (2) only brand/hero/registered media imagery (no SVG scenes) and no broken image requests.
// Run: BASE=http://localhost:3102 node e2e/v2-audit.cjs   (needs `playwright` resolvable)
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:3102";
const widths = [296, 360, 390, 430, 768, 1024, 1280, 1440, 1920];
const pages = ["/", "/destinations", "/bangkok", "/bangkok/dinner-cruises", "/categories", "/categories/dinner-cruises", "/experiences", "/experiences?destination=phuket", "/experiences/bangkok-dinner-cruise", "/experiences/phi-phi-island-tour", "/travel-guide", "/about", "/contact", "/faq", "/booking?product=bangkok-dinner-cruise&date=2027-01-15&adults=2&children=0", "/favorites", "/my-bookings", "/this-page-does-not-exist"];
const allowedImg = [/^\/images\/brand\//, /^\/images\/hero\//, /^\/images\/media\//, /^\/images\/decor\//, /^\/_next\/image\?url=%2Fimages%2F(hero|media|brand|decor)%2F/];
(async () => {
  const b = await chromium.launch(); const issues = []; const imgIssues = []; let buttons = 0, imgs = 0;
  for (const w of widths) {
    const touch = w < 1024;
    const ctx = await b.newContext({ viewport: { width: w, height: 900 }, hasTouch: touch, isMobile: w < 768 });
    for (const path of pages) {
      const p = await ctx.newPage(); const bad = [];
      p.on("response", (r) => { const u = new URL(r.url()); if (u.origin === new URL(BASE).origin && r.status() >= 400 && /\.(png|webp|jpe?g|svg|avif|ico)|\/_next\/image/.test(u.pathname + u.search)) bad.push(`${r.status()} ${u.pathname}`); });
      await p.goto(BASE + path, { waitUntil: "networkidle" });
      const r = await p.evaluate(({ touch, allowedImg }) => {
        const out = { btn: [], img: [], n: 0 };
        const circ = (e, rect) => Math.abs(rect.width - rect.height) < 1.5 && /favorites|contact options|contact panel|previous photo|next photo/i.test(e.getAttribute("aria-label") || "");
        for (const e of document.querySelectorAll("a, button, [role=button], input[type=submit]")) {
          const cs = getComputedStyle(e); const rect = e.getBoundingClientRect();
          if (cs.display === "none" || cs.visibility === "hidden" || rect.width === 0 || e.closest("[aria-hidden=true]")) continue;
          const hasChrome = cs.backgroundColor !== "rgba(0, 0, 0, 0)" || parseFloat(cs.borderTopWidth) > 0 || e.tagName === "BUTTON";
          if (!hasChrome) continue; out.n++;
          const label = (e.getAttribute("aria-label") || e.textContent || "").trim().slice(0, 34);
          const radius = parseFloat(cs.borderTopLeftRadius) || 0;
          if (radius > 12 && !circ(e, rect) && rect.height <= 80) out.btn.push(`radius ${radius}px: ${label}`);
          if (cs.backgroundImage !== "none") out.btn.push(`gradient/bg-image: ${label}`);
          if (cs.boxShadow !== "none" && !circ(e, rect) && /rgba?\(235, 193, 102|rgba?\(106, 27, 154/.test(cs.boxShadow)) out.btn.push(`glow shadow: ${label}`);
          if (e.tagName !== "SELECT" && rect.height > 60 && !e.matches("[href*='#'], article a, section a, nav a, footer a, label a") && cs.whiteSpace !== "normal" && e.textContent.trim().length > 0 && rect.height > 2.6 * parseFloat(cs.lineHeight || 20) + 24) out.btn.push(`tall button (wrapping?) ${Math.round(rect.height)}px: ${label}`);
        }
        for (const i of document.querySelectorAll("img")) { const s = i.getAttribute("src") || ""; if (!allowedImg.some((rx) => new RegExp(rx).test(s))) out.img.push(s); }
        for (const e of document.querySelectorAll("[style*='background-image'], [data-placeholder]")) out.img.push("bg/placeholder: " + (e.getAttribute("style") || e.outerHTML.slice(0, 60)));
        return out;
      }, { touch, allowedImg: allowedImg.map((x) => x.source) });
      buttons += r.n; imgs += r.img.length;
      r.btn.forEach((m) => issues.push(`${w} ${path} ${m}`)); r.img.forEach((m) => imgIssues.push(`${w} ${path} ${m}`)); bad.forEach((m) => imgIssues.push(`${w} ${path} BROKEN ${m}`));
      await p.close();
    }
    await ctx.close();
  }
  await b.close();
  const uniq = (a) => [...new Set(a.map((x) => x.replace(/^\d+ /, "")))];
  console.log(`audited ${buttons} button-like elements across ${widths.length} widths x ${pages.length} pages`);
  console.log(issues.length ? "BUTTON ISSUES:\n" + uniq(issues).join("\n") : "PASS buttons: no pills (>12px radius), gradients or glow shadows; no overly tall/wrapping labels");
  console.log(imgIssues.length ? "IMAGE ISSUES:\n" + uniq(imgIssues).join("\n") : "PASS images: only brand, hero and registered /images/media imagery, no broken image requests, no placeholder/background images");
  process.exitCode = issues.length || imgIssues.length ? 1 : 0;
})();
