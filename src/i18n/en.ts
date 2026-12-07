// Phase 1 is English only. Add `th.ts`, `fr.ts`... with the same shape and register them in
// `index.ts` when multilingual launch is approved. No duplicate English paths are generated.
export const en = {
  nav: {
    destinations: "Destinations",
    travelGuide: "Travel Guide",
    contact: "Contact",
    myBookings: "My Bookings",
    bookNow: "Book Now",
    search: "Search",
  },
  hero: {
    h1a: "Discover the Best Things to Do in",
    h1b: "Thailand",
    description:
      "From Bangkok dinner cruises to tropical island escapes, discover and plan unforgettable experiences across Thailand.",
    primary: "Explore experiences",
    secondary: "Explore destinations",
  },
  search: {
    destination: "Destination",
    category: "Activity category",
    type: "Experience type",
    submit: "Search experiences",
    allDestinations: "All destinations",
    allCategories: "All categories",
    allTypes: "All experiences",
  },
  cta: { viewDetails: "View Details", checkAvailability: "Check Availability" },
};
export type Dictionary = typeof en;
