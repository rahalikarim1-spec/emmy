import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Destination } from "@/lib/types";
import { SceneImage } from "./SceneImage";

export function DestinationCard({ destination, className = "" }: { destination: Destination; className?: string }) {
  return (
    <Link href={`/${destination.slug}`} className={`group relative block aspect-[3/4] overflow-hidden rounded-2xl shadow-card ${className}`} aria-label={`Explore things to do in ${destination.name}`}>
      <SceneImage src={destination.image} alt={`${destination.name}, Thailand (illustration)`} sizes="(max-width: 768px) 70vw, 20vw" className="transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/90 via-primary-dark/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h3 className="!text-2xl font-bold">{destination.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-white/85">{destination.tagline}</p>
        <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-gold-light">Explore {destination.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span>
      </div>
    </Link>
  );
}
