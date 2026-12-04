// Production photography requirements. Every image is currently a generated SVG PLACEHOLDER.
// licence is intentionally "NOT SOURCED": never fill this in unless a licence/permission exists.
export interface ImageSpec {
  id: string;
  placeholder: string; // current file in /public
  targetFile: string; // where the final optimised photo should be placed
  width: number;
  height: number;
  alt: string;
  usage: string;
  notes: string;
}
export const licence = "NOT SOURCED (do not publish until a licence or written permission is recorded)";

export const imageManifest: ImageSpec[] = [
  { id: "hero-wat-arun", placeholder: "/images/scenes/hero-wat-arun.svg", targetFile: "/images/photos/hero-wat-arun.jpg", width: 2400, height: 1350, alt: "Wat Arun temple glowing at sunset across the Chao Phraya River with a dinner cruise boat in the foreground", usage: "Homepage hero (LCP image)", notes: "IMPLEMENTED with an owner-supplied image: /images/hero/thailand-hero-desktop.webp (1672×941) and thailand-hero-mobile.webp (753×941 crop of the same file). Provenance/licence NOT recorded: owner must confirm the image is cleared for commercial use before launch." },
  { id: "dest-bangkok", placeholder: "/images/scenes/dest-bangkok.svg", targetFile: "/images/photos/dest-bangkok.jpg", width: 1200, height: 1600, alt: "Bangkok skyline and temples along the Chao Phraya River at dusk", usage: "Destination card (3:4) and Bangkok page hero", notes: "Portrait crop must work at 62% viewport width on mobile." },
  { id: "dest-pattaya", placeholder: "/images/scenes/dest-pattaya.svg", targetFile: "/images/photos/dest-pattaya.jpg", width: 1200, height: 1600, alt: "Pattaya coastline with clear water and boats near the beach", usage: "Destination card, Pattaya hero", notes: "Daylight, blue water." },
  { id: "dest-phuket", placeholder: "/images/scenes/dest-phuket.svg", targetFile: "/images/photos/dest-phuket.jpg", width: 1200, height: 1600, alt: "Tropical islands and turquoise sea near Phuket with a longtail boat", usage: "Destination card, Phuket hero, final CTA background", notes: "Also used darkened behind text; avoid busy detail." },
  { id: "dest-krabi", placeholder: "/images/scenes/dest-krabi.svg", targetFile: "/images/photos/dest-krabi.jpg", width: 1200, height: 1600, alt: "Limestone cliffs rising from emerald water in Krabi", usage: "Destination card, Krabi hero", notes: "Distinct from Phuket image." },
  { id: "dest-hua-hin", placeholder: "/images/scenes/dest-hua-hin.svg", targetFile: "/images/photos/dest-hua-hin.jpg", width: 1200, height: 1600, alt: "Hua Hin beach at sunrise with fishing boats", usage: "Destination card, Hua Hin hero", notes: "" },
  { id: "cruise", placeholder: "/images/scenes/cruise.svg", targetFile: "/images/photos/dinner-cruise.jpg", width: 1600, height: 1200, alt: "Illuminated dinner cruise boat on the Chao Phraya River at night", usage: "Dinner cruise product cards/galleries, category hero", notes: "Must show the real boat if used for a specific operator listing." },
  { id: "skyline", placeholder: "/images/scenes/skyline.svg", targetFile: "/images/photos/bangkok-skyline.jpg", width: 1600, height: 1200, alt: "Bangkok skyline and observation tower at dusk", usage: "Attraction tickets (Skywalk), category hero", notes: "Do not use a branded building photo without permission." },
  { id: "attractions", placeholder: "/images/scenes/sanctuary.svg", targetFile: "/images/photos/attraction-tickets.jpg", width: 1600, height: 1200, alt: "Visitors at a major Thai attraction", usage: "Attraction Tickets category card/hero", notes: "People-friendly, daytime." },
  { id: "island", placeholder: "/images/scenes/island.svg", targetFile: "/images/photos/island-tour.jpg", width: 1600, height: 1200, alt: "Speedboat among limestone islands in turquoise water", usage: "Island tour products and category", notes: "" },
  { id: "spa", placeholder: "/images/scenes/spa.svg", targetFile: "/images/photos/spa-wellness.jpg", width: 1600, height: 1200, alt: "Traditional Thai spa treatment room with flowers and warm light", usage: "Spa & Wellness category/products", notes: "Respectful, no identifiable guests without release." },
  { id: "culture", placeholder: "/images/scenes/guide-culture.svg", targetFile: "/images/photos/thai-culture.jpg", width: 1600, height: 1000, alt: "Ornate Thai temple architecture with carved gold details", usage: "Discover Thailand tile, culture articles", notes: "" },
  { id: "food", placeholder: "/images/scenes/cooking.svg", targetFile: "/images/photos/thai-food.jpg", width: 1600, height: 1200, alt: "Fresh Thai dishes prepared in a cooking class", usage: "Food & Dining category, cooking class", notes: "" },
  { id: "elephant", placeholder: "/images/scenes/elephant.svg", targetFile: "/images/photos/elephant-sanctuary.jpg", width: 1600, height: 1200, alt: "Elephants roaming freely at a sanctuary", usage: "Wildlife products", notes: "Only show welfare-friendly settings (no riding)." },
];
