"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CalendarDays, ExternalLink, Info, Minus, Plus } from "lucide-react";
import type { PublicProduct } from "@/lib/types";
import { site, whatsappLink } from "@/lib/site";
import { useCurrency } from "./CurrencyProvider";

function Stepper({ label, sub, value, min, max, onChange }: { label: string; sub?: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div><p className="text-sm font-semibold">{label}</p>{sub && <p className="text-xs text-muted">{sub}</p>}</div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Decrease ${label}`} className="grid h-11 w-11 place-items-center rounded-full border border-hairline hover:bg-canvas disabled:opacity-40"><Minus className="h-4 w-4" /></button>
        <output aria-live="polite" className="w-6 text-center font-semibold">{value}</output>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`Increase ${label}`} className="grid h-11 w-11 place-items-center rounded-full border border-hairline hover:bg-canvas disabled:opacity-40"><Plus className="h-4 w-4" /></button>
      </div>
    </div>
  );
}

export function BookingPanel({ product }: { product: PublicProduct }) {
  const { currency } = useCurrency();
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const hasChild = product.childPriceTHB !== undefined;
  const total = adults * product.priceTHB + children * (product.childPriceTHB ?? 0);
  const min = useMemo(() => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toISOString().slice(0, 10); }, []);
  const q = new URLSearchParams({ product: product.slug, date, adults: String(adults), children: String(children) });
  const est = currency !== "THB" ? Math.round(total * site.currencies[currency].rate) : null;

  const wa = whatsappLink(`Hello, I am interested in the ${product.name}. Could you please provide availability and booking information?`);
  const ready = !!date;

  let cta: React.ReactNode;
  if (product.bookingMode === "direct") {
    cta = <Link href={`/booking?${q}&mode=direct`} aria-disabled={!ready} onClick={(e) => { if (!ready) e.preventDefault(); }} className="btn btn-gold w-full">Continue to demo checkout</Link>;
  } else if (product.bookingMode === "on-request") {
    cta = <Link href={`/booking?${q}&mode=inquiry`} aria-disabled={!ready} onClick={(e) => { if (!ready) e.preventDefault(); }} className="btn btn-gold w-full">Send booking inquiry</Link>;
  } else if (product.affiliateUrl) {
    cta = <a href={product.affiliateUrl} target="_blank" rel="sponsored noopener noreferrer" className="btn btn-gold w-full">Continue to partner site <ExternalLink className="h-4 w-4" aria-hidden /></a>;
  } else {
    cta = <button type="button" disabled className="btn btn-gold w-full">Partner link not configured (demo)</button>;
  }
  const modeNote = {
    direct: "Demo checkout: no payment is taken and no booking is created with a supplier.",
    "on-request": "On request: our team checks availability with the operator and replies by email.",
    affiliate: "You will complete your booking on a partner website. We may earn a commission at no extra cost to you.",
  }[product.bookingMode];

  return (
    <section id="booking" aria-labelledby="booking-h" className="card scroll-mt-24 p-5 lg:sticky lg:top-24">
      <h2 id="booking-h" className="!font-sans !text-lg font-semibold">Check availability</h2>
      <div className="mt-1"><p className="text-xs text-muted">From</p><p className="text-3xl font-bold text-primary-dark">THB {product.priceTHB.toLocaleString("en-US")}<span className="ml-1 text-sm font-normal text-muted">/ adult</span></p></div>
      <div className="mt-4 space-y-4">
        <label className="block"><span className="mb-1 flex items-center gap-1.5 text-sm font-semibold"><CalendarDays className="h-4 w-4 text-gold" aria-hidden />Travel date</span>
          <input type="date" min={min} value={date} onChange={(e) => setDate(e.target.value)} className="input" /></label>
        <Stepper label="Adults" value={adults} min={1} max={20} onChange={setAdults} />
        {hasChild && <Stepper label="Children" sub={`THB ${product.childPriceTHB!.toLocaleString("en-US")} each (demo)`} value={children} min={0} max={20} onChange={setChildren} />}
      </div>
      {date && <p className="mt-4 flex gap-2 rounded-xl bg-canvas p-3 text-xs text-muted"><Info className="h-4 w-4 shrink-0 text-primary" aria-hidden />Demo availability: no live supplier inventory is connected. Our team confirms dates before any booking.</p>}
      <dl className="mt-4 space-y-1 border-t border-hairline pt-4 text-sm">
        <div className="flex justify-between"><dt className="text-muted">{adults} × adult</dt><dd>THB {(adults * product.priceTHB).toLocaleString("en-US")}</dd></div>
        {hasChild && children > 0 && <div className="flex justify-between"><dt className="text-muted">{children} × child</dt><dd>THB {(children * product.childPriceTHB!).toLocaleString("en-US")}</dd></div>}
        <div className="flex justify-between pt-1 text-base font-bold"><dt>Estimated total</dt><dd>THB {total.toLocaleString("en-US")}</dd></div>
        {est !== null && <div className="text-right text-xs text-muted">≈ {currency} {est.toLocaleString("en-US")} (indicative)</div>}
      </dl>
      <div className="mt-4 space-y-2">{cta}{!ready && product.bookingMode !== "affiliate" && <p className="text-center text-xs text-muted">Select a travel date to continue.</p>}</div>
      <p className="mt-3 text-xs text-muted">{modeNote} {product.bookingMode === "affiliate" && <Link href="/affiliate-disclosure" className="link">Affiliate disclosure</Link>}</p>
      <div className="mt-4 border-t border-hairline pt-4 text-sm">
        <p className="font-semibold">Questions first?</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline !min-h-11 !px-4 !text-sm">WhatsApp us</a> : null}
          <Link href={`/contact?product=${encodeURIComponent(product.name)}`} className="btn btn-outline !min-h-11 !px-4 !text-sm">Contact form</Link>
        </div>
      </div>
    </section>
  );
}
