import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
export const metadata = buildMetadata({ title: "Cancellation and Refund Policy", description: `How cancellations and refunds work for experiences booked with ${site.name}.`, path: "/refund-policy" });
export default function Page() {
  return (<LegalPage title="Cancellation and Refund Policy" path="/refund-policy">
<p>Each experience has its own cancellation terms shown on its page. Weather or safety cancellations by the operator are handled according to the supplier policy.</p><p>Final sections to complete: refund timelines, supplier terms, no-show rules, payment-provider fees.</p>
  </LegalPage>);
}
