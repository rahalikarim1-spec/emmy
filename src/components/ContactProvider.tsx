"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface Ctx { productName?: string; hasBookingBar: boolean; set: (v: { productName?: string; hasBookingBar: boolean }) => void }
const C = createContext<Ctx>({ hasBookingBar: false, set: () => {} });

export function ContactProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ productName?: string; hasBookingBar: boolean }>({ hasBookingBar: false });
  return <C.Provider value={{ ...state, set: setState }}>{children}</C.Provider>;
}
export const useContactContext = () => useContext(C);

/** Render on a product page: tells the contact widget which product is being viewed and that a sticky bar exists. */
export function ProductContext({ productName }: { productName: string }) {
  const { set } = useContactContext();
  useEffect(() => {
    set({ productName, hasBookingBar: true });
    return () => set({ hasBookingBar: false });
  }, [productName, set]);
  return null;
}
