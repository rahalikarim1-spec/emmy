"use client";
import { useState } from "react";
import { Photo } from "./Photo";

/** Renders an empty neutral frame (no controls, counters or zoom) when the product has no authentic photographs. */
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface-muted">
        <Photo src={images[i]} alt={`${name}: photo ${i + 1} of ${images.length}`} priority sizes="(max-width: 1024px) 100vw, 60vw" />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-3 gap-2" aria-label="Gallery thumbnails">
          {images.map((src, idx) => (
            <li key={src + idx}>
              <button type="button" onClick={() => setI(idx)} aria-label={`Show photo ${idx + 1}`} aria-pressed={i === idx} className={`relative block aspect-[16/10] w-full overflow-hidden rounded-lg border-2 bg-surface-muted ${i === idx ? "border-primary" : "border-transparent opacity-80 hover:opacity-100"}`}>
                <Photo src={src} alt="" sizes="20vw" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
