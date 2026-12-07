import Link from "next/link";
import { Mail } from "lucide-react";
import { catalog } from "@/lib/repositories";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export async function Footer() {
  const [destinations, categories] = await Promise.all([catalog.listDestinations(), catalog.listCategories()]);
  const col = "space-y-1";
  const a = "inline-flex min-h-11 min-w-11 items-center lg:min-h-8 text-white/75 hover:text-gold-light";
  const h = "mb-3 !font-sans !text-sm font-semibold uppercase !tracking-wider !leading-normal text-gold";
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10 bg-primary-dark pb-24 pt-14 text-white md:pb-10">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))]">
          <div className="space-y-4">
            <Logo variant="footer" className="h-14 w-[232px]" />
            <p className="max-w-xs text-sm text-white/75"><span className="font-medium text-gold-light">{site.tagline}</span> {site.slogan} Local knowledge, carefully selected experiences and transparent booking across Thailand.</p>
            <p className="flex items-center gap-2 text-sm text-white/75"><Mail className="h-4 w-4 text-gold" aria-hidden />{site.contact.email || site.contact.bookingEmail ? (site.contact.email || site.contact.bookingEmail) : "Business email: placeholder (not configured)"}</p>
            <p className="text-xs text-white/50">Social: Facebook · Instagram · TikTok · YouTube (placeholders, not yet linked)</p>
          </div>
          <nav aria-label="Destinations"><h2 className={h}>Destinations</h2><ul className={col}>{destinations.map((d) => <li key={d.id}><Link className={a} href={`/${d.slug}`}>{d.name}</Link></li>)}</ul></nav>
          <nav aria-label="Categories"><h2 className={h}>Categories</h2><ul className={col}>{categories.map((c) => <li key={c.id}><Link className={a} href={`/categories/${c.slug}`}>{c.name}</Link></li>)}</ul></nav>
          <nav aria-label="Company"><h2 className={h}>Company</h2><ul className={col}>
            {[["Travel guide", "/travel-guide"], ["About us", "/about"], ["Contact", "/contact"], ["FAQs", "/faq"], ["Booking help", "/faq#booking-help"]].map(([l, p]) => <li key={p}><Link className={a} href={p}>{l}</Link></li>)}
          </ul></nav>
          <nav aria-label="Legal"><h2 className={h}>Legal</h2><ul className={col}>
            {[["Terms and Conditions", "/terms-and-conditions"], ["Privacy Policy", "/privacy-policy"], ["Cancellation and Refund Policy", "/refund-policy"], ["Affiliate Disclosure", "/affiliate-disclosure"]].map(([l, p]) => <li key={p}><Link className={a} href={p}>{l}</Link></li>)}
          </ul></nav>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p>Prototype: prices, availability and operators shown are demo data, and images are illustrative AI-generated visuals. No payments are processed.</p>
        </div>
      </div>
    </footer>
  );
}
