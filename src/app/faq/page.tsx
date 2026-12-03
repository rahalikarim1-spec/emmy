import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";

export const metadata = buildMetadata({ title: "FAQs and Booking Help", description: "Answers about booking Thailand experiences, availability, cancellations and contacting our team.", path: "/faq" });

const faqs = [
  { q: "How do I book an experience?", a: "Open an experience, choose a date and number of travellers, then continue. Depending on the experience this is a direct booking, a booking inquiry, or a link to a partner site." },
  { q: "Are the prices final?", a: "In this prototype, prices are demo data. In production, the price shown is confirmed before you pay." },
  { q: "Can I cancel or change a booking?", a: "Each experience lists its own cancellation terms. See our cancellation and refund policy for the general approach." },
  { q: "Do you take payments today?", a: "No. The prototype does not process payments or collect card details." },
  { q: "How can I contact the team?", a: "Use the chat button on any page or the contact form." },
];
export default function FaqPage() {
  return (<><JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    <PageHero crumbs={[{ name: "FAQs", path: "/faq" }]} title="FAQs and Booking Help" />
    <section className="container-x section" id="booking-help"><div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((f) => <details key={f.q} className="card group p-4 open:border-primary-light"><summary className="min-h-11 cursor-pointer list-none font-semibold">{f.q}</summary><p className="mt-2 text-muted">{f.a}</p></details>)}
      <p className="pt-4 text-center text-sm text-muted">Still need help? <Link href="/contact" className="link">Contact our local team</Link>.</p>
    </div></section></>);
}
