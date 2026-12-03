import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { products as seed } from "@/data/products";
import { categories } from "@/data/categories";
import type { TourismProduct } from "@/lib/types";

/**
 * DEMO STORAGE LAYER. Admin edits are written to a local JSON file (.data/demo-admin.json) so the
 * prototype can be reviewed. This is NOT a database: it is not durable on ephemeral hosts, has no
 * locking, and does NOT change the public website (public pages read the seed catalogue).
 * Replace with the Supabase/PostgreSQL AdminRepository when real auth exists.
 */
const FILE = path.join(process.cwd(), ".data", "demo-admin.json");

async function load(): Promise<TourismProduct[]> {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")) as TourismProduct[]; } catch { return structuredClone(seed); }
}
async function save(list: TourismProduct[]) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2));
}

export const demoStore = {
  list: load,
  async get(id: string) { return (await load()).find((p) => p.id === id); },
  async upsert(p: TourismProduct) {
    const list = await load();
    const i = list.findIndex((x) => x.id === p.id);
    if (i >= 0) list[i] = p; else list.push(p);
    await save(list);
  },
  async reset() { await fs.rm(FILE, { force: true }); },
  async isModified() { try { await fs.access(FILE); return true; } catch { return false; } },
};

const DEST_PREFIX: Record<string, string> = { bangkok: "BKK", pattaya: "PTY", phuket: "HKT", krabi: "KRB", "hua-hin": "HHQ" };
const CAT_CODE: Record<string, string> = Object.fromEntries(categories.map((c) => [c.id, ({ "dinner-cruises": "CRU", attractions: "ATT", "island-tours": "ISL", "private-tours": "PRV", "spa-and-wellness": "SPA", "food-and-dining": "FOD", "tours-activities": "ACT", "events-and-shows": "EVT", "airport-transfers": "TRF", accommodation: "ACC" } as Record<string, string>)[c.id] ?? "GEN"]));

/** Unique SKU: <DEST>-<CAT>-<NNN>, where NNN is one above the highest existing for that prefix. */
export function generateSku(list: TourismProduct[], destinationId: string, categoryId: string) {
  const prefix = `${DEST_PREFIX[destinationId] ?? "THA"}-${CAT_CODE[categoryId] ?? "GEN"}-`;
  const max = list.filter((p) => p.sku.startsWith(prefix)).reduce((m, p) => Math.max(m, Number(p.sku.slice(prefix.length)) || 0), 0);
  return `${prefix}${String(max + 1).padStart(3, "0")}`;
}
