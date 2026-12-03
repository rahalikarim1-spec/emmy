import type { TourismProduct } from "@/lib/types";

// DEMO DATA: prices, durations and operators are placeholders, not supplier-verified.
export const products: TourismProduct[] = [
  {
    "id": "p1",
    "sku": "BKK-CRU-001",
    "slug": "bangkok-dinner-cruise",
    "name": "Bangkok Dinner Cruise",
    "destinationId": "bangkok",
    "categoryIds": [
      "dinner-cruises"
    ],
    "supplierId": "sup-demo-1",
    "description": "Board a river cruiser at sunset and glide past Bangkok's riverside landmarks while dinner is served. The route typically passes Wat Arun and the old city skyline as the lights come on. This is a demo listing: the itinerary, menu and operator will be confirmed before launch.",
    "shortDescription": "An evening on the Chao Phraya River with dinner and views of illuminated Wat Arun and the Grand Palace area.",
    "highlights": [
      "Sunset and evening views of Wat Arun",
      "Dinner served on board",
      "Live entertainment on selected departures",
      "Hotel transfer options available on request"
    ],
    "images": [
      "/images/scenes/bangkok-sunset.svg",
      "/images/scenes/cruise.svg",
      "/images/scenes/dest-bangkok.svg"
    ],
    "durationMinutes": 150,
    "priceTHB": 1590,
    "childPriceTHB": 1190,
    "supplierCostTHB": 1180,
    "currency": "THB",
    "bookingMode": "direct",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Riverside pier in central Bangkok (exact pier confirmed in booking confirmation).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Dinner buffet or set menu",
      "Welcome drink",
      "Boat cruise"
    ],
    "exclusions": [
      "Hotel pick-up unless selected",
      "Additional drinks",
      "Gratuities"
    ],
    "experienceTypes": [
      "evening",
      "small-group",
      "family-friendly"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Bangkok Dinner Cruise on the Chao Phraya",
      "description": "Compare a Bangkok dinner cruise on the Chao Phraya River: evening views of Wat Arun, dinner on board and flexible booking assistance.",
      "primaryKeyword": "bangkok dinner cruise",
      "supportingKeywords": [
        "best dinner cruise bangkok",
        "chao phraya dinner cruise",
        "bangkok dinner cruise price"
      ]
    }
  },
  {
    "id": "p2",
    "sku": "BKK-CRU-002",
    "slug": "chao-phraya-princess-cruise",
    "name": "Chao Phraya Princess Cruise",
    "destinationId": "bangkok",
    "categoryIds": [
      "dinner-cruises"
    ],
    "supplierId": "sup-demo-1",
    "description": "A traditional-style dinner cruise on the Chao Phraya with an international buffet. Ideal for a first evening in Bangkok. Demo listing for design and workflow testing.",
    "shortDescription": "A classic riverboat dinner cruise past Bangkok's temples and bridges with a relaxed evening pace.",
    "highlights": [
      "Riverboat dinner cruise",
      "Views of Rama VIII Bridge and the old city",
      "Buffet with Thai and international dishes"
    ],
    "images": [
      "/images/scenes/cruise.svg",
      "/images/scenes/bangkok-sunset.svg",
      "/images/scenes/dest-bangkok.svg"
    ],
    "durationMinutes": 120,
    "priceTHB": 1290,
    "childPriceTHB": 990,
    "supplierCostTHB": 950,
    "currency": "THB",
    "bookingMode": "direct",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Riverside pier in Bangkok (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Buffet dinner",
      "Boat cruise"
    ],
    "exclusions": [
      "Drinks",
      "Hotel transfer"
    ],
    "experienceTypes": [
      "evening",
      "small-group",
      "family-friendly"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Chao Phraya Princess Cruise: Bangkok Dinner Cruise",
      "description": "Details for the Chao Phraya Princess dinner cruise in Bangkok: route highlights, what's included and how to request availability.",
      "primaryKeyword": "chao phraya dinner cruise",
      "supportingKeywords": [
        "bangkok river cruise",
        "bangkok dinner cruise price"
      ]
    }
  },
  {
    "id": "p3",
    "sku": "BKK-ATT-001",
    "slug": "mahanakhon-skywalk-tickets",
    "name": "Mahanakhon Skywalk Tickets",
    "destinationId": "bangkok",
    "categoryIds": [
      "attractions"
    ],
    "supplierId": "sup-demo-1",
    "description": "Ride up to the observation deck of one of Bangkok's tallest buildings for 360-degree city views. Sunset slots are popular. Demo listing.",
    "shortDescription": "Admission to Bangkok's observation deck with a glass-floor viewing area high above the city.",
    "highlights": [
      "Indoor and rooftop viewing areas",
      "Glass-floor experience",
      "360-degree skyline views"
    ],
    "images": [
      "/images/scenes/skyline.svg",
      "/images/scenes/bangkok-sunset.svg",
      "/images/scenes/dest-bangkok.svg"
    ],
    "durationMinutes": 90,
    "priceTHB": 990,
    "childPriceTHB": 790,
    "supplierCostTHB": 760,
    "currency": "THB",
    "bookingMode": "affiliate",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Ticket desk at the tower base (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Entry ticket"
    ],
    "exclusions": [
      "Food and drinks",
      "Transport"
    ],
    "experienceTypes": [
      "tickets",
      "family-friendly"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Mahanakhon Skywalk Tickets in Bangkok",
      "description": "Plan your visit to the Mahanakhon Skywalk in Bangkok: what to expect, typical visit length and how to check ticket availability.",
      "primaryKeyword": "mahanakhon skywalk tickets",
      "supportingKeywords": [
        "bangkok attractions",
        "bangkok sightseeing"
      ]
    }
  },
  {
    "id": "p4",
    "sku": "BKK-ATT-002",
    "slug": "safari-world-bangkok",
    "name": "Safari World Bangkok",
    "destinationId": "bangkok",
    "categoryIds": [
      "attractions",
      "tours-activities"
    ],
    "supplierId": "sup-demo-1",
    "description": "A full-day family attraction combining a drive-through safari and a marine park with animal shows. Demo listing.",
    "shortDescription": "A drive-through safari park and marine park on the edge of Bangkok, popular with families.",
    "highlights": [
      "Drive-through safari",
      "Marine park shows",
      "Good fit for families"
    ],
    "images": [
      "/images/scenes/elephant.svg",
      "/images/scenes/dest-bangkok.svg",
      "/images/scenes/skyline.svg"
    ],
    "durationMinutes": 360,
    "priceTHB": 1450,
    "childPriceTHB": 1250,
    "supplierCostTHB": 1100,
    "currency": "THB",
    "bookingMode": "affiliate",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Park entrance, or hotel pick-up where offered (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Park admission"
    ],
    "exclusions": [
      "Meals",
      "Optional extras"
    ],
    "experienceTypes": [
      "family-friendly",
      "tickets",
      "full-day"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Safari World Bangkok Tickets and Visitor Guide",
      "description": "Everything to know before booking Safari World Bangkok tickets: what's included, how long to allow and family tips.",
      "primaryKeyword": "safari world bangkok tickets",
      "supportingKeywords": [
        "bangkok attractions",
        "family activities bangkok"
      ]
    }
  },
  {
    "id": "p5",
    "sku": "BKK-FOD-001",
    "slug": "bangkok-cooking-class",
    "name": "Bangkok Cooking Class",
    "destinationId": "bangkok",
    "categoryIds": [
      "food-and-dining",
      "tours-activities"
    ],
    "supplierId": "sup-demo-1",
    "description": "Learn to cook classic Thai dishes with an instructor, starting with an optional market walk to understand the ingredients. Demo listing.",
    "shortDescription": "A hands-on Thai cooking class with a market visit and a shared meal of your own dishes.",
    "highlights": [
      "Hands-on cooking",
      "Ingredient and market introduction",
      "Eat what you cook"
    ],
    "images": [
      "/images/scenes/cooking.svg",
      "/images/scenes/dest-bangkok.svg",
      "/images/scenes/guide-food.svg"
    ],
    "durationMinutes": 210,
    "priceTHB": 1350,
    "supplierCostTHB": 980,
    "currency": "THB",
    "bookingMode": "on-request",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Cooking school location in Bangkok (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Ingredients",
      "Recipe notes",
      "Meal"
    ],
    "exclusions": [
      "Hotel transfer",
      "Drinks"
    ],
    "experienceTypes": [
      "cultural",
      "small-group",
      "half-day"
    ],
    "featured": false,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Bangkok Cooking Class: Learn Thai Cuisine",
      "description": "Book a Bangkok cooking class: hands-on Thai dishes, market introduction and a shared meal. Send an inquiry to check dates.",
      "primaryKeyword": "bangkok cooking class",
      "supportingKeywords": [
        "bangkok food tour",
        "thai cooking class"
      ]
    }
  },
  {
    "id": "p6",
    "sku": "BKK-SPA-001",
    "slug": "bangkok-thai-massage-spa-package",
    "name": "Bangkok Thai Massage & Spa Package",
    "destinationId": "bangkok",
    "categoryIds": [
      "spa-and-wellness"
    ],
    "supplierId": "sup-demo-1",
    "description": "A relaxing spa session featuring traditional Thai massage techniques. Demo listing created to exercise the Spa & Wellness category.",
    "shortDescription": "A traditional Thai massage and spa session to reset after a day of sightseeing.",
    "highlights": [
      "Traditional Thai massage",
      "Relaxing treatment rooms",
      "Flexible time slots"
    ],
    "images": [
      "/images/scenes/spa.svg",
      "/images/scenes/guide-spa.svg",
      "/images/scenes/dest-bangkok.svg"
    ],
    "durationMinutes": 120,
    "priceTHB": 1200,
    "supplierCostTHB": 800,
    "currency": "THB",
    "bookingMode": "on-request",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Spa location in Bangkok (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Treatment",
      "Herbal tea"
    ],
    "exclusions": [
      "Hotel transfer",
      "Gratuities"
    ],
    "experienceTypes": [
      "half-day",
      "private"
    ],
    "featured": false,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Thai Massage & Spa Packages in Bangkok",
      "description": "Explore Thai massage and spa packages in Bangkok, with typical session lengths and how to request a booking.",
      "primaryKeyword": "bangkok spa",
      "supportingKeywords": [
        "thai massage bangkok",
        "spa and wellness bangkok"
      ]
    }
  },
  {
    "id": "p7",
    "sku": "PTY-ATT-001",
    "slug": "sanctuary-of-truth-tickets",
    "name": "Sanctuary of Truth Tickets",
    "destinationId": "pattaya",
    "categoryIds": [
      "attractions",
      "tours-activities"
    ],
    "supplierId": "sup-demo-1",
    "description": "A large hand-carved wooden temple complex on the Pattaya shoreline. Allow time to explore the carvings and any scheduled cultural performances. Demo listing.",
    "shortDescription": "Entry to the monumental all-wood temple on the Pattaya coast, with carved details and cultural shows.",
    "highlights": [
      "All-wood carved architecture",
      "Seaside setting",
      "Cultural performances on selected days"
    ],
    "images": [
      "/images/scenes/sanctuary.svg",
      "/images/scenes/dest-pattaya.svg",
      "/images/scenes/guide-culture.svg"
    ],
    "durationMinutes": 150,
    "priceTHB": 550,
    "childPriceTHB": 275,
    "supplierCostTHB": 400,
    "currency": "THB",
    "bookingMode": "affiliate",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Main entrance of the Sanctuary of Truth.",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Entry ticket"
    ],
    "exclusions": [
      "Guide",
      "Transport",
      "Optional activities"
    ],
    "experienceTypes": [
      "tickets",
      "cultural",
      "family-friendly"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Sanctuary of Truth Tickets in Pattaya",
      "description": "Planning to visit the Sanctuary of Truth in Pattaya? See what to expect, how long to allow and how to check ticket availability.",
      "primaryKeyword": "sanctuary of truth tickets",
      "supportingKeywords": [
        "pattaya attractions",
        "things to do in pattaya"
      ]
    }
  },
  {
    "id": "p8",
    "sku": "PTY-ISL-001",
    "slug": "pattaya-coral-island-tour",
    "name": "Pattaya Coral Island Tour",
    "destinationId": "pattaya",
    "categoryIds": [
      "island-tours"
    ],
    "supplierId": "sup-demo-1",
    "description": "Cross the bay by speedboat to Coral Island for clear water, beach time and optional water sports. Demo listing.",
    "shortDescription": "A boat trip from Pattaya to Koh Larn (Coral Island) with beach time and optional water activities.",
    "highlights": [
      "Speedboat transfer",
      "Beach time on Coral Island",
      "Optional water activities"
    ],
    "images": [
      "/images/scenes/beach.svg",
      "/images/scenes/dest-pattaya.svg",
      "/images/scenes/island.svg"
    ],
    "durationMinutes": 420,
    "priceTHB": 1100,
    "childPriceTHB": 900,
    "supplierCostTHB": 780,
    "currency": "THB",
    "bookingMode": "on-request",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Pattaya pier (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Boat transfers",
      "Beach access"
    ],
    "exclusions": [
      "Lunch",
      "Water-sports fees",
      "Hotel pick-up"
    ],
    "experienceTypes": [
      "full-day",
      "small-group",
      "family-friendly"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Pattaya Coral Island Tour: Day Trip by Boat",
      "description": "Compare the Pattaya Coral Island tour: typical timings, what's included and how to send a booking inquiry.",
      "primaryKeyword": "pattaya coral island tour",
      "supportingKeywords": [
        "pattaya tours",
        "pattaya activities"
      ]
    }
  },
  {
    "id": "p9",
    "sku": "HKT-ISL-001",
    "slug": "phi-phi-island-tour",
    "name": "Phi Phi Island Tour",
    "destinationId": "phuket",
    "categoryIds": [
      "island-tours"
    ],
    "supplierId": "sup-demo-1",
    "description": "Visit the Phi Phi Islands on a day tour from Phuket, with snorkelling and beach stops in turquoise water. Demo listing; routes depend on season and conditions.",
    "shortDescription": "A full-day speedboat trip from Phuket to the Phi Phi Islands with snorkelling stops.",
    "highlights": [
      "Speedboat island-hopping",
      "Snorkelling stops",
      "Scenic limestone cliffs"
    ],
    "images": [
      "/images/scenes/island.svg",
      "/images/scenes/dest-phuket.svg",
      "/images/scenes/beach.svg"
    ],
    "durationMinutes": 540,
    "priceTHB": 2190,
    "childPriceTHB": 1790,
    "supplierCostTHB": 1600,
    "currency": "THB",
    "bookingMode": "on-request",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Phuket pier or hotel pick-up (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Boat transfers",
      "Snorkelling gear",
      "Lunch"
    ],
    "exclusions": [
      "National park fees if applicable",
      "Gratuities"
    ],
    "experienceTypes": [
      "full-day",
      "small-group",
      "family-friendly"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Phi Phi Island Tour from Phuket",
      "description": "Planning a Phi Phi island tour from Phuket? See typical itinerary, inclusions and how to request availability.",
      "primaryKeyword": "phi phi island tour from phuket",
      "supportingKeywords": [
        "phuket island tours",
        "things to do in phuket",
        "james bond island tour"
      ]
    }
  },
  {
    "id": "p10",
    "sku": "HKT-ACT-001",
    "slug": "phuket-elephant-sanctuary",
    "name": "Phuket Elephant Sanctuary",
    "destinationId": "phuket",
    "categoryIds": [
      "tours-activities"
    ],
    "supplierId": "sup-demo-1",
    "description": "Spend a few hours observing and learning about elephants in a setting that prioritises their welfare, with no riding. Demo listing; welfare standards must be verified with each operator before launch.",
    "shortDescription": "A responsible, observation-focused visit to an elephant sanctuary in Phuket's green hills.",
    "highlights": [
      "No riding",
      "Observation and feeding by guides",
      "Local interpretation"
    ],
    "images": [
      "/images/scenes/elephant.svg",
      "/images/scenes/dest-phuket.svg",
      "/images/scenes/island.svg"
    ],
    "durationMinutes": 240,
    "priceTHB": 1890,
    "childPriceTHB": 1490,
    "supplierCostTHB": 1400,
    "currency": "THB",
    "bookingMode": "on-request",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Sanctuary visitor centre or hotel pick-up (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Entry",
      "Guide",
      "Light meal"
    ],
    "exclusions": [
      "Hotel transfer unless listed",
      "Gratuities"
    ],
    "experienceTypes": [
      "half-day",
      "family-friendly",
      "small-group"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Phuket Elephant Sanctuary Visit",
      "description": "Learn what to expect from an ethical Phuket elephant sanctuary visit and send an inquiry to check available dates.",
      "primaryKeyword": "phuket elephant sanctuary",
      "supportingKeywords": [
        "phuket activities",
        "things to do in phuket"
      ]
    }
  },
  {
    "id": "p11",
    "sku": "HKT-PRV-001",
    "slug": "phuket-private-yacht-charter",
    "name": "Phuket Private Yacht Charter",
    "destinationId": "phuket",
    "categoryIds": [
      "private-tours",
      "island-tours"
    ],
    "supplierId": "sup-demo-1",
    "description": "Charter a yacht for a private day on the Andaman Sea with flexible stops. Pricing is per group in reality; this demo uses a per-person starting price for catalogue testing.",
    "shortDescription": "A private yacht day around Phuket's islands, tailored to your group.",
    "highlights": [
      "Private group experience",
      "Flexible itinerary",
      "Swimming and snorkelling stops"
    ],
    "images": [
      "/images/scenes/yacht.svg",
      "/images/scenes/dest-phuket.svg",
      "/images/scenes/island.svg"
    ],
    "durationMinutes": 480,
    "priceTHB": 6500,
    "supplierCostTHB": 5200,
    "currency": "THB",
    "bookingMode": "on-request",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Marina in Phuket (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Yacht and crew",
      "Fuel"
    ],
    "exclusions": [
      "Food and drinks unless selected",
      "Marine park fees"
    ],
    "experienceTypes": [
      "private",
      "full-day"
    ],
    "featured": false,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Phuket Yacht Charter: Private Island Days",
      "description": "Explore a private Phuket yacht charter: flexible itineraries, what's usually included and how to request a quote.",
      "primaryKeyword": "phuket yacht charter",
      "supportingKeywords": [
        "phuket private tours",
        "phuket island tours"
      ]
    }
  },
  {
    "id": "p12",
    "sku": "KRB-ISL-001",
    "slug": "krabi-4-islands-tour",
    "name": "Krabi 4 Islands Tour",
    "destinationId": "krabi",
    "categoryIds": [
      "island-tours"
    ],
    "supplierId": "sup-demo-1",
    "description": "Visit a set of islands and lagoons off Krabi's coast with swim and snorkel stops. Exact stops vary by day and conditions. Demo listing.",
    "shortDescription": "A longtail and speedboat day trip to four of Krabi's best-known islands and beaches.",
    "highlights": [
      "Four island stops",
      "Longtail boat experience",
      "Snorkelling and beach time"
    ],
    "images": [
      "/images/scenes/island.svg",
      "/images/scenes/dest-krabi.svg",
      "/images/scenes/beach.svg"
    ],
    "durationMinutes": 480,
    "priceTHB": 1290,
    "childPriceTHB": 1090,
    "supplierCostTHB": 900,
    "currency": "THB",
    "bookingMode": "on-request",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Ao Nang pier or hotel pick-up (confirmed after booking).",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Boat transfers",
      "Snorkelling gear",
      "Lunch"
    ],
    "exclusions": [
      "National park fees if applicable",
      "Gratuities"
    ],
    "experienceTypes": [
      "full-day",
      "small-group",
      "family-friendly"
    ],
    "featured": true,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Krabi 4 Islands Tour by Longtail Boat",
      "description": "See what a Krabi 4 Islands tour includes, typical stops and how to check availability for your dates.",
      "primaryKeyword": "krabi 4 islands tour",
      "supportingKeywords": [
        "krabi island tours",
        "krabi activities",
        "krabi 7 islands tour"
      ]
    }
  },
  {
    "id": "p13",
    "sku": "HHQ-ACT-001",
    "slug": "hua-hin-water-park-tickets",
    "name": "Hua Hin Water Park Tickets",
    "destinationId": "hua-hin",
    "categoryIds": [
      "attractions",
      "tours-activities"
    ],
    "supplierId": "sup-demo-1",
    "description": "A fun day out for families with slides and pools. Demo listing: the operator and facilities will be confirmed before launch.",
    "shortDescription": "Day-pass admission to a family water park near Hua Hin with slides, pools and a lazy river.",
    "highlights": [
      "Slides and wave pool",
      "Family-friendly",
      "Easy day trip from the town centre"
    ],
    "images": [
      "/images/scenes/waterpark.svg",
      "/images/scenes/dest-hua-hin.svg",
      "/images/scenes/beach.svg"
    ],
    "durationMinutes": 360,
    "priceTHB": 890,
    "childPriceTHB": 690,
    "supplierCostTHB": 600,
    "currency": "THB",
    "bookingMode": "affiliate",
    "cancellationPolicy": "Demo policy text. Final cancellation terms will be confirmed per supplier before launch.",
    "meetingPoint": "Park entrance.",
    "importantInfo": [
      "Prices and availability shown are demo data and are not bookable.",
      "Please confirm timings, pick-up and inclusions with our team before travelling."
    ],
    "inclusions": [
      "Day-pass admission"
    ],
    "exclusions": [
      "Food and drinks",
      "Transport",
      "Locker rental"
    ],
    "experienceTypes": [
      "family-friendly",
      "tickets",
      "full-day"
    ],
    "featured": false,
    "status": "active",
    "isDemo": true,
    "seo": {
      "title": "Hua Hin Water Park Tickets and Family Guide",
      "description": "Compare Hua Hin water park tickets: what's included, what to bring and tips for a family day out.",
      "primaryKeyword": "hua hin water parks",
      "supportingKeywords": [
        "hua hin activities",
        "things to do in hua hin"
      ]
    }
  }
];
