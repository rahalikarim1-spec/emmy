import type { Metadata } from "next";
import Link from "next/link";
import { RotateCcw, SearchX } from "lucide-react";
import { catalog } from "@/lib/repositories";
import { experienceTypes } from "@/data/categories";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { SearchPanel } from "@/components/SearchPanel";
import { ProductGrid } from "@/components/ProductGrid";

type SP = Promise<Record<string, string | string[] | undefined>>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const filtered = Object.keys(sp).length > 0;
  return buildMetadata({
    title: "All Thailand Experiences: Tours, Tickets & Activities",
    description: "Browse and filter Thailand tours, attraction tickets, dinner cruises and island trips by destination, category and experience type.",
    path: "/experiences",
    noindex: filtered, // internal search / filtered URLs are never indexed
  });
}

export default async function ExperiencesPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const f = { destination: first(sp.destination), category: first(sp.category), type: first(sp.type), q: first(sp.q), sort: (first(sp.sort) || "relevance") as "relevance" | "price-asc" | "price-desc" };
  const [destinations, categories, products] = await Promise.all([catalog.listDestinations(), catalog.listCategories(), catalog.listProducts(f)]);
  const hasFilters = !!(f.destination || f.category || f.type || f.q);
  const qs = (over: Record<string, string>) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries({ ...f, ...over })) if (v && !(k === "sort" && v === "relevance")) p.set(k, v);
    return p.size ? `?${p}` : "";
  };
  const chips = [
    f.destination && destinations.find((d) => d.id === f.destination)?.name,
    f.category && categories.find((c) => c.id === f.category)?.name,
    f.type && experienceTypes.find((t) => t.id === f.type)?.name,
    f.q && `“${f.q}”`,
  ].filter(Boolean) as string[];

  return (
    <>
      <PageHero crumbs={[{ name: "Experiences", path: "/experiences" }]} title="Thailand Experiences" intro="Filter by destination, category and experience type. Prices are demo data in this prototype." image="/images/scenes/hero-wat-arun.svg" />
      <section className="container-x relative z-10 -mt-8" id="search">
        <SearchPanel destinations={destinations.map((d) => ({ id: d.id, name: d.name }))} categories={categories.map((c) => ({ id: c.id, name: c.name }))} types={experienceTypes} initial={f} />
      </section>
      <section className="container-x section" aria-live="polite">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm text-muted">{products.length} experience{products.length === 1 ? "" : "s"}</p>
            {chips.map((c) => <span key={c} className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-white">{c}</span>)}
            {hasFilters && <Link href="/experiences" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary hover:underline"><RotateCcw className="h-4 w-4" aria-hidden />Reset filters</Link>}
          </div>
          <nav aria-label="Sort" className="flex items-center gap-1 text-sm">
            <span className="text-muted">Sort:</span>
            {([["relevance", "Relevance"], ["price-asc", "Price: low to high"], ["price-desc", "Price: high to low"]] as const).map(([k, l]) => (
              <Link key={k} href={`/experiences${qs({ sort: k })}`} rel="nofollow" aria-current={f.sort === k ? "true" : undefined} className={`inline-flex min-h-11 items-center rounded-full px-3 py-1.5 ${f.sort === k ? "bg-primary text-white" : "bg-white text-ink hover:bg-hairline"}`}>{l}</Link>
            ))}
          </nav>
        </div>
        {products.length ? (
          <ProductGrid products={products} destinations={destinations} categories={categories} />
        ) : (
          <div className="card mx-auto max-w-lg p-10 text-center">
            <SearchX className="mx-auto h-10 w-10 text-gold" aria-hidden />
            <h2 className="mt-3 !text-2xl">No experiences match those filters</h2>
            <p className="mt-2 text-muted">Try removing a filter, or ask our local team to help find something suitable.</p>
            <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/experiences" className="btn btn-gold">Reset filters</Link><Link href="/contact" className="btn btn-outline">Ask our team</Link></div>
          </div>
        )}
      </section>
    </>
  );
}
