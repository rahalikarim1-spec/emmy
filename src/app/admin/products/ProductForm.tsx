import { saveProductAction } from "@/lib/admin/actions";
import { can, type Role } from "@/lib/admin/roles";
import { categories, experienceTypes } from "@/data/categories";
import { destinations } from "@/data/destinations";
import type { TourismProduct } from "@/lib/types";
import { Button } from "@/components/ui/Button";

// Server component: supplier cost is rendered into the admin HTML only for permitted roles and
// never passed to a client component.
export function ProductForm({ role, product, error, saved }: { role: Role; product?: TourismProduct; error?: string; saved?: boolean }) {
  const p = product;
  const prod = can(role, "edit_products"), price = can(role, "edit_pricing"), content = can(role, "edit_content");
  const lbl = "block text-sm font-semibold";
  const dis = (ok: boolean) => (ok ? {} : { disabled: true, title: "Your role cannot edit this field" });
  return (
    <form action={saveProductAction} className="mt-4 space-y-6">
      <input type="hidden" name="id" value={p?.id ?? "new"} />
      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {saved && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">Saved to demo storage.</p>}
      <fieldset className="card grid gap-4 p-4 md:grid-cols-2"><legend className="px-1 text-sm font-bold">Basics</legend>
        <label className={lbl}>Name<input name="name" required defaultValue={p?.name} className="input mt-1 font-normal" {...dis(prod || content)} /></label>
        <label className={lbl}>Slug (URL)<input name="slug" defaultValue={p?.slug} placeholder="auto from name" className="input mt-1 font-normal" {...dis(prod)} /></label>
        <label className={lbl}>SKU<input readOnly value={p?.sku ?? "Generated on save"} className="input mt-1 bg-canvas font-mono font-normal" /></label>
        <label className={lbl}>Status<select name="status" defaultValue={p?.status ?? "draft"} className="input mt-1 font-normal" {...dis(prod)}><option>draft</option><option>active</option><option>inactive</option></select></label>
        <label className={lbl}>Destination<select name="destinationId" defaultValue={p?.destinationId} required className="input mt-1 font-normal" {...dis(prod)}><option value="">Choose…</option>{destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
        <label className={lbl}>Duration (minutes)<input name="durationMinutes" type="number" min={0} defaultValue={p?.durationMinutes} className="input mt-1 font-normal" /></label>
        <div className="md:col-span-2"><p className={lbl}>Categories (one or more)</p><div className="mt-1 flex flex-wrap gap-3">{categories.map((c) => <label key={c.id} className="flex min-h-10 items-center gap-2 text-sm"><input type="checkbox" name="categoryIds" value={c.id} defaultChecked={p?.categoryIds.includes(c.id)} {...dis(prod)} />{c.name}</label>)}</div></div>
        <div className="md:col-span-2"><p className={lbl}>Experience types</p><div className="mt-1 flex flex-wrap gap-3">{experienceTypes.map((t) => <label key={t.id} className="flex min-h-10 items-center gap-2 text-sm"><input type="checkbox" name="experienceTypes" value={t.id} defaultChecked={p?.experienceTypes.includes(t.id)} {...dis(prod)} />{t.name}</label>)}</div></div>
        <label className="flex min-h-10 items-center gap-2 text-sm"><input type="checkbox" name="featured" defaultChecked={p?.featured} {...dis(prod)} />Featured</label>
        <label className="flex min-h-10 items-center gap-2 text-sm"><input type="checkbox" name="isDemo" defaultChecked={p?.isDemo ?? true} {...dis(prod)} />Demo data (noindex, no structured-data offer)</label>
      </fieldset>

      <fieldset className="card grid gap-4 p-4 md:grid-cols-2"><legend className="px-1 text-sm font-bold">Pricing &amp; booking</legend>
        <label className={lbl}>Selling price, adult (THB)<input name="priceTHB" type="number" min={1} step="1" required defaultValue={p?.priceTHB} className="input mt-1 font-normal" {...dis(price)} /></label>
        <label className={lbl}>Child price (THB, optional)<input name="childPriceTHB" type="number" min={0} defaultValue={p?.childPriceTHB} className="input mt-1 font-normal" {...dis(price)} /></label>
        {can(role, "view_costs") ? <label className={lbl}>Supplier cost (THB, private)<input name="supplierCostTHB" type="number" min={0} defaultValue={p?.supplierCostTHB} className="input mt-1 font-normal" {...dis(price)} /></label> : <p className="text-xs text-muted md:self-end">Supplier cost is hidden for your role.</p>}
        <label className={lbl}>Booking mode<select name="bookingMode" defaultValue={p?.bookingMode ?? "on-request"} className="input mt-1 font-normal" {...dis(prod)}><option value="direct">direct (demo checkout)</option><option value="on-request">on-request (inquiry)</option><option value="affiliate">affiliate (partner link)</option></select></label>
        <label className={`${lbl} md:col-span-2`}>Affiliate URL (https only)<input name="affiliateUrl" type="url" defaultValue={p?.affiliateUrl} placeholder="https://partner.example/…" className="input mt-1 font-normal" {...dis(prod)} /></label>
      </fieldset>

      <fieldset className="card grid gap-4 p-4"><legend className="px-1 text-sm font-bold">Content &amp; images</legend>
        <label className={lbl}>Short description<textarea name="shortDescription" rows={2} defaultValue={p?.shortDescription} className="input mt-1 font-normal" {...dis(content)} /></label>
        <label className={lbl}>Description<textarea name="description" rows={4} defaultValue={p?.description} className="input mt-1 font-normal" {...dis(content)} /></label>
        <div className="grid gap-4 md:grid-cols-3">
          <label className={lbl}>Highlights (one per line)<textarea name="highlights" rows={4} defaultValue={p?.highlights.join("\n")} className="input mt-1 font-normal" {...dis(content)} /></label>
          <label className={lbl}>Included (one per line)<textarea name="inclusions" rows={4} defaultValue={p?.inclusions.join("\n")} className="input mt-1 font-normal" {...dis(content)} /></label>
          <label className={lbl}>Not included (one per line)<textarea name="exclusions" rows={4} defaultValue={p?.exclusions.join("\n")} className="input mt-1 font-normal" {...dis(content)} /></label>
        </div>
        <label className={lbl}>Meeting point<input name="meetingPoint" defaultValue={p?.meetingPoint} className="input mt-1 font-normal" {...dis(content)} /></label>
        <label className={lbl}>Image references (optional, one per line: /images/photos/… path or https URL; authentic supplier photos only, leave empty until supplied)<textarea name="images" rows={3} defaultValue={p?.images.join("\n") ?? ""} className="input mt-1 font-mono text-sm font-normal" {...dis(content)} /></label>
      </fieldset>

      <fieldset className="card grid gap-4 p-4"><legend className="px-1 text-sm font-bold">SEO</legend>
        <label className={lbl}>SEO title (aim for ≤ 60 characters)<input name="seoTitle" defaultValue={p?.seo.title} className="input mt-1 font-normal" {...dis(content)} /></label>
        <label className={lbl}>Meta description (aim for ≤ 155 characters)<textarea name="seoDescription" rows={2} defaultValue={p?.seo.description} className="input mt-1 font-normal" {...dis(content)} /></label>
        <div className="grid gap-4 md:grid-cols-2"><label className={lbl}>Primary keyword<input name="primaryKeyword" defaultValue={p?.seo.primaryKeyword} className="input mt-1 font-normal" {...dis(content)} /></label>
          <label className={lbl}>Supporting keywords (comma separated)<input name="supportingKeywords" defaultValue={p?.seo.supportingKeywords.join(", ")} className="input mt-1 font-normal" {...dis(content)} /></label></div>
      </fieldset>
      <Button type="submit" variant="primary" size="lg">Save to demo storage</Button>
    </form>
  );
}
