"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "./Photo";
import { getMedia } from "@/lib/media";

/**
 * Product gallery: cover + supporting images. Single image => no controls or thumbnails. Several => prev/next buttons, keyboard
 * arrows, horizontal swipe and thumbnails. No images => empty neutral frame. Never duplicates images to fill space.
 */
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  const startX = useRef<number | null>(null);
  const n = images.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const alt = (src: string, idx: number) => getMedia(src)?.alt ?? `${name}: photo ${idx + 1} of ${n}`;
  return (
    <div role="group" aria-roledescription="carousel" aria-label={`${name} photos`}>
      <div
        className="relative aspect-[16/10] touch-pan-y overflow-hidden rounded-xl bg-surface-muted"
        tabIndex={n > 1 ? 0 : undefined}
        onKeyDown={(e) => { if (n > 1 && e.key === "ArrowRight") go(1); if (n > 1 && e.key === "ArrowLeft") go(-1); }}
        onPointerDown={(e) => { startX.current = e.clientX; }}
        onPointerUp={(e) => { if (startX.current !== null && n > 1) { const dx = e.clientX - startX.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); } startX.current = null; }}
      >
        <Photo src={images[i]} alt={images[i] ? alt(images[i], i) : name} label priority sizes="(max-width: 1024px) 100vw, 60vw" />
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white"><ChevronLeft className="h-5 w-5" aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow hover:bg-white"><ChevronRight className="h-5 w-5" aria-hidden /></button>
            <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-black/60 px-1.5 py-0.5 text-[10px] font-medium leading-4 text-white" aria-live="polite">{i + 1} / {n}</span>
          </>
        )}
      </div>
      {n > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-2" aria-label="Gallery thumbnails">
          {images.map((src, idx) => (
            <li key={src}>
              <button type="button" onClick={() => setI(idx)} aria-label={`Show photo ${idx + 1} of ${n}`} aria-pressed={i === idx} className={`relative block aspect-[16/10] w-full overflow-hidden rounded-lg border-2 bg-surface-muted ${i === idx ? "border-primary" : "border-transparent opacity-80 hover:opacity-100"}`}>
                <Photo src={src} alt="" sizes="20vw" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {images.some((s) => getMedia(s)?.illustrative) && <p className="mt-2 text-xs text-muted">Illustrative images. They represent this type of experience and are not photographs of the supplier&apos;s actual vessel, venue or animals.</p>}
    </div>
  );
}
