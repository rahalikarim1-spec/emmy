"use client";
import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/favorites";

export function FavoriteButton({ productId, name }: { productId: string; name: string }) {
  const { has, toggle } = useFavorites();
  const on = has(productId);
  return (
    <button
      type="button"
      onClick={() => toggle(productId)}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from favorites` : `Save ${name} to favorites`}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/90 text-primary shadow backdrop-blur hover:bg-white"
    >
      <Heart className={`h-5 w-5 ${on ? "fill-primary" : ""}`} />
    </button>
  );
}
