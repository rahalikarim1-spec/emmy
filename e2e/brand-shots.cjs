// Get & Go review screenshots -> docs/preview-screenshots. Run: BASE=http://localhost:3102 node e2e/brand-shots.cjs
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:3102"; const OUT = "docs/preview-screenshots";
(async () => {
  const b = await chromium.launch();
  const open = async (w, h, mobile, path) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: mobile ? 2 : 1 });
    const p = await ctx.newPage(); await p.goto(BASE + path, { waitUntil: "networkidle" }); await p.waitForTimeout(300); return [ctx, p];
  };
  let [c, p] = await open(1440, 900, false, "/"); await p.screenshot({ path: `${OUT}/home-desktop-1440-full.png`, fullPage: true }); await c.close();
  [c, p] = await open(390, 844, true, "/"); await p.screenshot({ path: `${OUT}/home-mobile-390-full.png`, fullPage: true }); await c.close();
  [c, p] = await open(296, 700, true, "/"); await p.screenshot({ path: `${OUT}/header-mobile-296.png`, clip: { x: 0, y: 0, width: 296, height: 300 } }); await c.close();
  [c, p] = await open(1440, 900, false, "/"); await p.screenshot({ path: `${OUT}/header-desktop-before-scroll.png`, clip: { x: 0, y: 0, width: 1440, height: 300 } });
  await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/header-desktop-after-scroll.png`, clip: { x: 0, y: 0, width: 1440, height: 300 } });
  await p.evaluate(() => scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(300);
  await p.locator("footer").screenshot({ path: `${OUT}/footer-desktop-1440.png` }); await c.close();
  [c, p] = await open(1440, 900, false, "/experiences/bangkok-dinner-cruise"); await p.screenshot({ path: `${OUT}/product-desktop-1440.png` });
  await p.getByRole("button", { name: /contact/i }).first().click(); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/contact-widget-desktop.png` }); await c.close();
  [c, p] = await open(390, 844, true, "/experiences/bangkok-dinner-cruise"); await p.evaluate(() => scrollTo(0, 700)); await p.waitForTimeout(400); await p.screenshot({ path: `${OUT}/product-mobile-390-booking-bar.png` });
  await p.getByRole("button", { name: /contact/i }).first().click(); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/contact-widget-mobile-390.png` }); await c.close();
  [c, p] = await open(390, 844, true, "/"); await p.getByRole("button", { name: "Open menu" }).click(); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/mobile-menu-390.png` }); await c.close();
  await b.close();
})();
