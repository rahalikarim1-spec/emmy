import { isIllustrative } from "@/lib/media";
import Link from "next/link";
import { notFound } from "next/navigation";
import { catalog } from "@/lib/repositories";
import { landingPlan, segmentToCategory } from "@/data/categories";
import { formatDate } from "@/lib/format";
import { absoluteUrl, site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/SectionHeading";

export const dynamicParams = false;
export async function generateStaticParams() { return (await catalog.listArticles()).map((a) => ({ slug: a.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await catalog.getArticle(slug);
  if (!a) return {};
  return buildMetadata({ title: a.seo.title, description: a.seo.description, path: `/travel-guide/${a.slug}`, image: a.image, type: "article" });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = await catalog.getArticle(slug);
  if (!a) notFound();
  const [destinations, categories] = await Promise.all([catalog.listDestinations(), catalog.listCategories()]);
  const linked = await catalog.getProductsByIds(a.productIds);
  const dests = destinations.filter((d) => a.destinationIds.includes(d.id));
  const cats = categories.filter((c) => a.categoryIds.includes(c.id));
  // Destination + category landing pages that exist for this article's topics.
  const landings = dests.flatMap((d) => (landingPlan[d.slug] ?? []).map((s) => ({ d, s, c: categories.find((c) => c.id === segmentToCategory[s]) })).filter((x) => x.c && a.categoryIds.includes(x.c.id)));

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.excerpt, ...(a.image && !isIllustrative(a.image) ? { image: absoluteUrl(a.image) } : {}), datePublished: a.publishedAt, author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: site.name }, mainEntityOfPage: absoluteUrl(`/travel-guide/${a.slug}`) }} />
      <PageHero crumbs={[{ name: "Travel Guide", path: "/travel-guide" }, { name: a.title, path: `/travel-guide/${a.slug}` }]} title={a.title} intro={`${a.excerpt}`} image={a.image} eyebrow={`${formatDate(a.publishedAt)} · ${a.readMinutes} min read`} />
      <div className="container-x section grid gap-10 lg:grid-cols-[2fr_1fr]">
        <article className="prose-article max-w-2xl">
          {a.sections.map((s) => (
            <section key={s.heading} className="mb-6"><h2 className="!text-2xl text-primary-dark">{s.heading}</h2><div className="mt-2 text-muted">{s.body.map((para) => <p key={para}>{para}</p>)}</div></section>
          ))}
          <p className="text-sm text-muted">Editorial draft. Verify details and operator information before publishing.</p>
        </article>
        <aside className="space-y-6">
          <div className="card p-5"><h2 className="!font-sans !text-base font-semibold">Plan this trip</h2>
            <ul className="mt-2 space-y-1.5">
              {dests.map((d) => <li key={d.id}><Link href={`/${d.slug}`} className="link">Things to do in {d.name}</Link></li>)}
              {landings.map(({ d, s, c }) => <li key={d.id + s}><Link href={`/${d.slug}/${s}`} className="link">Explore {d.name} {c!.name.toLowerCase()}</Link></li>)}
              {cats.map((c) => <li key={c.id}><Link href={`/categories/${c.slug}`} className="link">All {c.name.toLowerCase()} in Thailand</Link></li>)}
            </ul></div>
        </aside>
      </div>
      {linked.length > 0 && <section className="bg-white section"><div className="container-x"><SectionHeading title="Experiences mentioned in this guide" /><ProductGrid products={linked} destinations={destinations} categories={categories} /></div></section>}
    </>
  );
}
