"use client";
import { useSyncExternalStore } from "react";

/** Tiny localStorage-backed JSON store shared across components via useSyncExternalStore. */
export function createLocalStore<T>(key: string, fallback: T) {
  const listeners = new Set<() => void>();
  let cache: { raw: string | null; value: T } | null = null;
  const read = (): T => {
    if (typeof window === "undefined") return fallback;
    const raw = window.localStorage.getItem(key);
    if (cache && cache.raw === raw) return cache.value;
    let value = fallback;
    try { if (raw) value = JSON.parse(raw) as T; } catch { /* ignore corrupt data */ }
    cache = { raw, value };
    return value;
  };
  const write = (value: T) => {
    window.localStorage.setItem(key, JSON.stringify(value));
    listeners.forEach((l) => l());
  };
  const subscribe = (cb: () => void) => {
    listeners.add(cb);
    const onStorage = (e: StorageEvent) => { if (e.key === key) cb(); };
    window.addEventListener("storage", onStorage);
    return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage); };
  };
  const useValue = () => useSyncExternalStore(subscribe, read, () => fallback);
  return { useValue, read, write };
}
