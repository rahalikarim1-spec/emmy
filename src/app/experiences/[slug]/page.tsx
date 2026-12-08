import { isIllustrative } from "@/lib/media";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, MapPin, X } from "lucide-react";
import { catalog } from "@/lib/repositories";
import { formatDuration } from "@/lib/format";
import { absoluteUrl, site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { landingPlan, segmentToCategory } from "@/data/categories";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { ProductGallery } from "@/components/ProductGallery";
import { BookingPanel } from "@/components/BookingPanel";
import { StickyBookingBar } from "@/components/StickyBookingBar";
import { ProductContext } from "@/components/ContactProvider";
import { FavoriteButton } from "@/components/FavoriteButton";
import { ProductGrid } from "@/components/ProductGrid";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionHeading } from "@/components/SectionHeading";

export const dynamicParams = false;
export async function generateStaticParams() { return (await catalog.listProducts()).map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await catalog.getProductBySlug(slug);
  if (!p) return {};
  // One canonical URL per product. Demo products are never indexed.
  return buildMetadata({ title: p.seo.title, description: p.seo.description, path: `/experiences/${p.slug}`, image: p.images[0], noindex: p.isDemo });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await catalog.getProductBySlug(slug);
  if (!p) notFound();
  const [dest, categories, destinations, all, articles] = await Promise.all([catalog.getDestination(p.destinationId), catalog.listCategories(), catalog.listDestinations(), catalog.listProducts(), catalog.listArticles()]);
  if (!dest) notFound();
  const primaryCat = categories.find((c) => c.id === p.categoryIds[0]);
  const seg = Object.entries(segmentToCategory).find(([s, id]) => id === primaryCat?.id && landingPlan[dest.slug]?.includes(s))?.[0];
  const crumbs = [
    { name: dest.name, path: `/${dest.slug}` },
    ...(primaryCat && seg ? [{ name: primaryCat.name, path: `/${dest.slug}/${seg}` }] : []),
    { name: p.name, path: `/experiences/${p.slug}` },
  ];
  const similar = all.filter((x) => x.id !== p.id && x.destinationId === p.destinationId && x.categoryIds.some((c) => p.categoryIds.includes(c))).slice(0, 4);
  const complementary = all.filter((x) => x.id !== p.id && x.destinationId === p.destinationId && !similar.includes(x));
  const nearbyIds = dest.nearby;
  const nearbyProducts = all.filter((x) => x.id !== p.id && nearbyIds.includes(x.destinationId) && x.categoryIds.some((c) => p.categoryIds.includes(c)));
  const related = [...new Map([...similar, ...complementary, ...nearbyProducts, ...all.filter((x) => x.featured && x.id !== p.id)].map((x) => [x.id, x])).values()].slice(0, 4);
  const guides = articles.filter((a) => a.productIds.includes(p.id) || a.destinationIds.includes(p.destinationId)).slice(0, 3);

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.shortDescription,
    ...(p.images.filter((i) => !isIllustrative(i)).length ? { image: p.images.filter((i) => !isIllustrative(i)).map(absoluteUrl) } : {}), sku: p.sku, brand: { "@type": "Brand", name: site.name }, url: absoluteUrl(`/experiences/${p.slug}`),
  };
  // Offers only when pricing is real. Demo pricing is never published as structured data.
  if (!p.isDemo) ld.offers = { "@type": "Offer", priceCurrency: "THB", price: p.priceTHB, url: absoluteUrl(`/experiences/${p.slug}`) };

  const list = (items: string[], Icon: typeof Check, cls: string) => <ul className="mt-3 space-y-2">{items.map((i) => <li key={i} className="flex gap-2"><Icon className={`mt-1 h-4 w-4 shrink-0 ${cls}`} aria-hidden />{i}</li>)}</ul>;

  return (
    <>
      <JsonLd data={ld} />
      <ProductContext productName={p.name} />
      <div className="container-x pt-5"><Breadcrumbs items={crumbs} /></div>
      <div className="container-x grid gap-x-10 gap-y-8 pb-10 pt-4 lg:grid-cols-[1.7fr_1fr]">
        <div className="min-w-0 space-y-8 lg:col-start-1 lg:row-start-1">
          <ProductGallery images={p.images} name={p.name} />
          <header>
            <div className="flex items-start justify-between gap-3">
              <h1 className="!text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] text-primary-dark">{p.name}</h1>
              <FavoriteButton productId={p.id} name={p.name} />
            </div>
            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
              <Link href={`/${dest.slug}`} className="inline-flex min-h-11 items-center gap-1.5 hover:text-primary"><MapPin className="h-4 w-4 text-gold" aria-hidden />{dest.name}</Link>
              <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-gold" aria-hidden />{formatDuration(p.durationMinutes)}</span>
              {primaryCat && <Link href={`/categories/${primaryCat.slug}`} className="inline-flex min-h-11 items-center hover:text-primary">{primaryCat.name}</Link>}
              {p.isDemo && <span className="self-center rounded-md bg-hairline px-2 py-0.5 text-xs text-ink">Demo data</span>}
            </p>
          </header>
        </div>
        <aside aria-label="Booking" className="lg:col-start-2 lg:row-span-2 lg:row-start-1"><BookingPanel product={p} /></aside>
        <div className="min-w-0 space-y-8 lg:col-start-1 lg:row-start-2">
          <section aria-labelledby="hl"><h2 id="hl" className="!text-2xl text-primary-dark">Highlights</h2>{list(p.highlights, Check, "text-gold")}</section>
          <section aria-labelledby="desc"><h2 id="desc" className="!text-2xl text-primary-dark">About this experience</h2><p className="mt-3 text-muted">{p.description}</p></section>
          <div className="grid gap-6 sm:grid-cols-2">
            <section aria-labelledby="inc"><h2 id="inc" className="!text-xl text-primary-dark">What&apos;s included</h2>{list(p.inclusions, Check, "text-success")}</section>
            <section aria-labelledby="exc"><h2 id="exc" className="!text-xl text-primary-dark">What&apos;s not included</h2>{list(p.exclusions, X, "text-muted")}</section>
          </div>
          {p.meetingPoint && <section aria-labelledby="meet"><h2 id="meet" className="!text-xl text-primary-dark">Meeting point</h2><p className="mt-2 text-muted">{p.meetingPoint}</p></section>}
          {p.importantInfo && <section aria-labelledby="imp"><h2 id="imp" className="!text-xl text-primary-dark">Important information</h2>{list(p.importantInfo, Check, "text-primary")}</section>}
          {p.cancellationPolicy && <section aria-labelledby="can"><h2 id="can" className="!text-xl text-primary-dark">Cancellation policy</h2><p className="mt-2 text-muted">{p.cancellationPolicy} See our <Link className="link" href="/refund-policy">cancellation and refund policy</Link>.</p></section>}
        </div>
      </div>

      {related.length > 0 && <section className="bg-white section"><div className="container-x"><SectionHeading title="Related experiences" /><ProductGrid products={related} destinations={destinations} categories={categories} /></div></section>}
      {guides.length > 0 && <section className="container-x section"><SectionHeading title="Related travel guides" /><ul className="grid gap-5 md:grid-cols-3">{guides.map((a) => <li key={a.id}><ArticleCard article={a} destinations={destinations} categories={categories} /></li>)}</ul></section>}
      <StickyBookingBar priceTHB={p.priceTHB} />
    </>
  );
}
