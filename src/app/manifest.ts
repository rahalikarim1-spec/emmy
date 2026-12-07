import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#FAF8FF",
    theme_color: "#3B0D5C",
    icons: [
      { src: "/images/brand/getngo-icon.png", sizes: "512x512", type: "image/png" },
      { src: "/images/brand/getngo-apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
