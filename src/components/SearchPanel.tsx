"use client";
import { Button } from "./ui/Button";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Layers, MapPin, Search, Sparkles } from "lucide-react";
import { en } from "@/i18n/en";

interface Opt { id: string; name: string }
export function SearchPanel({ destinations, categories, types, initial = {}, action = "/experiences" }: {
  destinations: Opt[]; categories: Opt[]; types: Opt[];
  initial?: { destination?: string; category?: string; type?: string; sort?: string; q?: string };
  action?: string;
}) {
  const router = useRouter();
  const t = en.search;
  const [pending, startTransition] = useTransition();
  const [v, setV] = useState({ destination: initial.destination ?? "", category: initial.category ?? "", type: initial.type ?? "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (v.destination) p.set("destination", v.destination);
    if (v.category) p.set("category", v.category);
    if (v.type) p.set("type", v.type);
    if (initial.sort && initial.sort !== "relevance") p.set("sort", initial.sort);
    if (initial.q) p.set("q", initial.q);
    startTransition(() => router.push(`${action}${p.size ? `?${p}` : ""}`));
  }

  const field = "flex min-h-14 min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg border border-hairline bg-white px-4 py-1.5 transition-colors duration-200 hover:border-primary-light focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-light/30 md:min-h-[3.75rem] md:rounded-none md:border-0 md:bg-transparent md:hover:bg-canvas md:focus-within:ring-inset first:md:rounded-l-lg";
  return (
    <form onSubmit={submit} role="search" aria-label="Search activities" className="rounded-xl bg-white p-3 text-ink shadow-[0_8px_24px_-12px_rgba(59,13,92,0.35)] md:flex md:items-center md:gap-1 md:p-2 md:pl-4">
      <div className="flex flex-col gap-2 md:flex-1 md:flex-row md:gap-0 md:divide-x md:divide-hairline">
        <label className={field}><MapPin className="h-5 w-5 shrink-0 text-primary" aria-hidden />
          <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wide text-muted">{t.destination}</span>
            <select value={v.destination} onChange={(e) => setV({ ...v, destination: e.target.value })} className="min-h-11 w-full cursor-pointer bg-transparent text-sm font-semibold focus-visible:outline-none">
              <option value="">{t.allDestinations}</option>{destinations.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select></span></label>
        <label className={field}><Layers className="h-5 w-5 shrink-0 text-primary" aria-hidden />
          <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wide text-muted">{t.category}</span>
            <select value={v.category} onChange={(e) => setV({ ...v, category: e.target.value })} className="min-h-11 w-full cursor-pointer bg-transparent text-sm font-semibold focus-visible:outline-none">
              <option value="">{t.allCategories}</option>{categories.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select></span></label>
        <label className={field}><Sparkles className="h-5 w-5 shrink-0 text-primary" aria-hidden />
          <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wide text-muted">{t.type}</span>
            <select value={v.type} onChange={(e) => setV({ ...v, type: e.target.value })} className="min-h-11 w-full cursor-pointer bg-transparent text-sm font-semibold focus-visible:outline-none">
              <option value="">{t.allTypes}</option>{types.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select></span></label>
      </div>
      <Button type="submit" variant="primary" size="lg" loading={pending} leadingIcon={<Search className="h-5 w-5" aria-hidden />} fullWidth="mobile" className="mt-3 md:mt-0 md:shrink-0">{t.submit}</Button>
    </form>
  );
}
