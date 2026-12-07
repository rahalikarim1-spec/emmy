import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BottomNav } from "@/components/BottomNav";
import { ContactWidget } from "@/components/ContactWidget";
import { ContactProvider } from "@/components/ContactProvider";
import { CurrencyProvider } from "@/components/CurrencyProvider";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `Things to Do in Thailand | Tours & Activities | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Staging protection: noindex unless ALLOW_INDEXING=true. Individual pages can still force noindex.
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: [{ url: "/images/brand/getngo-favicon-32.png", sizes: "32x32", type: "image/png" }, { url: "/images/brand/getngo-icon.png", sizes: "512x512", type: "image/png" }], apple: "/images/brand/getngo-apple-touch-icon.png" },
  manifest: "/manifest.webmanifest",
};
export const viewport: Viewport = { themeColor: "#3B0D5C", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <JsonLd data={[organizationLd, websiteLd]} />
        <CurrencyProvider>
          <ContactProvider>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
            <Header />
            <main id="main" className="pb-16 md:pb-0">{children}</main>
            <Footer />
            <BottomNav />
            <ContactWidget />
          </ContactProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
