"use client";
import { createLocalStore } from "./client-store";

export interface DemoBooking {
  reference: string;
  kind: "demo-checkout" | "inquiry";
  productName: string;
  productSlug: string;
  date: string;
  adults: number;
  children: number;
  totalTHB: number;
  name: string;
  email: string;
  createdAt: string;
}
const store = createLocalStore<DemoBooking[]>("getngo:demo-bookings", []);
export const useDemoBookings = store.useValue;
export const addDemoBooking = (b: DemoBooking) => store.write([b, ...store.read()]);
