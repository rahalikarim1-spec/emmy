import type { Destination } from "@/lib/types";
import { mediaUrl } from "./media";

export const destinations: Destination[] = [
  {
    id: "bangkok", slug: "bangkok", image: mediaUrl("dest-bangkok"), name: "Bangkok",
    tagline: "Temples, river life and a world-class food scene",
    description: "Thailand's capital pairs golden temples and Chao Phraya river cruises with sky-high viewpoints, street food and big-city nightlife.", nearby: ["pattaya", "hua-hin"],
    seasonNote: "Bangkok is a year-round city. The cooler, drier months are generally the most comfortable for walking tours.",
  },
  {
    id: "pattaya", slug: "pattaya", image: mediaUrl("dest-pattaya"), name: "Pattaya",
    tagline: "Beach days, island hops and big attractions",
    description: "A coastal resort city within easy reach of Bangkok, known for Coral Island boat trips, the Sanctuary of Truth and family attractions.", nearby: ["bangkok", "hua-hin"],
    seasonNote: "Sea conditions are usually calmest in the dry season, which suits island and speedboat trips.",
  },
  {
    id: "phuket", slug: "phuket", image: mediaUrl("dest-phuket"), name: "Phuket",
    tagline: "Andaman islands, yachts and ethical wildlife encounters",
    description: "Thailand's largest island is a base for Phi Phi and Phang Nga Bay trips, private yacht days and responsible elephant experiences.", nearby: ["krabi"],
    seasonNote: "Andaman sea tours are most reliable in the dry season; some routes can be restricted in the monsoon months.",
  },
  {
    id: "krabi", slug: "krabi", image: mediaUrl("dest-krabi"), name: "Krabi",
    tagline: "Limestone cliffs, emerald water and island-hopping",
    description: "Dramatic karst scenery, longtail boats and beaches make Krabi a favourite for multi-island day tours and outdoor adventure.", nearby: ["phuket"],
    seasonNote: "Island tours run mainly in the dry season; check conditions before booking in the rainy months.",
  },
  {
    id: "hua-hin", slug: "hua-hin", image: mediaUrl("dest-hua-hin"), name: "Hua Hin",
    tagline: "A relaxed seaside escape close to Bangkok",
    description: "A traditional beach town with night markets, golf, family water parks and a slower pace than Thailand's bigger resorts.", nearby: ["bangkok", "pattaya"],
    seasonNote: "Pleasant for short breaks in the cooler months; plan water-park days for hotter, sunnier weather.",
  },
];
