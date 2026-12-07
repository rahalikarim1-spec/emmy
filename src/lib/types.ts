export type BookingMode = "affiliate" | "direct" | "on-request";
export type Locale = "en";

export interface TourismProduct {
  id: string;
  sku: string;
  slug: string;
  name: string;
  destinationId: string;
  categoryIds: string[];
  supplierId?: string;
  description: string;
  shortDescription: string;
  highlights: string[];
  /** Authentic supplier photographs only (paths under /images/photos or https URLs). Empty until supplied; no generated art. */
  images: string[];
  /** Future: per-asset alt text, source, usage permission and licence status (not yet used by the UI). */
  media?: MediaAsset[];
  durationMinutes?: number;
  priceTHB: number;
  /** Adult price is `priceTHB`. Present only where child pricing applies. */
  childPriceTHB?: number;
  /** PRIVATE: never leaves the server. Stripped by `toPublicProduct`. */
  supplierCostTHB?: number;
  currency: "THB";
  bookingMode: BookingMode;
  affiliateUrl?: string;
  cancellationPolicy?: string;
  meetingPoint?: string;
  importantInfo?: string[];
  inclusions: string[];
  exclusions: string[];
  experienceTypes: string[];
  featured: boolean;
  status: "draft" | "active" | "inactive";
  isDemo: boolean;
  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
    supportingKeywords: string[];
  };
}

/** What pages and client components may see. */
export type PublicProduct = Omit<TourismProduct, "supplierCostTHB" | "supplierId">;

export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Optional authentic photograph; leave undefined until supplied. */
  image?: string;
  nearby: string[]; // destination ids
  seasonNote: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string; // lucide icon key, resolved in components/CategoryIcon
  image?: string;
}

export interface Supplier {
  id: string;
  name: string;
  contactEmail?: string;
  status: "prospect" | "active" | "paused";
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string; // e.g. "Standard", "Premium seat"
  priceTHB: number;
}

export interface Availability {
  productId: string;
  date: string; // ISO yyyy-mm-dd
  remaining?: number;
  status: "open" | "limited" | "closed" | "unconfirmed";
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  country?: string;
}

/** Payment status is deliberately separate from supplier confirmation status. */
export type PaymentStatus = "none" | "pending" | "authorized" | "paid" | "failed" | "refunded";
export type SupplierStatus = "unsent" | "requested" | "confirmed" | "declined";

export interface Payment {
  id: string;
  bookingId: string;
  provider: "stripe" | "omise" | "promptpay" | "none";
  amountTHB: number;
  status: PaymentStatus;
  providerReference?: string; // hosted-checkout reference only, never card data
  idempotencyKey?: string;
}

export interface Booking {
  id: string;
  reference: string;
  productId: string;
  customerId?: string;
  mode: BookingMode;
  date: string;
  adults: number;
  children: number;
  totalTHB: number;
  paymentStatus: PaymentStatus;
  supplierStatus: SupplierStatus;
  isDemo: boolean;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  message: string;
  productId?: string;
  createdAt: string;
}

export interface ArticleSection {
  heading: string;
  body: string[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image?: string;
  readMinutes: number;
  publishedAt: string;
  destinationIds: string[];
  categoryIds: string[];
  productIds: string[];
  sections: ArticleSection[];
  seo: { title: string; description: string; primaryKeyword: string; supportingKeywords: string[] };
}

/** Future media architecture (documented, not yet wired into the UI or a media backend). */
export interface MediaAsset {
  kind: "image" | "video";
  url: string;
  role: "cover" | "gallery" | "destination" | "category" | "supplier-video";
  alt?: string;
  source?: string; // photographer / supplier / agency
  usagePermission?: "pending" | "granted" | "restricted";
  licenceStatus?: "not-sourced" | "licensed" | "owned" | "supplier-provided";
}
