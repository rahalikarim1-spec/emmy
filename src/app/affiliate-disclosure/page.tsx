import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
export const metadata = buildMetadata({ title: "Affiliate Disclosure", description: `How ${site.name} earns commission from partner bookings.`, path: "/affiliate-disclosure" });
export default function Page() {
  return (<LegalPage title="Affiliate Disclosure" path="/affiliate-disclosure">
<p>Some experiences are booked on partner websites. When you book through those links we may earn a commission at no additional cost to you. Affiliate relationships do not change how we describe experiences.</p>
  </LegalPage>);
}
