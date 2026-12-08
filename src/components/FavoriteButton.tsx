"use client";
import { useEffect, useRef, useState } from "react";
import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/favorites";

export function FavoriteButton({ productId, name }: { productId: string; name: string }) {
  const { has, toggle } = useFavorites();
  const on = has(productId);
  const [pop, setPop] = useState(false);
  const [note, setNote] = useState("");
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setPop(true); setNote(on ? `${name} saved to favorites` : `${name} removed from favorites`);
    const t = setTimeout(() => setPop(false), 340);
    return () => clearTimeout(t);
  }, [on, name]);
  return (
    <>
      <button
        type="button"
        onClick={() => toggle(productId)}
        aria-pressed={on}
        aria-label={on ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border bg-white text-primary transition-colors duration-200 hover:bg-canvas ${on ? "border-rose-300" : "border-hairline"}`}
      >
        <Heart className={`h-5 w-5 transition-colors duration-200 ${on ? "fill-rose-500 stroke-rose-500" : ""} ${pop ? "heart-pop" : ""}`} aria-hidden />
      </button>
      <span role="status" aria-live="polite" className="sr-only">{note}</span>
    </>
  );
}
