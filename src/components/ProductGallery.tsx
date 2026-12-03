"use client";
import { useState } from "react";
import { SceneImage } from "./SceneImage";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-hairline">
        <SceneImage src={images[i]} alt={`${name}: image ${i + 1} of ${images.length} (illustration)`} priority sizes="(max-width: 1024px) 100vw, 60vw" />
      </div>
      {images.length > 1 && (
        <ul className="mt-3 grid grid-cols-3 gap-2" aria-label="Gallery thumbnails">
          {images.map((src, idx) => (
            <li key={src + idx}>
              <button type="button" onClick={() => setI(idx)} aria-label={`Show image ${idx + 1}`} aria-pressed={i === idx} className={`relative block aspect-[16/10] w-full overflow-hidden rounded-xl border-2 ${i === idx ? "border-primary" : "border-transparent opacity-80 hover:opacity-100"}`}>
                <SceneImage src={src} alt="" sizes="20vw" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
