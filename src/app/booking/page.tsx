import Link from "next/link";
import { catalog } from "@/lib/repositories";
import { formatDate } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/InquiryForm";
import { Button } from "@/components/ui/Button";

export const metadata = buildMetadata({ title: "Booking (Demo)", description: "Demo booking flow. No payments are processed.", path: "/booking", noindex: true });
type SP = Promise<Record<string, string | undefined>>;

export default async function BookingPage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const p = sp.product ? await catalog.getProductBySlug(sp.product) : undefined;
  if (!p) return (<><PageHero crumbs={[{ name: "Booking", path: "/booking" }]} title="Booking" /><div className="container-x section text-center"><p>Choose an experience first.</p><Button href="/experiences" variant="primary" arrow className="mt-4">Browse experiences</Button></div></>);
  const adults = Math.max(1, Math.min(20, Number(sp.adults) || 1));
  const children = p.childPriceTHB !== undefined ? Math.max(0, Math.min(20, Number(sp.children) || 0)) : 0;
  const total = adults * p.priceTHB + children * (p.childPriceTHB ?? 0);
  const isInquiry = sp.mode === "inquiry" || p.bookingMode === "on-request";
  const date = /^\d{4}-\d{2}-\d{2}$/.test(sp.date ?? "") ? sp.date! : "";
  return (
    <>
      <PageHero crumbs={[{ name: p.name, path: `/experiences/${p.slug}` }, { name: isInquiry ? "Inquiry" : "Demo checkout", path: "/booking" }]} title={isInquiry ? "Send a booking inquiry" : "Demo checkout"} intro="This is a prototype flow. No payment is taken and nothing is booked with a supplier." />
      <div className="container-x section grid gap-8 lg:grid-cols-[1fr_22rem]">
        <InquiryForm mode={isInquiry ? "inquiry" : "demo-checkout"} productName={p.name} productSlug={p.slug} date={date} adults={adults} children={children} totalTHB={total} />
        <aside className="card h-fit p-5"><h2 className="!font-sans !text-base font-semibold">Summary</h2>
          <p className="mt-2 font-display text-xl font-bold text-primary-dark">{p.name}</p>
          <dl className="mt-3 space-y-1 text-sm"><div className="flex justify-between"><dt className="text-muted">Date</dt><dd>{date ? formatDate(date) : "Not selected"}</dd></div>
            <div className="flex justify-between"><dt className="text-muted">Travellers</dt><dd>{adults} adult{adults > 1 ? "s" : ""}{children ? `, ${children} child${children > 1 ? "ren" : ""}` : ""}</dd></div>
            <div className="flex justify-between border-t border-hairline pt-2 text-base font-bold"><dt>Estimated total</dt><dd>THB {total.toLocaleString("en-US")}</dd></div></dl>
          <p className="mt-3 text-xs text-muted">Demo pricing. Final price is validated server-side before any real checkout.</p>
          <Link href={`/experiences/${p.slug}`} className="link mt-3 inline-block text-sm">Back to {p.name}</Link></aside>
      </div>
    </>
  );
}
