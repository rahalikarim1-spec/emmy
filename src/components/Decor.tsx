import Image from "next/image";

/**
 * V4 decorative system (all decorative: aria-hidden, no information content, never over text/CTAs/prices).
 *  - Inline SVG line art in brand colours (route line, temple silhouette, botanical sprig, ticket, divider): ~0.5 KB each, no requests.
 *  - Canva-generated 3D miniatures (public/images/decor/*.webp, transparent): see docs/CANVA_CREATIVE_ASSET_MANIFEST.md.
 * Floating motion is opt-in (`float`) and automatically disabled under prefers-reduced-motion.
 */

export function DecorImage({ name, w, h, className = "", float = false, priority = false }: { name: "suitcase" | "compass" | "pin" | "longtail" | "island"; w: number; h: number; className?: string; float?: boolean; priority?: boolean }) {
  return (
    <Image src={`/images/decor/${name}.webp`} alt="" aria-hidden width={w} height={h} sizes={`${w}px`} priority={priority} loading={priority ? undefined : "lazy"} className={`pointer-events-none select-none ${float ? "float-slow" : ""} ${className}`} />
  );
}

/** Small ornamental divider (gold diamond between hairlines) for section introductions. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" className={`mx-auto h-3 w-28 text-gold ${className}`} fill="none" aria-hidden>
      <path d="M0 6h46M74 6h46" stroke="currentColor" strokeOpacity=".55" strokeWidth="1" />
      <path d="M60 1.5 64.5 6 60 10.5 55.5 6z" fill="currentColor" />
    </svg>
  );
}

/** Dashed travel route ending in a pin; stroke draws in once on mount (CSS only, off under reduced motion). */
export function RouteLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 72" className={`h-16 w-52 text-primary-light ${className}`} fill="none" aria-hidden>
      <path d="M6 58C48 58 52 18 96 22s44 34 84 20c20-7 30-20 40-24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 6" strokeOpacity=".7" />
      <circle cx="6" cy="58" r="3.5" fill="currentColor" fillOpacity=".5" />
      <path d="M226 6c-6 0-10 4.2-10 9.6 0 6.8 10 15.4 10 15.4s10-8.6 10-15.4C236 10.2 232 6 226 6z" fill="#EBC166" />
      <circle cx="226" cy="15.4" r="3.4" fill="#3B0D5C" />
    </svg>
  );
}

/** Thai temple (prang) line silhouette: generic, not a depiction of a specific landmark. */
export function TempleSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 70" className={`h-14 w-32 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M80 4v8M80 12c-5 8-9 14-11 24h22c-2-10-6-16-11-24zM69 36c-4 6-7 12-8 22h38c-1-10-4-16-8-22M50 66V50c0-5 5-8 11-8M110 66V50c0-5-5-8-11-8M20 66V54c0-3 3-5 6-5s6 2 6 5v12M128 66V54c0-3 3-5 6-5s6 2 6 5v12M10 66h140" />
    </svg>
  );
}

/** Botanical sprig (monstera-style leaf pair), tone via currentColor. */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={`h-16 w-16 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M40 76C40 52 40 36 40 8" />
      <path d="M40 58c-14-2-24-10-28-24 14 0 24 8 28 24zM40 40c12-1 21-8 26-20-12 0-21 7-26 20zM40 26C30 24 23 18 20 8c10 0 17 6 20 18z" fill="currentColor" fillOpacity=".12" />
    </svg>
  );
}

/** Ticket outline for booking/summary sections. */
export function TicketMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={`h-8 w-12 text-gold ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden>
      <path d="M4 6a2 2 0 0 1 2-2h36a2 2 0 0 1 2 2v5a5 5 0 0 0 0 10v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-5a5 5 0 0 0 0-10z" fill="currentColor" fillOpacity=".15" />
      <path d="M32 6v20" strokeDasharray="2.5 3" />
    </svg>
  );
}
