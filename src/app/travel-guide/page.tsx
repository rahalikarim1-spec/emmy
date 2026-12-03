import { catalog } from "@/lib/repositories";
import { buildMetadata, itemListLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ArticleCard } from "@/components/ArticleCard";

export const metadata = buildMetadata({
  title: "Thailand Travel Guide: Tips, Itineraries & Planning",
  description: "Practical Thailand travel guides: what to do in Bangkok, how to choose a dinner cruise, island tour comparisons and first-trip planning.",
  path: "/travel-guide",
});

export default async function TravelGuidePage() {
  const [articles, destinations, categories] = await Promise.all([catalog.listArticles(), catalog.listDestinations(), catalog.listCategories()]);
  return (
    <>
      <JsonLd data={itemListLd(articles.map((a) => ({ name: a.title, path: `/travel-guide/${a.slug}` })))} />
      <PageHero crumbs={[{ name: "Travel Guide", path: "/travel-guide" }]} title="Thailand Travel Guide" intro="Planning advice that links straight to the experiences it mentions." image="/images/scenes/guide.svg" />
      <section className="container-x section"><ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articles.map((a) => <li key={a.id}><ArticleCard article={a} destinations={destinations} categories={categories} /></li>)}</ul></section>
    </>
  );
}
