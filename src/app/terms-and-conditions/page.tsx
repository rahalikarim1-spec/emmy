import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
export const metadata = buildMetadata({ title: "Terms and Conditions", description: `Terms for using the ${site.name} website and booking services.`, path: "/terms-and-conditions" });
export default function Page() {
  return (<LegalPage title="Terms and Conditions" path="/terms-and-conditions">
<p>Experiences are delivered by independent suppliers. Prices, availability and itineraries can change and are confirmed at booking.</p><p>Final sections to complete: contracting entity, booking process, pricing, liability, force majeure, governing law.</p>
  </LegalPage>);
}
