import Image from "next/image";

/** Wrapper around next/image. SVG artwork is served as-is; raster photos go through the optimiser. */
export function SceneImage({ src, alt, sizes, priority, className = "" }: { src: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes ?? "(max-width: 768px) 100vw, 33vw"}
      priority={priority}
      unoptimized={src.endsWith(".svg")}
      data-placeholder={src.endsWith(".svg") ? "true" : undefined}
      className={`object-cover ${className}`}
    />
  );
}
