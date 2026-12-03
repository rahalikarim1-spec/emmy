import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog } from "@/lib/repositories";
import { destinationSeo } from "@/config/keywords";
import { landingPlan, segmentToCategory } from "@/data/categories";
import { absoluteUrl } from "@/lib/site";
import { buildMetadata, itemListLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { ArticleCard } from "@/components/ArticleCard";
import { CategoryIcon } from "@/components/CategoryIcon";

export const dynamicParams = false;
export async function generateStaticParams() {
  return (await catalog.listDestinations()).map((d) => ({ destination: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ destination: string }> }) {
  const { destination } = await params;
  const seo = destinationSeo[destination];
  const d = await catalog.getDestination(destination);
  if (!seo || !d) return {};
  return buildMetadata({ title: seo.title, description: seo.description, path: seo.path, image: d.image });
}

export default async function DestinationPage({ params }: { params: Promise<{ destination: string }> }) {
  const { destination } = await params;
  const [d, destinations, categories, articles] = await Promise.all([catalog.getDestination(destination), catalog.listDestinations(), catalog.listCategories(), catalog.listArticles()]);
  const seo = destinationSeo[destination];
  if (!d || !seo) notFound();
  const products = await catalog.listProducts({ destination: d.id });
  const plan = (landingPlan[d.slug] ?? [])
    .map((seg) => ({ seg, cat: categories.find((c) => c.id === segmentToCategory[seg]) }))
    .map((x) => ({ ...x, count: products.filter((p) => x.cat && p.categoryIds.includes(x.cat.id)).length }))
    .filter((x) => x.cat && x.count > 0);
  const nearby = destinations.filter((n) => d.nearby.includes(n.id));
  const guides = articles.filter((a) => a.destinationIds.includes(d.id)).slice(0, 3);

  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "TouristDestination", name: d.name, description: d.description, url: absoluteUrl(seo.path), containedInPlace: { "@type": "Country", name: "Thailand" } },
        itemListLd(products.map((p) => ({ name: p.name, path: `/experiences/${p.slug}` }))),
      ]} />
      <PageHero crumbs={[{ name: "Destinations", path: "/destinations" }, { name: d.name, path: seo.path }]} title={seo.h1} intro={d.description} image={d.image} eyebrow={d.tagline} />

      {plan.length > 0 && (
        <section className="container-x section" aria-labelledby="cats">
          <SectionHeading title={`Explore ${d.name} by category`} as="h2" />
          <h3 id="cats" className="sr-only">Categories in {d.name}</h3>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {plan.map(({ seg, cat, count }) => (
              <li key={seg}><Link href={`/${d.slug}/${seg}`} className="card flex h-full items-center gap-3 p-4 hover:border-gold">
                <CategoryIcon name={cat!.icon} className="h-8 w-8 shrink-0 text-gold" strokeWidth={1.4} aria-hidden />
                <span><span className="block font-semibold">{cat!.name}</span><span className="text-xs text-muted">Explore {d.name} {cat!.name.toLowerCase()} · {count}</span></span>
              </Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="bg-white section">
        <div className="container-x">
          <SectionHeading title={`Top experiences in ${d.name}`} />
          <ProductGrid products={products} destinations={destinations} categories={categories} />
        </div>
      </section>

      <section className="container-x section">
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div>
            <h2 className="!text-3xl text-primary-dark">Planning your visit to {d.name}</h2>
            <p className="mt-3 text-muted">{d.seasonNote}</p>
            <p className="mt-3 text-muted">Book the time-sensitive activities first, then leave room for slower days. Message our local team if you would like help combining experiences into a simple itinerary.</p>
            <Link href="/contact" className="link mt-3 inline-block">Ask our team about {d.name}</Link>
          </div>
          {nearby.length > 0 && (
            <aside className="card p-5"><h2 className="!font-sans !text-base font-semibold">Nearby destinations</h2>
              <ul className="mt-2 space-y-1">{nearby.map((n) => <li key={n.id}><Link className="link" href={`/${n.slug}`}>Things to do in {n.name}</Link></li>)}</ul></aside>
          )}
        </div>
      </section>

      {guides.length > 0 && (
        <section className="bg-white section"><div className="container-x">
          <SectionHeading title={`${d.name} travel guides`} />
          <ul className="grid gap-5 md:grid-cols-3">{guides.map((a) => <li key={a.id}><ArticleCard article={a} destinations={destinations} categories={categories} /></li>)}</ul>
        </div></section>
      )}
    </>
  );
}
