import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { MyBookingsList } from "@/components/MyBookingsList";
export const metadata = buildMetadata({ title: "My Bookings", description: "Your demo bookings and inquiries.", path: "/my-bookings", noindex: true });
export default function Page() {
  return (<><PageHero crumbs={[{ name: "My Bookings", path: "/my-bookings" }]} title="My Bookings" intro="Account sign-in is not enabled in the prototype. Items are stored in this browser only." /><section className="container-x section"><MyBookingsList /></section></>);
}
