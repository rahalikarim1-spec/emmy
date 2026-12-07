import Link from "next/link";
import { Clock } from "lucide-react";
import type { Article, Category, Destination } from "@/lib/types";
import { Photo } from "./Photo";

export function ArticleCard({ article, destinations, categories }: { article: Article; destinations: Destination[]; categories: Category[] }) {
  const href = `/travel-guide/${article.slug}`;
  const dests = destinations.filter((d) => article.destinationIds.includes(d.id)).slice(0, 2);
  const cats = categories.filter((c) => article.categoryIds.includes(c.id)).slice(0, 1);
  return (
    <article className="card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] bg-surface-muted">{article.image && <Link href={href} tabIndex={-1} aria-hidden="true"><Photo src={article.image} alt="" sizes="(max-width: 768px) 100vw, 33vw" /></Link>}</div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="flex items-center gap-1.5 text-xs text-muted"><Clock className="h-3.5 w-3.5" aria-hidden />{article.readMinutes} min read</p>
        <h3 className="!text-xl"><Link href={href} className="hover:text-primary">{article.title}</Link></h3>
        <p className="text-sm text-muted">{article.excerpt}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          {dests.map((d) => <Link key={d.id} href={`/${d.slug}`} className="rounded-md bg-canvas px-3 py-2 text-xs font-medium text-primary hover:bg-hairline">{d.name} guide</Link>)}
          {cats.map((c) => <Link key={c.id} href={`/categories/${c.slug}`} className="rounded-md bg-canvas px-3 py-2 text-xs font-medium text-primary hover:bg-hairline">{c.name}</Link>)}
        </div>
      </div>
    </article>
  );
}
