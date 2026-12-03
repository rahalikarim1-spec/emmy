const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:3102";
const OUT = "docs/preview-screenshots";
const date = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
const pages = [
  ["01-homepage", "/"], ["02-bangkok", "/bangkok"], ["03-bangkok-dinner-cruises", "/bangkok/dinner-cruises"],
  ["04-product-bangkok-dinner-cruise", "/experiences/bangkok-dinner-cruise"], ["05-phuket", "/phuket"],
  ["06-search-results", "/experiences?destination=phuket&category=island-tours"],
  ["07-demo-booking-form", `/booking?product=bangkok-dinner-cruise&date=${date}&adults=2&children=1&mode=direct`],
];
(async () => {
  const b = await chromium.launch();
  for (const [tag, w, h, mobile] of [["desktop-1440", 1440, 900, false], ["mobile-390", 390, 844, true]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: mobile, isMobile: mobile });
    for (const [name, path] of pages) {
      const p = await ctx.newPage();
      await p.goto(BASE + path, { waitUntil: "networkidle" });
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
      await p.waitForTimeout(400);
      await p.screenshot({ path: `${OUT}/${name}-${tag}.png`, fullPage: true });
      await p.close();
    }
    // extra: booking completion state, contact widget open, product booking bar (viewport shots)
    const p = await ctx.newPage();
    await p.goto(`${BASE}/booking?product=bangkok-dinner-cruise&date=${date}&adults=2&children=1&mode=direct`, { waitUntil: "networkidle" });
    await p.locator("[name=name]").fill("Demo Traveller"); await p.locator("[name=email]").fill("demo@example.com");
    await p.getByRole("button", { name: "Complete demo checkout" }).click(); await p.getByText("Demo checkout complete").waitFor();
    await p.screenshot({ path: `${OUT}/08-demo-booking-complete-${tag}.png` });
    await p.goto(BASE + "/experiences/bangkok-dinner-cruise", { waitUntil: "networkidle" });
    await p.screenshot({ path: `${OUT}/09-product-first-screen-${tag}.png` });
    await p.getByRole("button", { name: "Open contact options" }).click(); await p.waitForTimeout(300);
    await p.screenshot({ path: `${OUT}/10-contact-widget-open-${tag}.png` });
    if (mobile) {
      await p.goto(BASE + "/", { waitUntil: "networkidle" }); await p.getByRole("button", { name: "Open menu" }).click();
      await p.getByRole("button", { name: "Destinations" }).click(); await p.waitForTimeout(300);
      await p.screenshot({ path: `${OUT}/11-mobile-menu-open-${tag}.png` });
      await p.goto(BASE + "/experiences/bangkok-dinner-cruise#booking", { waitUntil: "networkidle" }); await p.waitForTimeout(500);
      await p.screenshot({ path: `${OUT}/12-mobile-booking-panel-${tag}.png` });
    }
    await ctx.close();
  }
  await b.close();
})();
