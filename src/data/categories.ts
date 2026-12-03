import type { Category } from "@/lib/types";

export const categories: Category[] = [
  { id: "dinner-cruises", slug: "dinner-cruises", name: "Dinner Cruises", icon: "ship", image: "/images/scenes/cruise.svg",
    description: "Evening river cruises with dinner, views of illuminated temples and skyline." },
  { id: "attractions", slug: "attractions", name: "Attraction Tickets", icon: "ticket", image: "/images/scenes/skyline.svg",
    description: "Tickets for viewpoints, wildlife parks, theme parks and cultural landmarks." },
  { id: "island-tours", slug: "island-tours", name: "Island Tours", icon: "palmtree", image: "/images/scenes/island.svg",
    description: "Day trips by speedboat or longtail to Thailand's most beautiful islands." },
  { id: "private-tours", slug: "private-tours", name: "Private Tours", icon: "users", image: "/images/scenes/yacht.svg",
    description: "Private yachts and guided days built around your group." },
  { id: "spa-and-wellness", slug: "spa-and-wellness", name: "Spa & Wellness", icon: "flower", image: "/images/scenes/spa.svg",
    description: "Traditional Thai massage, spa packages and relaxation." },
  { id: "food-and-dining", slug: "food-and-dining", name: "Food & Dining", icon: "utensils", image: "/images/scenes/cooking.svg",
    description: "Cooking classes, food tours and memorable dining experiences." },
  { id: "tours-activities", slug: "tours-activities", name: "Tours & Activities", icon: "compass", image: "/images/scenes/elephant.svg",
    description: "Guided tours, wildlife encounters and active days out." },
  { id: "events-and-shows", slug: "events-and-shows", name: "Events & Shows", icon: "calendar", image: "/images/scenes/skyline.svg",
    description: "Cabaret, cultural performances and seasonal events." },
  { id: "airport-transfers", slug: "airport-transfers", name: "Airport Transfers", icon: "car", image: "/images/scenes/skyline.svg",
    description: "Private and shared transfers between airports and hotels." },
  { id: "accommodation", slug: "accommodation", name: "Accommodation", icon: "bed", image: "/images/scenes/beach.svg",
    description: "Hotels and resorts across Thailand's top destinations." },
];

/** Experience-type facets used by the search panel. */
export const experienceTypes = [
  { id: "family-friendly", name: "Family-friendly" },
  { id: "private", name: "Private" },
  { id: "small-group", name: "Group / shared" },
  { id: "half-day", name: "Half day" },
  { id: "full-day", name: "Full day" },
  { id: "evening", name: "Evening" },
  { id: "cultural", name: "Culture & food" },
  { id: "tickets", name: "Ticket only" },
];

/** Category segments allowed in /{destination}/{segment}. Maps URL segment -> category id. */
export const segmentToCategory: Record<string, string> = {
  "dinner-cruises": "dinner-cruises",
  attractions: "attractions",
  "island-tours": "island-tours",
  "private-tours": "private-tours",
  "spa-and-wellness": "spa-and-wellness",
  "food-and-dining": "food-and-dining",
  tours: "tours-activities",
  activities: "tours-activities",
};

/** The destination/category landing pages we plan to publish (from the route plan). */
export const landingPlan: Record<string, string[]> = {
  bangkok: ["dinner-cruises", "attractions", "tours", "food-and-dining", "spa-and-wellness"],
  pattaya: ["attractions", "island-tours", "activities"],
  phuket: ["island-tours", "activities", "private-tours"],
  krabi: ["island-tours", "activities"],
  "hua-hin": ["activities"],
};
