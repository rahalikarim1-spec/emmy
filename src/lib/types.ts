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
  /** Optional supplier-provided video URL (https). Not rendered unless rights are established. */
  videoUrl?: string;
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

/** How an image was obtained. Never classify AI imagery as supplier photography. */
export type MediaSource = "supplier-approved" | "original" | "licensed-canva" | "licensed-stock" | "ai-generated-promotional" | "provisional-representative";

/**
 * Per-asset metadata (single source of truth in `src/data/media.ts`). Public-safe: contains no supplier cost or supplierId.
 * `provisional` assets are shown with a discreet "Illustrative image" label and must be replaced before commercial launch.
 */
export interface MediaAsset {
  id: string;
  kind: "image" | "video";
  /** Local path (/images/media/...) or https URL. */
  url: string;
  role: "cover" | "gallery" | "destination" | "category" | "editorial" | "hero" | "supplier-video";
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for cropping, e.g. "50% 40%". */
  focal?: string;
  source: MediaSource;
  /** Tool / supplier / photographer name. */
  credit?: string;
  sourceUrl?: string;
  supplierRef?: string;
  usagePermission: "pending" | "granted" | "restricted";
  licenceStatus: "not-sourced" | "licensed" | "owned" | "supplier-provided" | "ai-generated-no-third-party-rights-verified";
  approval: "unapproved" | "prototype-only" | "approved";
  /** False for provisional/AI imagery: not eligible for a commercial launch. */
  productionEligible: boolean;
  /** True when the picture is a representative scene, not the actual supplier product/vessel/venue. Triggers the on-page label. */
  illustrative: boolean;
}
