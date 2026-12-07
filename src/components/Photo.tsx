import Image from "next/image";
import { getMedia } from "@/lib/media";

/**
 * Photograph slot. Renders NOTHING when there is no `src`, so the parent container (which supplies the aspect ratio and the
 * neutral `bg-surface-muted` background) shows as a clean empty frame: no icon, no skeleton, no request, no layout shift.
 * Registered assets (src/data/media.ts) supply their crop focal point; provisional/AI assets get a discreet "Illustrative image" label
 * when `label` is set. Parents must be `relative` with a fixed aspect ratio (next/image `fill`).
 */
export function Photo({ src, alt, sizes, priority, className = "", label, labelPosition = "bottom-left" }: {
  src?: string; alt: string; sizes?: string; priority?: boolean; className?: string; label?: boolean; labelPosition?: "bottom-left" | "bottom-right";
}) {
  if (!src) return null;
  const m = getMedia(src);
  return (
    <>
      <Image src={src} alt={alt} fill sizes={sizes ?? "(max-width: 768px) 100vw, 33vw"} priority={priority} quality={75} style={m?.focal ? { objectPosition: m.focal } : undefined} className={`object-cover ${className}`} />
      {label && m?.illustrative && <IllustrativeLabel position={labelPosition} />}
    </>
  );
}

/** Discreet staging label for provisional representative imagery. Never remove while imagery is not supplier-approved. */
export function IllustrativeLabel({ position = "bottom-left" }: { position?: "bottom-left" | "bottom-right" }) {
  return (
    <span className={`pointer-events-none absolute z-10 bottom-2 ${position === "bottom-left" ? "left-2" : "right-2"} rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium leading-4 text-white`}>
      Illustrative image
    </span>
  );
}
