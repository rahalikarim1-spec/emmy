"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
  const [v, setV] = useState({ destination: initial.destination ?? "", category: initial.category ?? "", type: initial.type ?? "" });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (v.destination) p.set("destination", v.destination);
    if (v.category) p.set("category", v.category);
    if (v.type) p.set("type", v.type);
    if (initial.sort && initial.sort !== "relevance") p.set("sort", initial.sort);
    if (initial.q) p.set("q", initial.q);
    router.push(`${action}${p.size ? `?${p}` : ""}`);
  }

  const field = "flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-hairline bg-white px-4 py-2 md:border-0 md:bg-transparent";
  return (
    <form onSubmit={submit} role="search" aria-label="Search activities" className="rounded-3xl bg-white p-3 text-ink shadow-[0_20px_50px_-20px_rgba(59,13,92,0.5)] md:flex md:items-center md:gap-1 md:rounded-full md:p-2 md:pl-4">
      <div className="flex flex-col gap-2 md:flex-1 md:flex-row md:gap-0 md:divide-x md:divide-hairline">
        <label className={field}><MapPin className="h-5 w-5 shrink-0 text-gold" aria-hidden />
          <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wide text-muted">{t.destination}</span>
            <select value={v.destination} onChange={(e) => setV({ ...v, destination: e.target.value })} className="min-h-11 w-full cursor-pointer md:min-h-8 bg-transparent text-sm font-semibold focus:outline-none">
              <option value="">{t.allDestinations}</option>{destinations.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select></span></label>
        <label className={field}><Layers className="h-5 w-5 shrink-0 text-gold" aria-hidden />
          <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wide text-muted">{t.category}</span>
            <select value={v.category} onChange={(e) => setV({ ...v, category: e.target.value })} className="min-h-11 w-full cursor-pointer md:min-h-8 bg-transparent text-sm font-semibold focus:outline-none">
              <option value="">{t.allCategories}</option>{categories.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select></span></label>
        <label className={field}><Sparkles className="h-5 w-5 shrink-0 text-gold" aria-hidden />
          <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wide text-muted">{t.type}</span>
            <select value={v.type} onChange={(e) => setV({ ...v, type: e.target.value })} className="min-h-11 w-full cursor-pointer md:min-h-8 bg-transparent text-sm font-semibold focus:outline-none">
              <option value="">{t.allTypes}</option>{types.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </select></span></label>
      </div>
      <button type="submit" className="btn btn-gold mt-3 w-full md:mt-0 md:w-auto md:shrink-0 md:!px-7"><Search className="h-5 w-5" aria-hidden />{t.submit}</button>
    </form>
  );
}
