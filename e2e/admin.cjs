// Needs 3 servers (see docs/QA_REPORT.md): A=owner admin :3100, B=sales role :3101, C=admin disabled :3102
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const A = "http://localhost:3100", B = "http://localhost:3101", C = "http://localhost:3102";
const results = [];
const ok = (c, m) => { if (!c) throw new Error(m); };
async function step(id, fn) { try { const n = await fn(); results.push({ id, pass: true, note: n || "" }); console.log("PASS", id, n || ""); } catch (e) { results.push({ id, pass: false, note: e.message.split("\n")[0] }); console.log("FAIL", id, "::", e.message.split("\n")[0]); } }
const walk = (d, o = []) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); f.isDirectory() ? walk(p, o) : o.push(p); } return o; };

(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1300, height: 900 } })).newPage(); p.setDefaultTimeout(8000);
  await p.goto(A + "/admin"); await p.getByRole("button", { name: "Reset demo data" }).click(); await p.waitForURL(/reset=1/);

  await step("A1 all 11 modules render", async () => {
    for (const m of ["", "/products", "/destinations", "/categories", "/suppliers", "/bookings", "/customers", "/inquiries", "/travel-guide", "/seo", "/settings"]) {
      const r = await p.goto(A + "/admin" + m); ok(r.status() === 200, m + " " + r.status());
      ok(/DEMO ADMIN/.test(await p.locator("body").innerText()), m + " no demo banner");
    }
  });
  let newId;
  await step("A2 create product (SKU generated, multi-category, cost/margin)", async () => {
    await p.goto(A + "/admin/products/new");
    await p.locator("[name=name]").fill("Test Phuket Sunset Cruise");
    await p.locator("[name=destinationId]").selectOption("phuket");
    await p.locator("[value=island-tours]").check(); await p.locator("[value=private-tours]").check();
    await p.locator("[name=priceTHB]").fill("3000");
    await p.locator("[name=supplierCostTHB]").fill("2400");
    await p.locator("[name=bookingMode]").selectOption("affiliate");
    await p.locator("[name=affiliateUrl]").fill("https://partner.invalid/x");
    await p.locator("[name=seoTitle]").fill("Phuket Sunset Cruise");
    await p.getByRole("button", { name: "Save to demo storage" }).click();
    await p.getByText("Saved to demo storage.").waitFor();
    newId = p.url().match(/products\/([^/?]+)/)[1];
    const txt = await p.locator("main").innerText();
    ok(/HKT-ISL-002/.test(txt), "SKU not HKT-ISL-002: " + txt.match(/[A-Z]{3}-[A-Z]{3}-\d+/));
    ok(/20\.0%/.test(txt), "margin 20% missing");
    ok(await p.locator("[value=island-tours]").isChecked() && await p.locator("[value=private-tours]").isChecked(), "categories not kept");
  });
  await step("A3 second product gets next unique SKU", async () => {
    await p.goto(A + "/admin/products/new");
    await p.locator("[name=name]").fill("Test Second");
    await p.locator("[name=destinationId]").selectOption("phuket"); await p.locator("[value=island-tours]").check();
    await p.locator("[name=priceTHB]").fill("100");
    await p.getByRole("button", { name: "Save to demo storage" }).click(); await p.getByText("Saved to demo storage.").waitFor();
    ok(/HKT-ISL-003/.test(await p.locator("main").innerText()), "expected HKT-ISL-003");
  });
  await step("A4 validation: duplicate slug, bad affiliate URL, no category, price 0", async () => {
    const cases = [
      [async () => { await p.locator("[name=name]").fill("X"); await p.locator("[name=slug]").fill("bangkok-dinner-cruise"); await p.locator("[name=destinationId]").selectOption("bangkok"); await p.locator("[value=dinner-cruises]").check(); await p.locator("[name=priceTHB]").fill("10"); }, /already used/],
      [async () => { await p.locator("[name=name]").fill("X2"); await p.locator("[name=destinationId]").selectOption("bangkok"); await p.locator("[value=dinner-cruises]").check(); await p.locator("[name=priceTHB]").fill("10"); await p.locator("[name=affiliateUrl]").evaluate((e) => { e.type = "text"; e.value = "http://insecure.example"; }); }, /https/],
      [async () => { await p.locator("[name=name]").fill("X3"); await p.locator("[name=destinationId]").selectOption("bangkok"); await p.locator("[name=priceTHB]").fill("10"); }, /at least one valid category/],
      [async () => { await p.locator("[name=name]").fill("X4"); await p.locator("[name=destinationId]").selectOption("bangkok"); await p.locator("[value=dinner-cruises]").check(); await p.locator("[name=priceTHB]").evaluate((e) => { e.removeAttribute("min"); e.value = "0"; }); }, /greater than 0/],
    ];
    for (const [fill, re] of cases) { await p.goto(A + "/admin/products/new"); await fill(); await p.getByRole("button", { name: "Save to demo storage" }).click(); await p.getByRole("alert").filter({ hasText: re }).first().waitFor(); }
  });
  await step("A5 edit price/cost, status, images; margin recalculates", async () => {
    await p.goto(A + "/admin/products/" + newId);
    await p.locator("[name=priceTHB]").fill("4000"); await p.locator("[name=supplierCostTHB]").fill("3000");
    await p.locator("form [name=status]").selectOption("active");
    await p.locator("[name=images]").fill("/images/scenes/yacht.svg\nhttps://cdn.invalid/a.jpg");
    await p.getByRole("button", { name: "Save to demo storage" }).click(); await p.getByText("Saved to demo storage.").waitFor();
    ok(/25\.0%/.test(await p.locator("main").innerText()), "margin 25%");
    await p.goto(A + "/admin/products/" + newId); await p.locator("[name=images]").fill("javascript:alert(1)"); await p.getByRole("button", { name: "Save to demo storage" }).click();
    await p.getByRole("alert").filter({ hasText: /Image references/ }).first().waitFor();
  });
  await step("A6 quick status change from list + preview", async () => {
    await p.goto(A + "/admin/products");
    const row = p.locator("tr", { hasText: "Test Phuket Sunset Cruise" });
    await row.getByLabel("Status for Test Phuket Sunset Cruise").selectOption("inactive"); await row.getByRole("button", { name: "Set" }).click();
    await p.waitForURL(/\/admin\/products$/);
    ok(/inactive/.test(await p.locator("tr", { hasText: "Test Phuket Sunset Cruise" }).locator("select").inputValue()), "status not saved");
    await p.goto(A + "/admin/products/" + newId + "/preview");
    const t = (await p.locator("main").innerText()).replace(/localhost:3000/g, "SITE"); // snippet shows the configured site host (default localhost:3000), not a cost
    ok(/Preview: Test Phuket Sunset Cruise/.test(t) && !/3000|2400/.test(t.replace(/4000/, "")), "preview shows cost?");
  });
  await step("A7 admin edits do NOT change public site", async () => {
    const r = await p.goto(A + "/experiences/" + "test-phuket-sunset-cruise"); ok(r.status() === 404, "public page exists: " + r.status());
    ok(!(await (await fetch(A + "/sitemap.xml")).text()).includes("test-phuket"), "in sitemap");
  });
  await step("A8 server action rejects when admin disabled (real action ID posted to disabled server)", async () => {
    const html = await (await fetch(A + "/admin/products/new")).text();
    const id = html.match(/\$ACTION_ID_([0-9a-f]+)/)?.[1];
    ok(id, "could not find action id");
    const fd = new FormData(); fd.append("id", "new"); fd.append("name", "HACKED PRODUCT"); fd.append("destinationId", "bangkok"); fd.append("categoryIds", "attractions"); fd.append("priceTHB", "1"); fd.append("images", "/x.svg");
    const r = await fetch(C + "/admin/products/new", { method: "POST", headers: { "Next-Action": id }, body: fd, redirect: "manual" });
    const body = await r.text();
    ok(!/saved=1/.test(r.headers.get("x-action-redirect") || "") && !/saved=1/.test(body), "action appears to have run: " + r.status);
    ok(!(await (await fetch(A + "/admin/products")).text()).includes("HACKED PRODUCT"), "product was written!");
    ok((await fetch(C + "/admin")).status === 404 && (await fetch(C + "/admin/products")).status === 404, "pages reachable while disabled");
    return "POST status " + r.status;
  });
  const pb = await (await b.newContext({ viewport: { width: 1300, height: 900 } })).newPage(); pb.setDefaultTimeout(8000);
  await step("A9 sales role: no supplier cost anywhere in HTML", async () => {
    await pb.goto(B + "/admin/products"); const t = await pb.content();
    ok(!/Supplier cost|Margin/i.test(await pb.locator("table").innerText()), "cost/margin columns visible");
    ok(!t.includes("supplierCostTHB") && !/\b1180\b|\b950\b|\b1100\b/.test(await pb.locator("main").innerText()), "cost number leaked");
    await pb.goto(B + "/admin/products/p1"); ok(await pb.locator("[name=supplierCostTHB]").count() === 0, "cost field present");
    ok(await pb.locator("[name=name]").isDisabled(), "sales should not edit name");
    ok(await pb.locator("[name=priceTHB]").isEnabled(), "sales should edit price");
  });
  await step("A10 no supplier data in public HTML/RSC/API/client bundles", async () => {
    const urls = ["/", "/experiences", "/experiences/bangkok-dinner-cruise", "/bangkok", "/bangkok/dinner-cruises", "/categories/dinner-cruises", "/favorites", "/booking?product=bangkok-dinner-cruise", "/api/health", "/sitemap.xml"];
    for (const u of urls) for (const h of [{}, { RSC: "1" }]) { const t = await (await fetch(A + u, { headers: h })).text(); ok(!/supplierCost|supplierId|sup-demo/.test(t), `leak in ${u} ${JSON.stringify(h)}`); }
    const files = walk(".next/static").filter((f) => /\.(js|css|html)$/.test(f)); let n = 0;
    for (const f of files) { const t = fs.readFileSync(f, "utf8"); n++; ok(!/supplierCost|sup-demo/.test(t), "leak in client bundle " + f); }
    const pre = walk(".next/server/app").filter((f) => /\.(html|rsc)$/.test(f) && !f.includes("/admin"));
    for (const f of pre) ok(!/supplierCost|sup-demo/.test(fs.readFileSync(f, "utf8")), "leak in prerendered " + f);
    return `${urls.length * 2} live responses, ${n} client files, ${pre.length} prerendered public files clean`;
  });
  await p.goto(A + "/admin"); await p.getByRole("button", { name: "Reset demo data" }).click();
  await b.close();
  fs.writeFileSync("e2e/results-admin.json", JSON.stringify(results, null, 2));
  console.log(`${results.filter((r) => r.pass).length}/${results.length} admin checks passed`);
})();
