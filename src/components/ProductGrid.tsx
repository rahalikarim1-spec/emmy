import type { Category, Destination, PublicProduct } from "@/lib/types";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products, destinations, categories, srHeading }: { products: PublicProduct[]; destinations: Destination[]; categories: Category[]; srHeading?: string }) {
  return (
    <>
    {srHeading && <h2 className="sr-only">{srHeading}</h2>}
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {products.map((p) => (
        <li key={p.id}><ProductCard product={p} destination={destinations.find((d) => d.id === p.destinationId)} category={categories.find((c) => c.id === p.categoryIds[0])} /></li>
      ))}
    </ul>
    </>
  );
}
