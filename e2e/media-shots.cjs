// Visual-production screenshots (desktop 1440 + mobile 390). Run: BASE=http://localhost:3102 node e2e/media-shots.cjs
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.env.BASE || "http://localhost:3102";
const OUT = "docs/media-screenshots";
fs.mkdirSync(OUT, { recursive: true });
const pages = {
  home: "/", destinations: "/destinations", bangkok: "/bangkok", pattaya: "/pattaya", phuket: "/phuket", krabi: "/krabi", "hua-hin": "/hua-hin",
  "cat-index": "/categories", "cat-dinner-cruises": "/categories/dinner-cruises", "cat-island-tours": "/categories/island-tours", "bkk-dinner-cruises": "/bangkok/dinner-cruises",
  listing: "/experiences", search: "/experiences?destination=phuket", "pdp-dinner-cruise": "/experiences/bangkok-dinner-cruise", "pdp-phi-phi": "/experiences/phi-phi-island-tour",
  "pdp-elephant": "/experiences/phuket-elephant-sanctuary", "pdp-safari": "/experiences/safari-world-bangkok", guide: "/travel-guide", "guide-article": "/travel-guide/phuket-vs-krabi",
  booking: "/booking?product=bangkok-dinner-cruise&date=2027-01-15&adults=2&children=0",
};
(async () => {
  const b = await chromium.launch();
  for (const [vp, w, h, mobile] of [["desktop", 1440, 900, false], ["mobile", 390, 844, true]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: mobile, hasTouch: mobile });
    for (const [name, path] of Object.entries(pages)) {
      const p = await ctx.newPage(); await p.goto(BASE + path, { waitUntil: "networkidle" });
      // trigger lazy images
      await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 250)); } window.scrollTo(0, 0); });
      await p.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 15000 }).catch(() => console.log('WARN images not all loaded:', location.pathname));
      await p.waitForTimeout(300);
      await p.screenshot({ path: `${OUT}/${vp}-${name}.png`, fullPage: true });
      await p.close();
    }
    await ctx.close();
  }
  await b.close(); console.log("done");
})();
