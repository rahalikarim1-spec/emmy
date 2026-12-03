"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck, ChevronDown, Menu, Search, X } from "lucide-react";
import { Logo } from "./Logo";
import { CurrencySelect } from "./CurrencyProvider";

interface Props {
  destinations: { name: string; slug: string }[];
  categories: { name: string; slug: string }[];
  primary: { href: string; label: string }[];
}

export function HeaderClient({ destinations, categories, primary }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const linkCls = "rounded-lg px-2.5 py-2 text-sm font-medium text-white/90 hover:text-gold-light";
  return (
    <header className={`sticky top-0 z-40 bg-primary-dark text-white transition-all ${scrolled ? "shadow-lg" : ""}`}>
      <div className={`container-x flex items-center justify-between gap-3 transition-all ${scrolled ? "py-1.5" : "py-2.5 lg:py-3.5"}`}>
        <Logo tone="light" compact={scrolled} />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
          <div className="group relative">
            <Link href="/destinations" className={`${linkCls} inline-flex items-center gap-1`}>Destinations <ChevronDown className="h-4 w-4" aria-hidden /></Link>
            <div className="invisible absolute left-0 top-full z-50 w-56 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-xl bg-white p-2 text-ink shadow-xl">
                {destinations.map((d) => <li key={d.slug}><Link href={`/${d.slug}`} className="block rounded-lg px-3 py-2 text-sm hover:bg-canvas hover:text-primary">{d.name}</Link></li>)}
                <li><Link href="/destinations" className="mt-1 block border-t border-hairline px-3 py-2 text-sm font-semibold text-primary">All destinations</Link></li>
              </ul>
            </div>
          </div>
          {primary.map((i) => <Link key={i.href} href={i.href} className={linkCls}>{i.label}</Link>)}
          <Link href="/travel-guide" className={linkCls}>Travel Guide</Link>
          <Link href="/contact" className={linkCls}>Contact</Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="hidden text-white xl:block"><CurrencySelect /></div>
          <Link href="/experiences#search" aria-label="Search experiences" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10"><Search className="h-5 w-5" /></Link>
          <Link href="/my-bookings" className="hidden rounded-lg px-2.5 py-2 text-sm font-medium text-white/90 hover:text-gold-light xl:block">My Bookings</Link>
          <Link href="/experiences" className="btn btn-gold !min-h-11 !px-4 !py-2 !text-sm max-sm:hidden"><CalendarCheck className="h-4 w-4" aria-hidden />Book Now</Link>
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 xl:hidden"><Menu className="h-6 w-6" /></button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Menu" id="mobile-menu">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col overflow-y-auto bg-white text-ink shadow-2xl" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
            <div className="flex items-center justify-between border-b border-hairline bg-primary-dark px-4 py-3">
              <Logo tone="light" compact />
              <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/10"><X className="h-6 w-6" /></button>
            </div>
            <nav aria-label="Mobile" className="flex-1 p-3 text-base">
              {[
                { key: "dest", label: "Destinations", all: "/destinations", items: destinations.map((d) => ({ href: `/${d.slug}`, label: d.name })) },
                { key: "cat", label: "Categories", all: "/categories", items: categories.map((c) => ({ href: `/categories/${c.slug}`, label: c.name })) },
              ].map((s) => (
                <div key={s.key} className="border-b border-hairline">
                  <button type="button" onClick={() => setOpenSection(openSection === s.key ? null : s.key)} aria-expanded={openSection === s.key} className="flex min-h-12 w-full items-center justify-between px-2 font-semibold">
                    {s.label}<ChevronDown className={`h-5 w-5 transition ${openSection === s.key ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  {openSection === s.key && (
                    <ul className="pb-2 pl-3">
                      {s.items.map((i) => <li key={i.href}><Link href={i.href} className="block min-h-11 rounded-lg px-3 py-2.5 text-muted hover:bg-canvas hover:text-primary">{i.label}</Link></li>)}
                      <li><Link href={s.all} className="block min-h-11 px-3 py-2.5 font-semibold text-primary">View all</Link></li>
                    </ul>
                  )}
                </div>
              ))}
              {[["Travel Guide", "/travel-guide"], ["Contact", "/contact"], ["My Bookings", "/my-bookings"], ["Favorites", "/favorites"], ["FAQs", "/faq"]].map(([l, h]) => (
                <Link key={h} href={h} className="flex min-h-12 items-center border-b border-hairline px-2 font-semibold">{l}</Link>
              ))}
            </nav>
            <div className="space-y-3 p-4">
              <CurrencySelect className="text-ink" />
              <Link href="/experiences" className="btn btn-gold w-full">Book Now</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
