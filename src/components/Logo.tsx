import Link from "next/link";
import { site } from "@/lib/site";

// Get & Go logo, prepared from the approved artwork by scripts/prep-logo.py (transparent WebP, tight crops,
// original proportions). For DARK (deep violet) surfaces only.
//  - desktop/footer/drawer: full logo (temple mark + "Get&Go" + tagline), 547x132 (aspect 4.14)
//  - mobile header: "Get&Go" wordmark only, 452x96 (aspect 4.71); the detailed mark and tagline are illegible at 32px
const FULL = { src: "/images/brand/getngo-logo-desktop.webp", width: 547, height: 132 };
const FOOTER = { src: "/images/brand/getngo-logo-footer.webp", width: 597, height: 144 };
const MOBILE = { src: "/images/brand/getngo-logo-mobile.webp", width: 452, height: 96 };

/**
 * Stability rules: static <img>, explicit width/height attributes AND fixed CSS height + width at every breakpoint
 * (so swapping the <picture> source can never change layout). No scroll state, transitions, transform or JS.
 * Never animate its size.
 */
export function Logo({ variant = "header", className = "" }: { variant?: "header" | "footer" | "drawer"; className?: string }) {
  const a = variant === "footer" ? FOOTER : FULL;
  // header: wordmark-only below lg, full logo from lg; the sizing classes are supplied by the caller (explicit w/h).
  return (
    <Link href="/" className="inline-flex min-h-11 shrink-0 items-center">
      <picture>
        {variant === "header" && <source media="(min-width: 1024px)" srcSet={FULL.src} width={FULL.width} height={FULL.height} />}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={variant === "header" ? MOBILE.src : a.src} width={variant === "header" ? MOBILE.width : a.width} height={variant === "header" ? MOBILE.height : a.height} alt={`${site.name} — Home`} decoding="async" fetchPriority="high" className={`max-w-none object-contain ${className}`} />
      </picture>
    </Link>
  );
}
