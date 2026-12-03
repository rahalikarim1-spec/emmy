"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, Compass, Heart, Home, LifeBuoy } from "lucide-react";

const items = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/experiences", label: "Explore", Icon: Compass },
  { href: "/favorites", label: "Favorites", Icon: Heart },
  { href: "/my-bookings", label: "Bookings", Icon: CalendarCheck },
  { href: "/faq", label: "Help", Icon: LifeBuoy },
];

export function BottomNav() {
  const pathname = usePathname();
  // Product pages use the sticky booking bar instead.
  if (/^\/experiences\/[^/]+/.test(pathname) || pathname.startsWith("/admin")) return null;
  return (
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-white/95 backdrop-blur md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
      <ul className="grid grid-cols-5">
        {items.map(({ href, label, Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? "page" : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${active ? "text-primary" : "text-muted"}`}>
                <Icon className={`h-5 w-5 ${active ? "text-primary" : ""}`} aria-hidden />{label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
