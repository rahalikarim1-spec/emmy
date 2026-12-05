import Link from "next/link";

const FULL = { src: "/images/logo/sawasdee-thai-trip-logo.webp", width: 403, height: 192 };
const COMPACT = { src: "/images/logo/sawasdee-thai-trip-logo-compact.webp", width: 322, height: 144 };

/**
 * Brand logo (temporary, supplied artwork). The artwork is gold + white on a transparent
 * background, so it is for DARK (deep violet) surfaces only: header, mobile drawer, footer.
 *
 * Stability rules: a plain static <img> with explicit width/height attributes and a fixed CSS height.
 * No scroll state, no transitions, no transform/scale, no client JS. Never animate its size.
 */
export function Logo({ variant = "full", className = "h-16" }: { variant?: "full" | "compact"; className?: string }) {
  const a = variant === "compact" ? COMPACT : FULL;
  return (
    <Link href="/" className="inline-flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={a.src} width={a.width} height={a.height} alt="Sawasdee Thai Trip — Home" decoding="async" fetchPriority="high" className={`w-auto max-w-none ${className}`} />
    </Link>
  );
}
