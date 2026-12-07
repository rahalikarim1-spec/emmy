import { site } from "@/lib/site";
import Link from "next/link";
import { notFound } from "next/navigation";
import { assertAdmin } from "@/lib/admin/guard";
import { demoStore } from "@/lib/admin/demo-store";
import { toPublicProduct } from "@/lib/repositories/mock";
import { destinations } from "@/data/destinations";
import { categories } from "@/data/categories";
import { ProductCard } from "@/components/ProductCard";
import { formatDuration } from "@/lib/format";

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  assertAdmin();
  const { id } = await params;
  const raw = await demoStore.get(id);
  if (!raw) notFound();
  const p = toPublicProduct(raw); // preview renders the PUBLIC shape: no supplier cost
  const dest = destinations.find((d) => d.id === p.destinationId);
  return (<><div className="flex items-center justify-between"><h1 className="!text-3xl text-primary-dark">Preview: {p.name}</h1><Link href={`/admin/products/${p.id}`} className="link text-sm">Back to edit</Link></div>
    <p className="mt-2 rounded-lg bg-gold-light/40 p-3 text-xs">Preview of the public data shape. Status: <strong>{p.status}</strong>. The live website only shows the seed catalogue.</p>
    <div className="mt-4 grid gap-6 lg:grid-cols-[22rem_1fr]">
      <ProductCard product={p} destination={dest} category={categories.find((c) => c.id === p.categoryIds[0])} />
      <div className="space-y-3 text-sm"><p><strong>URL:</strong> /experiences/{p.slug}</p><p><strong>Duration:</strong> {formatDuration(p.durationMinutes)} · <strong>Booking mode:</strong> {p.bookingMode}{p.affiliateUrl ? ` → ${p.affiliateUrl}` : ""}</p>
        <p className="text-muted">{p.description}</p>
        <div className="card p-3"><p className="text-xs text-muted">Search snippet</p><p className="text-lg text-[#1a0dab]">{p.seo.title}</p><p className="text-xs text-success">{site.url.replace(/^https?:\/\//, "")}/experiences/{p.slug}</p><p className="text-sm text-muted">{p.seo.description}</p></div></div></div></>);
}
