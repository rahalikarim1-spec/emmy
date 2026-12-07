// Run: BASE=http://localhost:3100 node e2e/journeys.cjs   (needs `playwright` resolvable, e.g. preinstalled)
const { chromium } = require("playwright");
const fs = require("fs");
const BASE = process.env.BASE || "http://localhost:3100";
const results = [];
async function step(id, name, fn) {
  try { const note = await fn(); results.push({ id, name, pass: true, note: note || "" }); console.log("PASS", id, name, note || ""); }
  catch (e) { results.push({ id, name, pass: false, note: String(e.message).split("\n")[0] }); console.log("FAIL", id, name, "::", String(e.message).split("\n")[0]); }
}
const expectUrl = async (p, re) => { await p.waitForURL(re, { timeout: 8000 }); };
const ok = (c, m) => { if (!c) throw new Error(m); };

(async () => {
  const b = await chromium.launch();
  const desktop = { viewport: { width: 1440, height: 900 } };
  const mobile = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
  const newPage = async (o) => { const c = await b.newContext(o); const p = await c.newPage(); p.setDefaultTimeout(8000); return p; };

  await step("J1", "Home → Bangkok → Dinner Cruises → Product", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/");
    await p.getByRole("link", { name: "Explore things to do in Bangkok" }).click();
    await expectUrl(p, /\/bangkok$/);
    ok(/Things to Do in Bangkok/.test(await p.locator("h1").innerText()), "h1 mismatch");
    await p.locator('main a[href="/bangkok/dinner-cruises"]').first().click();
    await expectUrl(p, /\/bangkok\/dinner-cruises$/);
    await p.getByRole("link", { name: "Bangkok Dinner Cruise", exact: true }).first().click();
    await expectUrl(p, /\/experiences\/bangkok-dinner-cruise$/);
    ok(await p.locator("h1").innerText() === "Bangkok Dinner Cruise", "product h1");
    const crumbs = await p.locator('nav[aria-label="Breadcrumb"]').innerText();
    ok(/Home[\s\S]*Bangkok[\s\S]*Dinner Cruises[\s\S]*Bangkok Dinner Cruise/.test(crumbs), "breadcrumbs: " + crumbs.replace(/\n/g, " "));
  });
  await step("J2", "Home → Phuket → Island Tours → Product", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/");
    await p.getByRole("link", { name: "Explore things to do in Phuket" }).click();
    await expectUrl(p, /\/phuket$/);
    await p.locator('main a[href="/phuket/island-tours"]').first().click();
    await expectUrl(p, /\/phuket\/island-tours$/);
    await p.getByRole("link", { name: "Phi Phi Island Tour", exact: true }).first().click();
    await expectUrl(p, /\/experiences\/phi-phi-island-tour$/);
    ok(await p.locator("h1").innerText() === "Phi Phi Island Tour", "h1");
  });
  await step("J3", "Search → filters → sorting → product", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/");
    await p.locator('form[role="search"] select').nth(0).selectOption("phuket");
    await p.locator('form[role="search"] select').nth(1).selectOption("island-tours");
    await p.getByRole("button", { name: "Search experiences" }).click();
    await expectUrl(p, /\/experiences\?destination=phuket&category=island-tours/);
    const names = await p.locator("article h3").allInnerTexts();
    ok(names.length === 2 && names.every((n) => /Phi Phi|Yacht/.test(n)), "filtered names: " + names.join("|"));
    await p.getByRole("link", { name: "Price: low to high" }).click();
    await expectUrl(p, /sort=price-asc/);
    ok(/destination=phuket/.test(p.url()), "filters not preserved in URL on sort");
    const asc = await p.locator("article h3").allInnerTexts();
    ok(asc[0] === "Phi Phi Island Tour", "asc order: " + asc.join("|"));
    await p.getByRole("link", { name: "Price: high to low" }).click();
    await expectUrl(p, /sort=price-desc/);
    ok((await p.locator("article h3").first().innerText()) === "Phuket Private Yacht Charter", "desc order");
    const robots = await p.locator('meta[name="robots"]').getAttribute("content");
    ok(/noindex/.test(robots), "filtered URL should be noindex");
    await p.getByRole("link", { name: "View experience: Phi Phi Island Tour" }).click();
    await expectUrl(p, /\/experiences\/phi-phi-island-tour/);
    // persistence on reload
    await p.goto(BASE + "/experiences?destination=krabi");
    ok((await p.locator("article h3").allInnerTexts()).join() === "Krabi 4 Islands Tour", "reload persistence");
  });
  await step("J4", "Product → availability → demo checkout → My Bookings", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/experiences/bangkok-dinner-cruise");
    const cta = p.getByRole("link", { name: "Continue to demo checkout" });
    await cta.click({ force: true }); // without a date it must NOT navigate
    ok(/experiences\/bangkok-dinner-cruise/.test(p.url()), "navigated without a date");
    await p.locator('input[type="date"]').fill(new Date(Date.now() + 5 * 864e5).toISOString().slice(0, 10));
    ok(/Demo availability/.test(await p.locator("#booking").innerText()), "availability note missing");
    await p.getByRole("button", { name: "Increase Adults" }).click();
    await cta.click();
    await expectUrl(p, /\/booking\?product=bangkok-dinner-cruise&date=.*adults=3/);
    await p.getByLabel("Full name").fill("Test Traveller");
    await p.getByLabel("Email").fill("test@example.com");
    await p.getByRole("button", { name: "Complete demo checkout" }).click();
    await p.getByText("Demo checkout complete").waitFor();
    ok(/No payment was taken/.test(await p.locator("main").innerText()), "disclaimer");
    await p.goto(BASE + "/my-bookings");
    await p.getByText("Demo checkout, unpaid").waitFor();
  });
  await step("J5", "Product → booking inquiry", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/experiences/phi-phi-island-tour");
    await p.locator('input[type="date"]').fill(new Date(Date.now() + 9 * 864e5).toISOString().slice(0, 10));
    await p.getByRole("link", { name: "Send booking inquiry" }).click();
    await expectUrl(p, /\/booking\?.*mode=inquiry/);
    await p.getByLabel("Full name").fill("Test Traveller");
    await p.getByLabel("Email").fill("not-an-email");
    await p.getByRole("button", { name: "Send booking inquiry" }).click();
    const al = p.locator("form [role=alert]");
    await al.waitFor();
    ok(/valid email/.test(await al.innerText()), "invalid email not rejected");
    await p.getByLabel("Email").fill("test@example.com");
    await p.getByRole("button", { name: "Send booking inquiry" }).click();
    await p.getByText("Inquiry recorded (demo)").waitFor();
  });
  await step("J6", "Product → affiliate booking (unconfigured URL state)", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/experiences/mahanakhon-skywalk-tickets");
    const btn = p.getByRole("button", { name: /Partner link not configured/ });
    ok(await btn.isDisabled(), "button should be disabled");
    ok(/commission/.test(await p.locator("#booking").innerText()), "disclosure text missing");
    ok(await p.locator('#booking a[href="/affiliate-disclosure"]').count() === 1, "disclosure link");
    return "configured-URL branch NOT exercised (no real partner URL exists to test with)";
  });
  await step("J7", "Favorites add → page → remove", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/favorites");
    ok(/No favorites saved/.test(await p.locator("main").innerText()), "initial empty state");
    await p.goto(BASE + "/experiences");
    await p.getByRole("button", { name: "Save Bangkok Dinner Cruise to favorites" }).click();
    ok((await p.getByRole("button", { name: "Remove Bangkok Dinner Cruise from favorites" }).getAttribute("aria-pressed")) === "true", "pressed");
    await p.goto(BASE + "/favorites");
    ok((await p.locator("article h3").allInnerTexts()).join() === "Bangkok Dinner Cruise", "favorite listed");
    await p.reload();
    ok(await p.locator("article").count() === 1, "persist after reload");
    await p.getByRole("button", { name: "Remove Bangkok Dinner Cruise from favorites" }).click();
    await p.getByText("No favorites saved").waitFor();
  });
  await step("J8", "Mobile nav open/close (button, Escape, expand sections)", async () => {
    const p = await newPage(mobile);
    await p.goto(BASE + "/");
    const open = p.getByRole("button", { name: "Open menu" });
    await open.click();
    const dlg = p.getByRole("dialog", { name: "Menu" });
    await dlg.waitFor();
    await dlg.getByRole("button", { name: "Destinations" }).click();
    ok(await dlg.getByRole("link", { name: "Phuket" }).isVisible(), "destinations not expanded");
    await dlg.getByRole("button", { name: "Categories" }).click();
    ok(await dlg.getByRole("link", { name: "Dinner Cruises" }).isVisible(), "categories not expanded");
    await p.keyboard.press("Escape");
    await dlg.waitFor({ state: "detached" });
    await open.click();
    await dlg.getByRole("button", { name: "Close menu" }).click();
    await dlg.waitFor({ state: "detached" });
    await open.click();
    await dlg.getByRole("button", { name: "Destinations" }).click();
    await dlg.getByRole("link", { name: "Krabi" }).click();
    await expectUrl(p, /\/krabi$/);
    await p.getByRole("dialog", { name: "Menu" }).waitFor({ state: "detached" });
  });
  await step("J9", "Contact panel open/close (click, Escape, outside click)", async () => {
    const p = await newPage(mobile);
    await p.goto(BASE + "/");
    const fab = p.getByRole("button", { name: "Open contact options" });
    ok(await p.getByRole("dialog", { name: "Contact the Get & Go local team" }).count() === 0, "must not auto-open");
    await fab.click();
    const panel = p.getByRole("dialog", { name: "Contact the Get & Go local team" });
    await panel.waitFor();
    ok(/Need help planning your trip\?/.test(await panel.innerText()), "heading");
    await p.keyboard.press("Escape");
    await panel.waitFor({ state: "detached" });
    await p.getByRole("button", { name: "Open contact options" }).click();
    await p.locator("h1").click({ force: true, position: { x: 5, y: 5 } });
    await panel.waitFor({ state: "detached" });
  });
  await step("J10", "Unconfigured channels (WhatsApp/LINE/Email) + form link", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/experiences/bangkok-dinner-cruise");
    await p.getByRole("button", { name: "Open contact options" }).click();
    const panel = p.getByRole("dialog", { name: "Contact the Get & Go local team" });
    const txt = await panel.innerText();
    for (const t of ["Demo: number not configured", "Demo: LINE not configured", "Demo: email not configured"]) ok(txt.includes(t), "missing: " + t);
    ok(await panel.locator("a[href^='https://wa.me'], a[href^='mailto:'], a[href*='line.me']").count() === 0, "unconfigured channel rendered a link");
    ok(await panel.locator('[aria-disabled="true"]').count() === 3, "expected 3 disabled rows");
    const form = panel.getByRole("link", { name: /Contact form/i });
    ok(/\/contact\?product=Bangkok%20Dinner%20Cruise/.test(await form.getAttribute("href")), "form link lacks product context");
    await form.click();
    await expectUrl(p, /\/contact\?product=/);
    ok(/Bangkok Dinner Cruise/.test(await p.locator("textarea").inputValue()), "message not prefilled");
  });
  await step("J11", "Invalid routes + custom 404", async () => {
    const p = await newPage(desktop);
    const bad = ["/nope", "/bangkok/spa", "/hua-hin/dinner-cruises", "/experiences/does-not-exist", "/categories/events-and-shows", "/travel-guide/nothing", "/atlantis"];
    const out = [];
    for (const u of bad) {
      const r = await p.goto(BASE + u);
      ok(r.status() === 404, `${u} → ${r.status()}`);
      ok(/This page has wandered off/.test(await p.locator("main").innerText()), `${u} not custom 404`);
      out.push(u);
    }
    const metas = await p.locator('meta[name="robots"]').evaluateAll((els) => els.map((e) => e.content));
    ok(metas.length > 0 && metas.every((c) => c.includes("noindex")), "404 should be noindex: " + metas.join("|"));
    return out.length + " routes returned custom 404";
  });
  await step("J12", "Empty search results + reset", async () => {
    const p = await newPage(desktop);
    await p.goto(BASE + "/experiences?destination=hua-hin&category=dinner-cruises");
    await p.getByText("No experiences match those filters").waitFor();
    await p.getByRole("link", { name: "Reset filters" }).first().click();
    await expectUrl(p, /\/experiences$/);
    ok(await p.locator("article").count() === 13, "reset should show all 13 products");
    await p.goto(BASE + "/experiences?q=zzzz");
    await p.getByText("No experiences match those filters").waitFor();
  });

  await b.close();
  fs.writeFileSync("e2e/results-journeys.json", JSON.stringify(results, null, 2));
  const failed = results.filter((r) => !r.pass).length;
  console.log(`\n${results.length - failed}/${results.length} journeys passed`);
  process.exit(failed ? 1 : 0);
})();
