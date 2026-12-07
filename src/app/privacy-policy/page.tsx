import { site } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/LegalPage";
export const metadata = buildMetadata({ title: "Privacy Policy", description: `How ${site.name} will handle personal data collected through enquiries and bookings.`, path: "/privacy-policy" });
export default function Page() {
  return (<LegalPage title="Privacy Policy" path="/privacy-policy">
<p>We collect only the information needed to answer enquiries and arrange bookings, such as your name, email and trip details. We never store raw card details; payments will use a hosted payment provider.</p><p>Final sections to complete: legal entity, data controller contact, retention periods, processors, cookies and analytics, and user rights.</p>
  </LegalPage>);
}
