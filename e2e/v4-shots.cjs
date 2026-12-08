// V4 before/after screenshots. Usage: OUT=docs/v4-screenshots/before BASE=http://localhost:3102 node e2e/v4-shots.cjs
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.env.BASE || "http://localhost:3102";
const OUT = process.env.OUT || "docs/v4-screenshots/before";
fs.mkdirSync(OUT, { recursive: true });
const pages = {
  home: "/", destinations: "/destinations", bangkok: "/bangkok", phuket: "/phuket", "cat-dinner-cruises": "/categories/dinner-cruises", "bkk-dinner-cruises": "/bangkok/dinner-cruises",
  listing: "/experiences", "search-results": "/experiences?destination=phuket", "search-empty": "/experiences?q=zzzzqq", "pdp-dinner-cruise": "/experiences/bangkok-dinner-cruise", "pdp-phi-phi": "/experiences/phi-phi-island-tour",
  guide: "/travel-guide", "guide-article": "/travel-guide/phuket-vs-krabi", about: "/about", contact: "/contact", faq: "/faq", favorites: "/favorites", "my-bookings": "/my-bookings",
  booking: "/booking?product=bangkok-dinner-cruise&date=2027-01-15&adults=2&children=0", "not-found": "/this-page-does-not-exist",
};
const shot = (p, path, opt = {}) => p.screenshot({ path, type: "jpeg", quality: 68, ...opt });
const settle = async (p) => {
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 200)); } window.scrollTo({ top: 0, behavior: 'instant' }); });
  await p.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 15000 }).catch(() => {});
  await p.waitForTimeout(700);
};
(async () => {
  const b = await chromium.launch();
  for (const [vp, w, h, mobile] of [["desktop", 1440, 900, false], ["mobile", 390, 844, true], ["compact", 360, 640, true], ["tiny", 296, 600, true]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mobile, hasTouch: mobile, reducedMotion: "no-preference" });
    const full = vp === "desktop" || vp === "mobile";
    for (const [name, path] of Object.entries(pages)) {
      if (!full && !["home", "pdp-dinner-cruise", "favorites", "booking"].includes(name)) continue;
      const p = await ctx.newPage(); await p.goto(BASE + path, { waitUntil: "networkidle" }); await settle(p);
      if (full) await shot(p, `${OUT}/${vp}-${name}-full.jpg`, { fullPage: true, clip: undefined });
      await shot(p, `${OUT}/${vp}-${name}-fold.jpg`);
      if (name === "home") {
        const search = p.locator("#search"); if (await search.count()) { await search.scrollIntoViewIfNeeded(); await shot(p, `${OUT}/${vp}-component-search.jpg`); }
        const foot = p.locator("footer").first(); await foot.scrollIntoViewIfNeeded(); await foot.screenshot({ path: `${OUT}/${vp}-component-footer.jpg`, type: "jpeg", quality: 68 });
        await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' })); await p.waitForTimeout(400);
        const cw = p.getByRole("button", { name: /open contact options/i }); if (await cw.count()) { await cw.click(); await p.waitForTimeout(350); await shot(p, `${OUT}/${vp}-component-contact-open.jpg`); }
      }
      await p.close();
    }
    // favorites populated state
    const p = await ctx.newPage(); await p.goto(BASE + "/experiences", { waitUntil: "networkidle" });
    const hearts = p.getByRole("button", { name: /Save .* to favorites/ }); if (await hearts.count() > 1) { await hearts.nth(0).click(); await hearts.nth(1).click(); }
    await p.goto(BASE + "/favorites", { waitUntil: "networkidle" }); await settle(p); await shot(p, `${OUT}/${vp}-favorites-filled-fold.jpg`);
    // header strip and bottom nav on home
    await p.goto(BASE + "/", { waitUntil: "networkidle" }); await shot(p, `${OUT}/${vp}-component-header.jpg`, { clip: { x: 0, y: 0, width: w, height: mobile ? 80 : 100 } });
    if (mobile) await shot(p, `${OUT}/${vp}-component-bottomnav.jpg`, { clip: { x: 0, y: h - 110, width: w, height: 110 } });
    await ctx.close();
  }
  await b.close(); console.log("shots done:", fs.readdirSync(OUT).length);
})();
