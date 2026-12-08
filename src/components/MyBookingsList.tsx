"use client";
import Link from "next/link";
import { useDemoBookings } from "@/lib/demo-bookings";
import { formatDate } from "@/lib/format";
import { DecorImage } from "./Decor";
import { Button } from "./ui/Button";

export function MyBookingsList() {
  const list = useDemoBookings();
  if (!list.length) return (
    <div className="card mx-auto max-w-lg p-10 text-center"><DecorImage name="compass" w={86} h={102} className="pop-in mx-auto mb-3 h-24 w-auto" /><h2 className="!text-2xl">No bookings yet</h2><p className="mt-2 text-muted">Demo checkouts and inquiries you submit on this device appear here.</p><Button href="/experiences" variant="primary" arrow className="mt-5">Explore experiences</Button></div>
  );
  return (
    <ul className="space-y-3">{list.map((b) => (
      <li key={b.reference} className="card flex flex-wrap items-center justify-between gap-3 p-4">
        <div><p className="font-semibold"><Link className="hover:text-primary" href={`/experiences/${b.productSlug}`}>{b.productName}</Link></p>
          <p className="text-sm text-muted">{b.date ? formatDate(b.date) : "Date TBC"} · {b.adults} adult(s){b.children ? `, ${b.children} child(ren)` : ""} · THB {b.totalTHB.toLocaleString("en-US")}</p>
          <p className="text-xs text-muted">Ref {b.reference}</p></div>
        <span className="rounded-md bg-hairline px-2.5 py-1 text-xs font-medium">{b.kind === "inquiry" ? "Inquiry (demo)" : "Demo checkout, unpaid"}</span>
      </li>))}</ul>
  );
}
