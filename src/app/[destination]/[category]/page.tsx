import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog } from "@/lib/repositories";
import { landingPlan, segmentToCategory } from "@/data/categories";
import { landingSeo } from "@/config/keywords";
import { buildMetadata, itemListLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { ArticleCard } from "@/components/ArticleCard";

export const dynamicParams = false;

async function resolve(destSlug: string, segment: string) {
  const [d, cats] = await Promise.all([catalog.getDestination(destSlug), catalog.listCategories()]);
  const cat = cats.find((c) => c.id === segmentToCategory[segment]);
  if (!d || !cat || !landingPlan[d.slug]?.includes(segment)) return null;
  const products = await catalog.listProducts({ destination: d.id, category: cat.id });
  if (!products.length) return null; // never publish empty landing pages
  return { d, cat, products, seo: landingSeo(d.name, d.slug, segment, cat.name) };
}

export async function generateStaticParams() {
  const out: { destination: string; category: string }[] = [];
  for (const [destination, segs] of Object.entries(landingPlan)) for (const category of segs) if (await resolve(destination, category)) out.push({ destination, category });
  return out;
}

export async function generateMetadata({ params }: { params: Promise<{ destination: string; category: string }> }) {
  const { destination, category } = await params;
  const r = await resolve(destination, category);
  if (!r) return {};
  return buildMetadata({ title: r.seo.title, description: r.seo.description, path: r.seo.path, image: r.cat.image });
}

export default async function LandingPage({ params }: { params: Promise<{ destination: string; category: string }> }) {
  const { destination, category } = await params;
  const r = await resolve(destination, category);
  if (!r) notFound();
  const { d, cat, products, seo } = r;
  const [destinations, categories, articles] = await Promise.all([catalog.listDestinations(), catalog.listCategories(), catalog.listArticles()]);
  const destProducts = await catalog.listProducts({ destination: d.id });
  const siblings = (landingPlan[d.slug] ?? []).filter((s) => s !== category && destProducts.some((p) => p.categoryIds.includes(segmentToCategory[s])));
  const sibCats = siblings.map((s) => ({ s, c: categories.find((c) => c.id === segmentToCategory[s]) })).filter((x) => x.c);
  const guides = articles.filter((a) => a.destinationIds.includes(d.id) && a.categoryIds.includes(cat.id)).slice(0, 3);

  return (
    <>
      <JsonLd data={itemListLd(products.map((p) => ({ name: p.name, path: `/experiences/${p.slug}` })))} />
      <PageHero crumbs={[{ name: d.name, path: `/${d.slug}` }, { name: cat.name, path: seo.path }]} title={seo.h1} intro={`${cat.description} Showing options in ${d.name}.`} image={cat.image} />
      <section className="container-x section"><ProductGrid products={products} destinations={destinations} categories={categories} /></section>
      <section className="bg-white section"><div className="container-x grid gap-8 md:grid-cols-2">
        <div><h2 className="!text-2xl text-primary-dark">More in {d.name}</h2>
          <ul className="mt-3 space-y-1"><li><Link className="link" href={`/${d.slug}`}>All things to do in {d.name}</Link></li>
            {sibCats.map(({ s, c }) => <li key={s}><Link className="link" href={`/${d.slug}/${s}`}>{d.name} {c!.name.toLowerCase()}</Link></li>)}</ul></div>
        <div><h2 className="!text-2xl text-primary-dark">Same category elsewhere</h2>
          <p className="mt-3"><Link className="link" href={`/categories/${cat.slug}`}>Explore {cat.name.toLowerCase()} across Thailand</Link></p></div>
      </div></section>
      {guides.length > 0 && <section className="container-x section"><SectionHeading title="Helpful guides" /><ul className="grid gap-5 md:grid-cols-3">{guides.map((a) => <li key={a.id}><ArticleCard article={a} destinations={destinations} categories={categories} /></li>)}</ul></section>}
    </>
  );
}
