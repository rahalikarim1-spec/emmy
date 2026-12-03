import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  if (!site.allowIndexing) return { rules: { userAgent: "*", disallow: "/" } }; // staging protection
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/booking", "/checkout", "/account", "/my-bookings", "/favorites", "/api/"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
