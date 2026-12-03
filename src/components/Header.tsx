import { catalog } from "@/lib/repositories";
import { HeaderClient } from "./HeaderClient";

export async function Header() {
  const [destinations, categories] = await Promise.all([catalog.listDestinations(), catalog.listCategories()]);
  const slugs = new Set(categories.map((c) => c.slug));
  // Primary nav shows only categories that have published products.
  const primary = [
    { href: "/categories/attractions", label: "Attractions", slug: "attractions" },
    { href: "/categories/tours-activities", label: "Tours & Activities", slug: "tours-activities" },
    { href: "/categories/dinner-cruises", label: "Dinner Cruises", slug: "dinner-cruises" },
    { href: "/categories/spa-and-wellness", label: "Spa & Wellness", slug: "spa-and-wellness" },
    { href: "/categories/events-and-shows", label: "Events", slug: "events-and-shows" },
  ].filter((i) => slugs.has(i.slug));
  return (
    <HeaderClient
      destinations={destinations.map((d) => ({ name: d.name, slug: d.slug }))}
      categories={categories.map((c) => ({ name: c.name, slug: c.slug }))}
      primary={primary.map(({ href, label }) => ({ href, label }))}
    />
  );
}
