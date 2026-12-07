"use client";
import { createContext, useContext, type ReactNode } from "react";
import { createLocalStore } from "@/lib/client-store";
import { site, type CurrencyCode } from "@/lib/site";

const store = createLocalStore<CurrencyCode>("getngo:currency", "THB");
const Ctx = createContext<{ currency: CurrencyCode; setCurrency: (c: CurrencyCode) => void }>({ currency: "THB", setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const currency = store.useValue();
  return <Ctx.Provider value={{ currency, setCurrency: store.write }}>{children}</Ctx.Provider>;
}
export const useCurrency = () => useContext(Ctx);

export function CurrencySelect({ className = "" }: { className?: string }) {
  const { currency, setCurrency } = useCurrency();
  return (
    <label className={`inline-flex items-center ${className}`}>
      <span className="sr-only">Currency</span>
      <select value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)} className="min-h-11 cursor-pointer rounded-full border border-current/30 bg-transparent px-3 text-sm font-medium focus:outline-none">
        {(Object.keys(site.currencies) as CurrencyCode[]).map((c) => (
          <option key={c} value={c} className="text-ink">{site.currencies[c].label}</option>
        ))}
      </select>
    </label>
  );
}

/** Shows THB as the source price, plus an indicative estimate in the chosen currency. */
export function Price({ thb, prefix = "From", perPerson = true, size = "md" }: { thb: number; prefix?: string; perPerson?: boolean; size?: "md" | "lg" }) {
  const { currency } = useCurrency();
  const est = currency !== "THB" ? Math.round(thb * site.currencies[currency].rate) : null;
  return (
    <p className="leading-tight">
      {prefix && <span className="mr-1 text-xs text-muted">{prefix}</span>}
      <span className={`font-semibold text-primary-dark ${size === "lg" ? "text-3xl" : "text-lg"}`}>THB {thb.toLocaleString("en-US")}</span>
      {perPerson && <span className="ml-1 text-xs text-muted">/ person</span>}
      {est !== null && <span className="block text-xs text-muted">≈ {currency} {est.toLocaleString("en-US")} (indicative)</span>}
    </p>
  );
}
