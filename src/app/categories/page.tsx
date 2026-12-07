import { catalog } from "@/lib/repositories";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { CategoryCard } from "@/components/CategoryCard";

export const metadata = buildMetadata({
  title: "Thailand Tours & Activities by Category",
  description: "Browse Thailand experiences by category: dinner cruises, attraction tickets, island tours, private tours, spa, dining and more.",
  path: "/categories",
});

export default async function CategoriesPage() {
  const categories = await catalog.listCategories();
  return (
    <>
      <PageHero crumbs={[{ name: "Categories", path: "/categories" }]} title="Experiences by Category" intro="Only categories with available experiences are shown." />
      <section className="container-x section"><ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{categories.map((c) => <li key={c.id} className="h-full"><CategoryCard category={c} /></li>)}</ul></section>
    </>
  );
}
