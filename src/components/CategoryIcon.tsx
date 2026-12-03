import { Bed, Calendar, Car, Compass, Flower2, Ship, Ticket, TreePalm, Users, Utensils, type LucideProps } from "lucide-react";

const map = { ship: Ship, ticket: Ticket, palmtree: TreePalm, users: Users, flower: Flower2, utensils: Utensils, compass: Compass, calendar: Calendar, car: Car, bed: Bed };
export function CategoryIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = map[name as keyof typeof map] ?? Compass;
  return <Icon {...props} />;
}
