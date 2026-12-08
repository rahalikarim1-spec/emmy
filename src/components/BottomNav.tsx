"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/lib/favorites";
import { useDemoBookings } from "@/lib/demo-bookings";

/**
 * Mobile travel-app bottom navigation (V4). Duotone icons (stroke + 18% tinted fill) with a per-destination accent colour,
 * a tinted active pill, a sliding top indicator (transform only) and count badges that reflect REAL local data
 * (saved favorites, demo bookings). Colour is never the only active cue: the active item also gets a bold label, aria-current
 * and the indicator bar. All colours are >= 4.5:1 on white for the 11px label (verified in docs/ACCESSIBILITY_AUDIT.md).
 */
type Tone = { text: string; pill: string; bar: string };
const tones: Record<string, Tone> = {
  home: { text: "text-primary", pill: "bg-primary/10", bar: "bg-primary" },
  explore: { text: "text-teal-700", pill: "bg-teal-600/10", bar: "bg-teal-600" },
  favorites: { text: "text-rose-700", pill: "bg-rose-500/10", bar: "bg-rose-500" },
  bookings: { text: "text-amber-800", pill: "bg-gold/25", bar: "bg-gold" },
  help: { text: "text-sky-700", pill: "bg-sky-600/10", bar: "bg-sky-600" },
};

const P = { fill: "currentColor", fillOpacity: 0.18 } as const;
const icons: Record<string, React.ReactNode> = {
  home: (<><path d="M3.5 10.8 12 3.8l8.5 7v8.4a1.3 1.3 0 0 1-1.3 1.3H4.8a1.3 1.3 0 0 1-1.3-1.3z" {...P} /><path d="M9.5 20.5v-6h5v6" /></>),
  explore: (<><circle cx="12" cy="12" r="9" {...P} /><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5z" /></>),
  favorites: (<path d="M12 20.3s-7.8-4.6-7.8-10.4A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.8 2.3c0 5.8-7.8 10.4-7.8 10.4z" {...P} />),
  bookings: (<><rect x="3.5" y="5" width="17" height="15.5" rx="2.4" {...P} /><path d="M8 3v4M16 3v4M3.5 10h17M9 15l2 2 4-4" /></>),
  help: (<><circle cx="12" cy="12" r="9" {...P} /><circle cx="12" cy="12" r="3.6" /><path d="m6.1 6.1 3.4 3.4M14.5 14.5l3.4 3.4M17.9 6.1l-3.4 3.4M9.5 14.5l-3.4 3.4" /></>),
};

const items = [
  { key: "home", href: "/", label: "Home" },
  { key: "explore", href: "/experiences", label: "Explore" },
  { key: "favorites", href: "/favorites", label: "Favorites" },
  { key: "bookings", href: "/my-bookings", label: "Bookings" },
  { key: "help", href: "/faq", label: "Help" },
] as const;

export function BottomNav() {
  const pathname = usePathname();
  const { ids } = useFavorites();
  const bookings = useDemoBookings();
  // Product pages use the sticky booking bar instead.
  if (/^\/experiences\/[^/]+/.test(pathname) || pathname.startsWith("/admin")) return null;
  const activeIdx = items.findIndex((i) => (i.href === "/" ? pathname === "/" : pathname.startsWith(i.href)));
  const counts: Record<string, number> = { favorites: ids.length, bookings: bookings.length };
  return (
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-white/95 backdrop-blur md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <div className="relative">
        {activeIdx >= 0 && (
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-0.5">
            <span className={`block h-full w-1/5 rounded-b transition-transform duration-300 ease-out motion-reduce:transition-none ${tones[items[activeIdx].key].bar}`} style={{ transform: `translateX(${activeIdx * 100}%)` }} />
          </span>
        )}
        <ul className="grid grid-cols-5">
          {items.map(({ key, href, label }, idx) => {
            const active = idx === activeIdx; const t = tones[key]; const n = counts[key] ?? 0;
            return (
              <li key={href}>
                <Link href={href} aria-current={active ? "page" : undefined} className="group flex min-h-14 flex-col items-center justify-center gap-0.5 pt-0.5 text-[11px] leading-none active:scale-95 motion-reduce:active:scale-100 transition-transform duration-150">
                  <span className={`relative grid h-7 w-11 place-items-center rounded-full transition-colors duration-200 ${active ? `${t.pill} ${t.text}` : "text-muted group-hover:bg-canvas"}`}>
                    <svg viewBox="0 0 24 24" className={`h-[22px] w-[22px] transition-transform duration-200 ${active ? "scale-110" : ""} motion-reduce:transform-none`} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{icons[key]}</svg>
                    {n > 0 && <span aria-hidden className={`absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[10px] font-semibold leading-none ${key === "favorites" ? "bg-rose-600 text-white" : "bg-gold text-primary-dark"}`}>{n > 9 ? "9+" : n}</span>}
                  </span>
                  <span className={active ? `font-semibold ${t.text}` : "font-medium text-muted"}>{label}{n > 0 && <span className="sr-only">, {n} {key === "favorites" ? "saved" : "booking" + (n > 1 ? "s" : "")}</span>}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
