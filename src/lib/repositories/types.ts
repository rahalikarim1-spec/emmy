import type { Article, Category, ContactInquiry, Destination, PublicProduct, Supplier, TourismProduct } from "@/lib/types";

export interface ProductFilter {
  destination?: string;
  category?: string;
  type?: string;
  q?: string;
  sort?: "relevance" | "price-asc" | "price-desc";
}

/** Everything pages may call. Implementations MUST return PublicProduct (no supplier data). */
export interface CatalogRepository {
  listDestinations(): Promise<Destination[]>;
  getDestination(slug: string): Promise<Destination | undefined>;
  listCategories(): Promise<Category[]>; // published only (has active products)
  getCategory(slug: string): Promise<Category | undefined>;
  listProducts(filter?: ProductFilter): Promise<PublicProduct[]>;
  getProductBySlug(slug: string): Promise<PublicProduct | undefined>;
  getProductsByIds(ids: string[]): Promise<PublicProduct[]>;
  listArticles(): Promise<Article[]>;
  getArticle(slug: string): Promise<Article | undefined>;
}

/** Server-only admin access. May include supplier cost. */
export interface AdminRepository {
  listAllProducts(): Promise<TourismProduct[]>;
  listSuppliers(): Promise<Supplier[]>;
  listInquiries(): Promise<ContactInquiry[]>;
  nextSku(destinationId: string, categoryId: string): Promise<string>;
}
