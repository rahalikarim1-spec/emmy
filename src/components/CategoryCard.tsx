import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { CategoryIcon } from "./CategoryIcon";
import { Photo } from "./Photo";

export function CategoryCard({ category }: { category: Category }) {
  if (category.image) {
    return (
      <Link href={`/categories/${category.slug}`} className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-primary-light">
        <div className="relative aspect-[16/10] bg-surface-muted"><Photo src={category.image} alt="" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw" className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" /></div>
        <span className="flex flex-1 items-center justify-between gap-2 p-3 text-sm font-semibold text-ink sm:text-base">{category.name}<ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden /></span>
      </Link>
    );
  }
  return (
    <Link href={`/categories/${category.slug}`} className="card group flex min-h-[8.5rem] flex-col items-center justify-center gap-2 p-4 text-center transition-colors hover:border-primary-light">
      <CategoryIcon name={category.icon} className="h-9 w-9 text-gold" strokeWidth={1.4} aria-hidden />
      <span className="text-sm font-semibold text-ink sm:text-base">{category.name}</span>
      <span className="inline-flex items-center text-primary"><ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden /><span className="sr-only">Explore {category.name}</span></span>
    </Link>
  );
}
