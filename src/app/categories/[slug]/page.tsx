import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog } from "@/lib/repositories";
import { landingPlan, segmentToCategory } from "@/data/categories";
import { buildMetadata, itemListLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { ArticleCard } from "@/components/ArticleCard";

export const dynamicParams = false;
export async function generateStaticParams() { return (await catalog.listCategories()).map((c) => ({ slug: c.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = await catalog.getCategory(slug);
  if (!c) return {};
  return buildMetadata({ title: `${c.name} in Thailand: Compare Experiences`, description: `${c.description} Compare options across Thailand's top destinations.`, path: `/categories/${c.slug}`, image: c.image });
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = await catalog.getCategory(slug);
  if (!c) notFound();
  const [products, destinations, categories, articles] = await Promise.all([catalog.listProducts({ category: c.id }), catalog.listDestinations(), catalog.listCategories(), catalog.listArticles()]);
  const matchingDest = destinations.flatMap((d) => (landingPlan[d.slug] ?? []).filter((s) => segmentToCategory[s] === c.id && products.some((p) => p.destinationId === d.id)).map((s) => ({ d, s })));
  const related = categories.filter((x) => x.id !== c.id).slice(0, 4);
  const guides = articles.filter((a) => a.categoryIds.includes(c.id)).slice(0, 3);
  return (
    <>
      <JsonLd data={itemListLd(products.map((p) => ({ name: p.name, path: `/experiences/${p.slug}` })))} />
      <PageHero crumbs={[{ name: "Categories", path: "/categories" }, { name: c.name, path: `/categories/${c.slug}` }]} title={`${c.name} in Thailand`} intro={c.description} image={c.image} />
      <section className="container-x section"><ProductGrid srHeading="Available experiences" products={products} destinations={destinations} categories={categories} /></section>
      <section className="bg-white section"><div className="container-x grid gap-8 md:grid-cols-2">
        {matchingDest.length > 0 && <div><h2 className="!text-2xl text-primary-dark">Where to find {c.name.toLowerCase()}</h2><ul className="mt-3 space-y-1">{matchingDest.map(({ d, s }) => <li key={`${d.id}${s}`}><Link className="link" href={`/${d.slug}/${s}`}>Explore {d.name} {c.name.toLowerCase()}</Link></li>)}</ul></div>}
        <div><h2 className="!text-2xl text-primary-dark">Related categories</h2><ul className="mt-3 space-y-1">{related.map((r) => <li key={r.id}><Link className="link" href={`/categories/${r.slug}`}>{r.name} in Thailand</Link></li>)}</ul></div>
      </div></section>
      {guides.length > 0 && <section className="container-x section"><SectionHeading title="Useful guides" /><ul className="grid gap-5 md:grid-cols-3">{guides.map((a) => <li key={a.id}><ArticleCard article={a} destinations={destinations} categories={categories} /></li>)}</ul></section>}
    </>
  );
}
