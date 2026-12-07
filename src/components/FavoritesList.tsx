"use client";
import Link from "next/link";
import type { Category, Destination, PublicProduct } from "@/lib/types";
import { useFavorites } from "@/lib/favorites";
import { ProductGrid } from "./ProductGrid";
import { Button } from "./ui/Button";

export function FavoritesList({ products, destinations, categories }: { products: PublicProduct[]; destinations: Destination[]; categories: Category[] }) {
  const { ids } = useFavorites();
  const list = products.filter((p) => ids.includes(p.id));
  if (!list.length) return <div className="card mx-auto max-w-lg p-10 text-center"><h2 className="!text-2xl">No favorites saved</h2><p className="mt-2 text-muted">Tap the heart on any experience to save it here. Saved on this device only.</p><Button href="/experiences" variant="primary" arrow className="mt-5">Explore experiences</Button></div>;
  return <ProductGrid products={list} destinations={destinations} categories={categories} />;
}
