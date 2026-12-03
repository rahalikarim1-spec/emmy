import Link from "next/link";

export function LogoMark({ className = "h-10 w-auto", tone = "color" }: { className?: string; tone?: "color" | "light" | "mono" }) {
  const c = tone === "light" ? { roof: "#EBC166", sun: "#FFE39A", wave: "#ffffff" } : tone === "mono" ? { roof: "#24152E", sun: "#24152E", wave: "#24152E" } : { roof: "#C99A2E", sun: "#EBC166", wave: "#6A1B9A" };
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden="true" focusable="false">
      <path d="M14 36a18 18 0 0 1 36 0z" fill={c.sun} />
      <path d="M3 33 Q18 32 25 19 L32 5 L39 19 Q46 32 61 33 Q45 34 39 27 L32 15 L25 27 Q19 34 3 33Z" fill={c.roof} />
      <path d="M26 24 L32 12 L38 24 Q34 22 32 22 Q30 22 26 24Z" fill={c.roof} opacity=".7" />
      <path d="M6 42 Q14 37 22 42 T38 42 T58 42" stroke={c.wave} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ tone = "color", compact = false }: { tone?: "color" | "light"; compact?: boolean }) {
  const light = tone === "light";
  return (
    <Link href="/" aria-label="Sawasdee Thai Trip home" className="inline-flex items-center gap-2.5">
      <LogoMark tone={tone} className={compact ? "h-9 w-auto" : "h-10 w-auto sm:h-11"} />
      <span className={`font-display font-bold leading-[1.05] ${compact ? "text-lg" : "text-xl sm:text-[1.35rem]"} ${light ? "text-white" : "text-primary-dark"}`}>
        Sawasdee
        <br />
        <span className={light ? "text-gold" : "text-primary"}>Thai Trip</span>
      </span>
    </Link>
  );
}
