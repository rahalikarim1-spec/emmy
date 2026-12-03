import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/lib/types";
import { CategoryIcon } from "./CategoryIcon";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link href={`/categories/${category.slug}`} className="card group flex min-h-[8.5rem] flex-col items-center justify-center gap-2 p-4 text-center transition hover:-translate-y-0.5 hover:border-gold">
      <CategoryIcon name={category.icon} className="h-9 w-9 text-gold" strokeWidth={1.4} aria-hidden />
      <span className="text-sm font-semibold text-ink sm:text-base">{category.name}</span>
      <span className="grid h-7 w-7 place-items-center rounded-full bg-primary text-white transition group-hover:bg-primary-dark"><ArrowRight className="h-4 w-4" aria-hidden /><span className="sr-only">Explore {category.name}</span></span>
    </Link>
  );
}
