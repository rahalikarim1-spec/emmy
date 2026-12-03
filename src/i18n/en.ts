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
      "Discover extraordinary experiences, from Bangkok dinner cruises to tropical island adventures. Explore, compare, and plan your perfect Thai trip.",
    primary: "Explore Activities",
    secondary: "View Destinations",
  },
  search: {
    destination: "Destination",
    category: "Activity category",
    type: "Experience type",
    submit: "Search Activities",
    allDestinations: "All destinations",
    allCategories: "All categories",
    allTypes: "All experiences",
  },
  cta: { viewDetails: "View Details", checkAvailability: "Check Availability" },
};
export type Dictionary = typeof en;
