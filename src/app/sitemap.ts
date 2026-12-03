import type { MetadataRoute } from "next";
import { catalog } from "@/lib/repositories";
import { landingPlan, segmentToCategory } from "@/data/categories";
import { absoluteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [destinations, categories, products, articles] = await Promise.all([catalog.listDestinations(), catalog.listCategories(), catalog.listProducts(), catalog.listArticles()]);
  const urls: string[] = ["/", "/destinations", "/categories", "/travel-guide", "/about", "/contact", "/faq", "/privacy-policy", "/terms-and-conditions", "/refund-policy", "/affiliate-disclosure"];
  for (const d of destinations) {
    urls.push(`/${d.slug}`);
    for (const seg of landingPlan[d.slug] ?? []) {
      const cat = categories.find((c) => c.id === segmentToCategory[seg]);
      if (cat && products.some((p) => p.destinationId === d.id && p.categoryIds.includes(cat.id))) urls.push(`/${d.slug}/${seg}`);
    }
  }
  for (const c of categories) urls.push(`/categories/${c.slug}`);
  for (const a of articles) urls.push(`/travel-guide/${a.slug}`);
  // Demo products are noindex, so they stay out of the sitemap until real data replaces them.
  for (const p of products) if (!p.isDemo) urls.push(`/experiences/${p.slug}`);
  return urls.map((u) => ({ url: absoluteUrl(u) }));
}
