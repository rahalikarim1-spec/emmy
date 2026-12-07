import Image from "next/image";

/**
 * Authentic photograph slot. Renders NOTHING when there is no `src`, so the parent container (which supplies the
 * aspect ratio and the neutral `bg-surface-muted` background) shows as a clean empty frame: no icon, no skeleton,
 * no request, no layout shift. Generated/placeholder artwork is intentionally not supported.
 */
export function Photo({ src, alt, sizes, priority, className = "" }: { src?: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  if (!src) return null;
  return <Image src={src} alt={alt} fill sizes={sizes ?? "(max-width: 768px) 100vw, 33vw"} priority={priority} className={`object-cover ${className}`} />;
}
