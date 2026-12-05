const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:3102"; const OUT = "docs/preview-screenshots";
(async () => {
  const b = await chromium.launch();
  const shot = async (name, w, h, mobile, scroll, clipH) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: 2 });
    const p = await ctx.newPage(); await p.goto(BASE + "/", { waitUntil: "networkidle" });
    if (scroll) { await p.evaluate((y) => scrollTo(0, y), scroll); await p.waitForTimeout(400); }
    await p.screenshot({ path: `${OUT}/${name}.png`, clip: { x: 0, y: 0, width: w, height: clipH } }); await ctx.close();
  };
  await shot("header-desktop-1440-top", 1440, 900, false, 0, 300);
  await shot("header-desktop-1440-scrolled", 1440, 900, false, 900, 300);
  await shot("header-desktop-1280-top", 1280, 800, false, 0, 300);
  await shot("header-mobile-390", 390, 844, true, 0, 300);
  await shot("header-mobile-296", 296, 700, true, 0, 300);
  await b.close();
})();
