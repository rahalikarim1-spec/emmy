import Link from "next/link";
import { Clock, MapPin, Tag } from "lucide-react";
import type { Category, Destination, PublicProduct } from "@/lib/types";
import { formatDuration } from "@/lib/format";
import { SceneImage } from "./SceneImage";
import { FavoriteButton } from "./FavoriteButton";
import { Price } from "./CurrencyProvider";

export function ProductCard({ product, destination, category, priority }: { product: PublicProduct; destination?: Destination; category?: Category; priority?: boolean }) {
  const href = `/experiences/${product.slug}`;
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] bg-hairline">
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <SceneImage src={product.images[0]} alt="" priority={priority} sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" />
        </Link>
        <div className="absolute left-3 top-3 flex gap-2">
          {product.featured && <span className="rounded-full bg-primary-dark/90 px-3 py-1 text-xs font-semibold text-gold-light">Featured</span>}
          {product.isDemo && <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-muted">Demo data</span>}
        </div>
        <div className="absolute right-2 top-2"><FavoriteButton productId={product.id} name={product.name} /></div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="flex flex-wrap items-center gap-x-3 text-xs text-muted">
          {destination && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden />{destination.name}</span>}
          {category && <span className="inline-flex items-center gap-1"><Tag className="h-3.5 w-3.5" aria-hidden />{category.name}</span>}
        </p>
        <h3 className="!text-lg font-semibold text-ink sm:!text-xl">
          <Link href={href} className="hover:text-primary">{product.name}</Link>
        </h3>
        <p className="line-clamp-3 text-sm text-muted">{product.shortDescription}</p>
        <p className="inline-flex items-center gap-1.5 text-sm text-ink"><Clock className="h-4 w-4 text-gold" aria-hidden />{formatDuration(product.durationMinutes)}</p>
        <div className="mt-auto pt-2"><Price thb={product.priceTHB} /></div>
        <div className="grid grid-cols-2 gap-2 pt-2">
          <Link href={href} className="btn btn-outline !px-3 !text-sm" aria-label={`View details for ${product.name}`}>View Details</Link>
          <Link href={`${href}#booking`} className="btn btn-gold !px-3 !text-sm" aria-label={`Check availability for ${product.name}`}>Check Availability</Link>
        </div>
      </div>
    </article>
  );
}
