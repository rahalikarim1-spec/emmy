// V2 before/after comparison screenshots. Run: BASE=http://localhost:3102 node e2e/v2-shots.cjs docs/v2-screenshots/before
const { chromium } = require("playwright");
const BASE = process.env.BASE || "http://localhost:3102"; const OUT = process.argv[2] || "docs/v2-screenshots/after";
require("fs").mkdirSync(OUT, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const open = async (w, h, mobile, path) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: mobile, isMobile: mobile, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); await p.goto(BASE + path, { waitUntil: "networkidle" }); await p.waitForTimeout(400); return [ctx, p];
  };
  const el = async (p, sel, name) => { const l = p.locator(sel).first(); await l.scrollIntoViewIfNeeded(); await p.waitForTimeout(250); await l.screenshot({ path: `${OUT}/${name}.png` }); };
  for (const [tag, w, h, m] of [["desktop-1440", 1440, 900, false], ["mobile-390", 390, 844, true]]) {
    let [c, p] = await open(w, h, m, "/");
    await p.screenshot({ path: `${OUT}/${tag}-home-full.png`, fullPage: true });
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(200);
    await p.screenshot({ path: `${OUT}/${tag}-header.png`, clip: { x: 0, y: 0, width: w, height: m ? 70 : 90 } });
    await p.screenshot({ path: `${OUT}/${tag}-hero.png` });
    await el(p, "#search", `${tag}-search-panel`);
    await el(p, 'section[aria-labelledby="dest-h"]', `${tag}-destination-cards`);
    await el(p, 'section[aria-labelledby="cat-h"]', `${tag}-category-cards`);
    await el(p, 'section[aria-labelledby="feat-h"]', `${tag}-product-cards`);
    await el(p, "footer", `${tag}-footer`);
    await c.close();
    [c, p] = await open(w, h, m, "/experiences/bangkok-dinner-cruise");
    await p.screenshot({ path: `${OUT}/${tag}-product-detail.png` });
    await p.screenshot({ path: `${OUT}/${tag}-product-detail-full.png`, fullPage: true });
    if (m) { await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(300); await p.screenshot({ path: `${OUT}/${tag}-sticky-booking-bar.png` }); }
    await c.close();
    [c, p] = await open(w, h, m, "/booking?product=bangkok-dinner-cruise&date=2027-01-15&adults=2&children=0");
    await p.screenshot({ path: `${OUT}/${tag}-booking-form.png`, fullPage: true }); await c.close();
    [c, p] = await open(w, h, m, "/"); 
    await p.getByRole("button", { name: /contact|help/i }).first().click(); await p.waitForTimeout(350); await p.screenshot({ path: `${OUT}/${tag}-contact-widget.png` }); await c.close();
    [c, p] = await open(w, h, m, "/experiences");
    await p.screenshot({ path: `${OUT}/${tag}-search-results.png` }); await c.close();
  }
  await b.close();
})();
