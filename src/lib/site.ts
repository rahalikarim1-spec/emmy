// Centralised site configuration. Contact channels come ONLY from env variables;
// nothing here is a real phone number, LINE ID, address or licence.
export const site = {
  name: "Sawasdee Thai Trip",
  domain: "sawasdeethaitrip.com",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://sawasdeethaitrip.com").replace(/\/$/, ""),
  slogan: "Say Hello to Your Next Adventure.",
  tagline: "Discover. Book. Experience.",
  description:
    "Explore Thailand's most exciting attractions, island tours, dinner cruises, cultural experiences, spa treatments, and unforgettable adventures.",
  contact: {
    whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
    lineUrl: process.env.NEXT_PUBLIC_LINE_URL || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    bookingEmail: process.env.NEXT_PUBLIC_BOOKING_EMAIL || "",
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
