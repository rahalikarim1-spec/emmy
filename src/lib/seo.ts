import { isIllustrative } from "./media";
import type { Metadata } from "next";
import { absoluteUrl, site } from "./site";

interface MetaInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  /** Force noindex regardless of environment (demo/unfinished/utility pages). */
  noindex?: boolean;
  type?: "website" | "article";
}

export function buildMetadata({ title, description, path, image: rawImage, noindex, type = "website" }: MetaInput): Metadata {
  // Illustrative/AI images are never promoted as a page's social or structured-data image; the brand image is used instead.
  const image = isIllustrative(rawImage) ? undefined : rawImage;
  const index = site.allowIndexing && !noindex;
  // Pages without an authentic photograph fall back to the Get & Go brand image (not a product photo).
  const img = absoluteUrl(image ?? "/images/brand/getngo-social.png");
  const imgSize = image ? { width: 1200, height: 800 } : { width: 1200, height: 630 };
  const suffix = ` | ${site.name}`;
  const full = title.includes(site.name) || title.length + suffix.length > 60 ? title : title + suffix;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: absoluteUrl(path) },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { title, description, url: absoluteUrl(path), siteName: site.name, type, images: [{ url: img, ...imgSize }], locale: "en_US" },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function itemListLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/images/brand/getngo-icon.png"),
  description: site.description,
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "en",
};
