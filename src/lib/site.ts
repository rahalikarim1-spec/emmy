// Centralised site configuration. Contact channels come ONLY from env variables;
// nothing here is a real phone number, LINE ID, address or licence.
// BRAND: "Get & Go" (digital identifier GETNGO). The previous brand "Sawasdee Thai Trip" is discontinued; never restore it.
// DOMAIN: the final domain is NOT confirmed. `url` comes only from NEXT_PUBLIC_SITE_URL; the fallback is local development.
export const site = {
  name: "Get & Go",
  digitalName: "GETNGO",
  /** Proposed domain, informational only. Not purchased/confirmed; never used for canonicals. */
  proposedDomain: "getngo.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  slogan: "Your Gateway to Unforgettable Experiences.",
  tagline: "Discover. Book. Go.",
  meaning: "Get your experience, book it easily, and go enjoy your adventure.",
  description:
    "Discover Thailand with Get & Go: attraction tickets, Bangkok dinner cruises, island tours, cultural activities and unforgettable local experiences.",
  contact: {
    whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
    lineUrl: process.env.NEXT_PUBLIC_LINE_URL || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    bookingEmail: process.env.NEXT_PUBLIC_BOOKING_EMAIL || "",
    // Proposed mailbox structure (info@, booking@, sales@, support@, partners@). Full addresses are env-based
    // and stay empty until the domain is confirmed; nothing is sent in Phase 1.
    salesEmail: process.env.NEXT_PUBLIC_SALES_EMAIL || "",
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "",
    partnersEmail: process.env.NEXT_PUBLIC_PARTNERS_EMAIL || "",
  },
  /** Staging protection: indexing is OFF unless explicitly enabled after launch approval. */
  allowIndexing: process.env.ALLOW_INDEXING === "true",
  defaultLocale: "en" as const,
  locales: ["en"] as const,
  // Indicative demo exchange rates only (1 THB = x). Replace with a live-rate service.
  currencies: {
    THB: { symbol: "THB", rate: 1, label: "THB ฿" },
    USD: { symbol: "USD", rate: 0.028, label: "USD $" },
    EUR: { symbol: "EUR", rate: 0.026, label: "EUR €" },
  },
} as const;

export type CurrencyCode = keyof typeof site.currencies;

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

export function whatsappLink(message: string) {
  if (!site.contact.whatsapp) return null;
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body: string) {
  const to = site.contact.email || site.contact.bookingEmail;
  if (!to) return null;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
