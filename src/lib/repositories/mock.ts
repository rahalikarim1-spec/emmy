import "server-only";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { destinations } from "@/data/destinations";
import { products } from "@/data/products";
import { suppliers } from "@/data/suppliers";
import type { PublicProduct, TourismProduct } from "@/lib/types";
import type { AdminRepository, CatalogRepository, ProductFilter } from "./types";

export function toPublicProduct(p: TourismProduct): PublicProduct {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { supplierCostTHB, supplierId, ...rest } = p;
  return rest;
}

const active = () => products.filter((p) => p.status === "active");

function matchesQuery(p: TourismProduct, q: string) {
  const hay = [p.name, p.shortDescription, p.seo.primaryKeyword, ...p.seo.supportingKeywords, p.destinationId].join(" ").toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((t) => hay.includes(t));
}

export const mockCatalog: CatalogRepository = {
  async listDestinations() { return destinations; },
  async getDestination(slug) { return destinations.find((d) => d.slug === slug); },
  async listCategories() {
    const used = new Set(active().flatMap((p) => p.categoryIds));
    return categories.filter((c) => used.has(c.id));
  },
  async getCategory(slug) {
    const used = new Set(active().flatMap((p) => p.categoryIds));
    return categories.find((c) => c.slug === slug && used.has(c.id));
  },
  async listProducts(f: ProductFilter = {}) {
    let list = active().filter(
      (p) =>
        (!f.destination || p.destinationId === f.destination) &&
        (!f.category || p.categoryIds.includes(f.category)) &&
        (!f.type || p.experienceTypes.includes(f.type)) &&
        (!f.q || matchesQuery(p, f.q))
    );
    if (f.sort === "price-asc") list = [...list].sort((a, b) => a.priceTHB - b.priceTHB);
    else if (f.sort === "price-desc") list = [...list].sort((a, b) => b.priceTHB - a.priceTHB);
    else list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured)); // relevance: editorial featured first
    return list.map(toPublicProduct);
  },
  async getProductBySlug(slug) {
    const p = active().find((x) => x.slug === slug);
    return p && toPublicProduct(p);
  },
  async getProductsByIds(ids) { return active().filter((p) => ids.includes(p.id)).map(toPublicProduct); },
  async listArticles() { return articles; },
  async getArticle(slug) { return articles.find((a) => a.slug === slug); },
};

const PREFIX: Record<string, string> = { bangkok: "BKK", pattaya: "PTY", phuket: "HKT", krabi: "KRB", "hua-hin": "HHQ" };
const CAT: Record<string, string> = {
  "dinner-cruises": "CRU", attractions: "ATT", "island-tours": "ISL", "private-tours": "PRV", "spa-and-wellness": "SPA",
  "food-and-dining": "FOD", "tours-activities": "ACT", "events-and-shows": "EVT", "airport-transfers": "TRF", accommodation: "ACC",
};

export const mockAdmin: AdminRepository = {
  async listAllProducts() { return products; },
  async listSuppliers() { return suppliers; },
  async listInquiries() { return []; },
  async nextSku(destinationId, categoryId) {
    const prefix = `${PREFIX[destinationId] ?? "THA"}-${CAT[categoryId] ?? "GEN"}-`;
    const n = products.filter((p) => p.sku.startsWith(prefix)).length + 1;
    return `${prefix}${String(n).padStart(3, "0")}`;
  },
};
