import "server-only";
import { mockAdmin, mockCatalog } from "./mock";
import type { AdminRepository, CatalogRepository } from "./types";

/**
 * Single switch point. When DATA_SOURCE=supabase|postgres is implemented, return the
 * Supabase/PostgreSQL repositories here. Pages never import the data files directly.
 */
export const catalog: CatalogRepository = mockCatalog;
export const admin: AdminRepository = mockAdmin;
export type { ProductFilter } from "./types";
