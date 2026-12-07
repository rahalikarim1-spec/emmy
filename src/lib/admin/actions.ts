"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { assertAdmin } from "./guard";
import { can } from "./roles";
import { demoStore, generateSku } from "./demo-store";
import { categories, experienceTypes } from "@/data/categories";
import { destinations } from "@/data/destinations";
import type { BookingMode, TourismProduct } from "@/lib/types";

const lines = (v: FormDataEntryValue | null) => String(v ?? "").split("\n").map((s) => s.trim()).filter(Boolean);
const num = (v: FormDataEntryValue | null) => { const n = Number(String(v ?? "").replace(/,/g, "")); return Number.isFinite(n) ? n : NaN; };
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const fail = (id: string, msg: string): never => redirect(`/admin/products/${id}?error=${encodeURIComponent(msg)}`);

export async function saveProductAction(formData: FormData) {
  const role = assertAdmin();
  const id = String(formData.get("id") ?? "new");
  const isNew = id === "new";
  const list = await demoStore.list();
  const existing = isNew ? undefined : list.find((p) => p.id === id);
  if (!isNew && !existing) fail("new", "Product not found.");

  // Permission-aware field handling: roles lacking a permission cannot change those fields.
  const canProducts = can(role, "edit_products");
  const canPricing = can(role, "edit_pricing");
  const canContent = can(role, "edit_content");
  if (!canProducts && !canPricing && !canContent) fail(id, "Your role cannot edit products.");
  if (isNew && !canProducts) fail("new", "Your role cannot create products.");
  const base: TourismProduct | undefined = existing;

  const name = String(formData.get("name") ?? base?.name ?? "").trim();
  const destinationId = String(formData.get("destinationId") ?? base?.destinationId ?? "");
  const categoryIds = canProducts ? formData.getAll("categoryIds").map(String) : base?.categoryIds ?? [];
  if (!name) fail(id, "Name is required.");
  if (!destinations.some((d) => d.id === destinationId)) fail(id, "Choose a destination.");
  if (!categoryIds.length || !categoryIds.every((c) => categories.some((x) => x.id === c))) fail(id, "Choose at least one valid category.");

  const slug = canProducts ? slugify(String(formData.get("slug") || name)) : base!.slug;
  if (!slug) fail(id, "Slug is invalid.");
  if (list.some((p) => p.slug === slug && p.id !== base?.id)) fail(id, `Slug "${slug}" is already used by another product.`);

  const priceTHB = canPricing ? num(formData.get("priceTHB")) : base!.priceTHB;
  if (!(priceTHB > 0)) fail(id, "Selling price must be greater than 0.");
  const childRaw = String(formData.get("childPriceTHB") ?? "").trim();
  const childPriceTHB = canPricing ? (childRaw ? num(childRaw) : undefined) : base?.childPriceTHB;
  if (childPriceTHB !== undefined && !(childPriceTHB >= 0)) fail(id, "Child price is invalid.");
  let supplierCostTHB = base?.supplierCostTHB;
  if (canPricing && can(role, "view_costs")) {
    const costRaw = String(formData.get("supplierCostTHB") ?? "").trim();
    supplierCostTHB = costRaw ? num(costRaw) : undefined;
    if (supplierCostTHB !== undefined && !(supplierCostTHB >= 0)) fail(id, "Supplier cost is invalid.");
  }

  const bookingMode = (canProducts ? String(formData.get("bookingMode")) : base!.bookingMode) as BookingMode;
  if (!["affiliate", "direct", "on-request"].includes(bookingMode)) fail(id, "Invalid booking mode.");
  const affiliateUrl = canProducts ? String(formData.get("affiliateUrl") ?? "").trim() || undefined : base?.affiliateUrl;
  if (affiliateUrl && !/^https:\/\/[^\s]+$/.test(affiliateUrl)) fail(id, "Affiliate URL must start with https://");

  const images = canContent ? lines(formData.get("images")) : base?.images ?? [];
  // Images are optional: empty until authentic supplier photographs are supplied.
  if (images.some((i) => !/^(\/[^\s]+|https:\/\/[^\s]+)$/.test(i))) fail(id, "Image references must be /local/paths or https:// URLs.");

  const status = (canProducts ? String(formData.get("status")) : base!.status) as TourismProduct["status"];
  if (!["draft", "active", "inactive"].includes(status)) fail(id, "Invalid status.");
  const duration = num(formData.get("durationMinutes"));

  const sku = base?.sku ?? generateSku(list, destinationId, categoryIds[0]);
  const pick = <T,>(a: T, b: T) => (canContent ? a : b);
  const product: TourismProduct = {
    id: base?.id ?? `p${Date.now().toString(36)}`,
    sku, slug, name,
    destinationId, categoryIds,
    supplierId: base?.supplierId ?? "sup-demo-1",
    description: pick(String(formData.get("description") ?? "").trim(), base?.description ?? ""),
    shortDescription: pick(String(formData.get("shortDescription") ?? "").trim(), base?.shortDescription ?? ""),
    highlights: pick(lines(formData.get("highlights")), base?.highlights ?? []),
    images,
    durationMinutes: Number.isFinite(duration) && duration > 0 ? duration : undefined,
    priceTHB, childPriceTHB, supplierCostTHB, currency: "THB",
    bookingMode, affiliateUrl,
    cancellationPolicy: base?.cancellationPolicy ?? "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    meetingPoint: pick(String(formData.get("meetingPoint") ?? "").trim() || undefined, base?.meetingPoint),
    importantInfo: base?.importantInfo ?? ["Prices and availability shown are demo data and are not bookable."],
    inclusions: pick(lines(formData.get("inclusions")), base?.inclusions ?? []),
    exclusions: pick(lines(formData.get("exclusions")), base?.exclusions ?? []),
    experienceTypes: canProducts ? formData.getAll("experienceTypes").map(String).filter((t) => experienceTypes.some((x) => x.id === t)) : base?.experienceTypes ?? [],
    featured: canProducts ? formData.get("featured") === "on" : base?.featured ?? false,
    status,
    isDemo: canProducts ? formData.get("isDemo") === "on" : base?.isDemo ?? true,
    seo: {
      title: pick(String(formData.get("seoTitle") ?? "").trim(), base?.seo.title ?? name),
      description: pick(String(formData.get("seoDescription") ?? "").trim(), base?.seo.description ?? ""),
      primaryKeyword: pick(String(formData.get("primaryKeyword") ?? "").trim(), base?.seo.primaryKeyword ?? ""),
      supportingKeywords: pick(String(formData.get("supportingKeywords") ?? "").split(",").map((s) => s.trim()).filter(Boolean), base?.seo.supportingKeywords ?? []),
    },
  };
  await demoStore.upsert(product);
  revalidatePath("/admin", "layout");
  redirect(`/admin/products/${product.id}?saved=1`);
}

export async function setStatusAction(formData: FormData) {
  const role = assertAdmin();
  if (!can(role, "edit_products")) redirect("/admin/products");
  const p = await demoStore.get(String(formData.get("id")));
  const status = String(formData.get("status"));
  if (p && ["draft", "active", "inactive"].includes(status)) await demoStore.upsert({ ...p, status: status as TourismProduct["status"] });
  revalidatePath("/admin", "layout");
  redirect("/admin/products");
}

export async function resetDemoAction() {
  assertAdmin();
  await demoStore.reset();
  revalidatePath("/admin", "layout");
  redirect("/admin?reset=1");
}
