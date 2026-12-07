"use client";
import { createLocalStore } from "./client-store";

const store = createLocalStore<string[]>("getngo:favorites", []);
export function useFavorites() {
  const ids = store.useValue();
  const toggle = (id: string) => {
    const cur = store.read();
    store.write(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  };
  return { ids, toggle, has: (id: string) => ids.includes(id) };
}
