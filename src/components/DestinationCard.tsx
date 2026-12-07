import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Destination } from "@/lib/types";
import { Photo } from "./Photo";

/** Empty neutral frame until an authentic destination photograph exists; text switches to the photo-overlay style once it does. */
export function DestinationCard({ destination, className = "" }: { destination: Destination; className?: string }) {
  const hasPhoto = !!destination.image;
  return (
    <Link href={`/${destination.slug}`} className={`group relative block aspect-[3/4] overflow-hidden rounded-xl border border-hairline bg-surface-muted ${className}`} aria-label={`Explore things to do in ${destination.name}`}>
      <Photo src={destination.image} alt={`${destination.name}, Thailand`} sizes="(max-width: 768px) 70vw, 20vw" className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
      {hasPhoto && <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/85 via-primary-dark/15 to-transparent" />}
      <div className={`absolute inset-x-0 bottom-0 p-4 ${hasPhoto ? "text-white" : "text-ink"}`}>
        <h3 className="!text-xl font-bold">{destination.name}</h3>
        <p className={`mt-1 line-clamp-2 text-sm ${hasPhoto ? "text-white/85" : "text-muted"}`}>{destination.tagline}</p>
        <span className={`mt-2 inline-flex items-center gap-1 text-sm font-medium ${hasPhoto ? "text-gold-light" : "text-primary"}`}>Explore {destination.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden /></span>
      </div>
    </Link>
  );
}
