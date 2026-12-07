import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import type { Category, Destination, PublicProduct } from "@/lib/types";
import { formatDuration } from "@/lib/format";
import { Photo } from "./Photo";
import { FavoriteButton } from "./FavoriteButton";
import { Price } from "./CurrencyProvider";
import { Button } from "./ui/Button";

/** One dominant action ("View experience"). Availability and booking live on the product page. */
export function ProductCard({ product, destination, category, priority }: { product: PublicProduct; destination?: Destination; category?: Category; priority?: boolean }) {
  const href = `/experiences/${product.slug}`;
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] bg-surface-muted">
        {product.images[0] && <Link href={href} tabIndex={-1} aria-hidden="true"><Photo src={product.images[0]} alt="" label priority={priority} sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw" /></Link>}
        {product.isDemo && <span className="absolute left-3 top-3 rounded-md bg-white px-2 py-0.5 text-[11px] font-medium text-muted">Demo data</span>}
        <div className="absolute right-2 top-2"><FavoriteButton productId={product.id} name={product.name} /></div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="flex flex-wrap items-center gap-x-3 text-xs text-muted">
          {destination && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden />{destination.name}</span>}
          {category && <span>{category.name}</span>}
        </p>
        <h3 className="!text-base font-semibold text-ink sm:!text-lg">
          <Link href={href} className="hover:text-primary">{product.name}</Link>
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{product.shortDescription}</p>
        {product.durationMinutes ? <p className="inline-flex items-center gap-1.5 text-sm text-ink"><Clock className="h-4 w-4 text-muted" aria-hidden />{formatDuration(product.durationMinutes)}</p> : null}
        <div className="mt-auto pt-2"><Price thb={product.priceTHB} /></div>
        <Button href={href} variant="primary" arrow fullWidth className="mt-2" aria-label={`View experience: ${product.name}`}>View experience</Button>
      </div>
    </article>
  );
}
