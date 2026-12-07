import type { Article } from "@/lib/types";
import { mediaUrl } from "./media";

// Editorial drafts. Facts are deliberately general; verify before launch.
export const articles: Article[] = [
  {
    id: "a1", slug: "best-things-to-do-in-bangkok", image: mediaUrl("article-bangkok-street-life"), title: "Best Things to Do in Bangkok",
    excerpt: "From river sunsets to sky-high viewpoints and hands-on cooking, here is how to shape a first Bangkok itinerary.", readMinutes: 6, publishedAt: "2026-11-01",
    destinationIds: ["bangkok"], categoryIds: ["dinner-cruises", "attractions", "food-and-dining"], productIds: ["p1", "p3", "p5", "p4"],
    sections: [
      { heading: "Start with the river", body: [
        "Bangkok grew along the Chao Phraya River, and seeing the city from the water is the easiest way to connect its temples, markets and skyline. An evening cruise is a relaxed way to do it after a day of sightseeing.",
        "If you want dinner included, compare the options on our Bangkok dinner cruises page.",
      ]},
      { heading: "Go high for the skyline", body: [
        "A viewpoint visit pairs well with a sunset slot: you see the city in daylight, then watch it light up. Observation decks usually need timed tickets, so check availability early.",
      ]},
      { heading: "Eat your way through the city", body: [
        "Thai food is best understood by cooking it. A half-day class combines a market introduction with a meal you prepare yourself, and works well on a rainy afternoon.",
      ]},
      { heading: "Day trips for families", body: [
        "If you are travelling with children, a safari-style park or a river cruise are two simple ways to break up temple visits.",
      ]},
    ],
    seo: { title: "Best Things to Do in Bangkok: First-Timer Guide", description: "A practical guide to the best things to do in Bangkok, from dinner cruises and viewpoints to cooking classes and family days out.", primaryKeyword: "things to do in bangkok", supportingKeywords: ["bangkok attractions", "bangkok sightseeing", "bangkok activities"] },
  },
  {
    id: "a2", slug: "how-to-choose-a-bangkok-dinner-cruise", image: mediaUrl("bangkok-dinner-cruise-gallery-1"), title: "How to Choose a Bangkok Dinner Cruise",
    excerpt: "Buffet or set menu, big boat or small? Five questions to ask before you book a Chao Phraya dinner cruise.", readMinutes: 5, publishedAt: "2026-11-05",
    destinationIds: ["bangkok"], categoryIds: ["dinner-cruises"], productIds: ["p1", "p2"],
    sections: [
      { heading: "1. Decide on the atmosphere", body: ["Larger cruisers often offer a buffet and entertainment. Smaller boats tend to feel quieter and more intimate. Neither is better; it depends on your group."]},
      { heading: "2. Check the route and timing", body: ["Ask which landmarks the route passes and what time it departs. A departure around sunset gives you daylight and city lights in one trip."]},
      { heading: "3. Understand what is included", body: ["Look at whether drinks, hotel transfer and pier fees are included. Compare the details on our Bangkok dinner cruise listings rather than the headline price alone."]},
      { heading: "4. Consider dietary needs", body: ["Buffets are flexible, but set menus may need advance notice for allergies and dietary requirements."]},
      { heading: "5. Confirm cancellation terms", body: ["Weather and operations can affect river trips. Confirm the cancellation and refund terms before you pay."]},
    ],
    seo: { title: "How to Choose a Bangkok Dinner Cruise (5 Tips)", description: "Compare Chao Phraya dinner cruises: boat style, route, menu, inclusions and cancellation terms to check before you book.", primaryKeyword: "best dinner cruise bangkok", supportingKeywords: ["chao phraya dinner cruise", "bangkok dinner cruise price"] },
  },
  {
    id: "a3", slug: "phuket-vs-krabi", image: mediaUrl("dest-krabi"), title: "Phuket vs Krabi: Which Destination Should You Visit?",
    excerpt: "Both sit on the Andaman Sea. Here is how they differ for beaches, island tours, nightlife and pace.", readMinutes: 7, publishedAt: "2026-11-10",
    destinationIds: ["phuket", "krabi"], categoryIds: ["island-tours", "private-tours"], productIds: ["p9", "p12", "p11", "p10"],
    sections: [
      { heading: "Choose Phuket if you want choice", body: ["Phuket has the widest range of hotels, restaurants and tours, from Phi Phi day trips to private yachts. It suits travellers who want options and an active evening scene."]},
      { heading: "Choose Krabi for scenery and a slower pace", body: ["Krabi is known for limestone cliffs and multi-island boat days. It tends to feel quieter and more nature-focused."]},
      { heading: "Can you do both?", body: ["Yes. The two are connected by road and boat, so many travellers split a trip between them. Plan at least two nights in each."]},
    ],
    seo: { title: "Phuket vs Krabi: Which Should You Visit?", description: "Phuket or Krabi? Compare beaches, island tours, nightlife and pace to decide where to base your Andaman Sea trip.", primaryKeyword: "phuket vs krabi", supportingKeywords: ["phuket island tours", "krabi island tours"] },
  },
  {
    id: "a4", slug: "best-island-tours-in-thailand", image: mediaUrl("article-island-tours"), title: "Best Island Tours in Thailand",
    excerpt: "A practical overview of the most popular island day trips, from Pattaya to Phuket and Krabi.", readMinutes: 6, publishedAt: "2026-11-15",
    destinationIds: ["pattaya", "phuket", "krabi"], categoryIds: ["island-tours"], productIds: ["p8", "p9", "p12"],
    sections: [
      { heading: "From Pattaya: Coral Island", body: ["The closest option to Bangkok, ideal when you want a simple beach day."]},
      { heading: "From Phuket: Phi Phi and Phang Nga Bay", body: ["Speedboat tours cover several stops in one day. Ask about the time on the water and which park fees are included."]},
      { heading: "From Krabi: multi-island tours", body: ["Longtail and speedboat tours visit a cluster of islands, lagoons and beaches in a single day."]},
      { heading: "Seasonality", body: ["Sea conditions vary by coast and month. Check the forecast and the operator's policy for weather cancellations."]},
    ],
    seo: { title: "Best Island Tours in Thailand: Where to Go", description: "Compare the best island tours in Thailand from Pattaya, Phuket and Krabi, with tips on timing, inclusions and sea conditions.", primaryKeyword: "best island tours in thailand", supportingKeywords: ["phuket island tours", "krabi 4 islands tour", "pattaya coral island tour"] },
  },
  {
    id: "a5", slug: "how-to-plan-your-first-thailand-trip", image: mediaUrl("article-first-trip"), title: "How to Plan Your First Thailand Trip",
    excerpt: "A simple framework for choosing destinations, timing your trip and mixing culture with beach days.", readMinutes: 8, publishedAt: "2026-11-20",
    destinationIds: ["bangkok", "phuket", "krabi", "hua-hin", "pattaya"], categoryIds: ["attractions", "island-tours", "food-and-dining"], productIds: ["p1", "p9", "p5"],
    sections: [
      { heading: "Pick a base for city culture", body: ["Most first trips start in Bangkok for temples, food and the river. Allow three to four nights."]},
      { heading: "Add a beach or island", body: ["Choose one coast rather than trying to see everything. Phuket and Krabi suit the Andaman Sea; Pattaya and Hua Hin are shorter trips from the capital."]},
      { heading: "Balance busy and slow days", body: ["Mix a major attraction day with a relaxing spa or beach day so you are not rushing."]},
      { heading: "Book the time-sensitive items first", body: ["Dinner cruises, observation decks and island tours are the experiences most likely to need advance planning."]},
    ],
    seo: { title: "How to Plan Your First Thailand Trip", description: "A step-by-step guide to planning your first Thailand trip: choosing destinations, timing, and which experiences to book in advance.", primaryKeyword: "how to plan a trip to thailand", supportingKeywords: ["things to do in thailand", "thailand tours"] },
  },
  {
    id: "a6", slug: "family-friendly-activities-in-bangkok", image: mediaUrl("article-family-bangkok"), title: "Family-Friendly Activities in Bangkok",
    excerpt: "Child-friendly ideas for Bangkok: animal parks, river cruises, cooking classes and viewpoints.", readMinutes: 5, publishedAt: "2026-11-25",
    destinationIds: ["bangkok"], categoryIds: ["attractions", "dinner-cruises", "tours-activities"], productIds: ["p4", "p2", "p3"],
    sections: [
      { heading: "Plan around heat and naps", body: ["Schedule outdoor activities for the morning and keep indoor or evening plans for the rest of the day."]},
      { heading: "Animal parks and attractions", body: ["Drive-through safari parks are easy with young children because you stay in the car for much of the visit."]},
      { heading: "Evenings on the river", body: ["A river dinner cruise is a gentle way to end a day. Check minimum ages and child pricing."]},
    ],
    seo: { title: "Family-Friendly Activities in Bangkok", description: "The best family-friendly activities in Bangkok, from safari parks to river cruises, with planning tips for travelling with children.", primaryKeyword: "family friendly activities bangkok", supportingKeywords: ["bangkok attractions", "bangkok activities"] },
  },
];
