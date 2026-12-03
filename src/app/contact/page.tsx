import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/InquiryForm";

export const metadata = buildMetadata({ title: "Contact Our Local Team", description: "Ask our local team about Thailand experiences, availability and trip planning.", path: "/contact" });

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const { product } = await searchParams;
  return (
    <>
      <PageHero crumbs={[{ name: "Contact", path: "/contact" }]} title="Contact Our Local Team" intro="Tell us what you are planning and we will help with options and availability." />
      <section className="container-x section"><div className="mx-auto max-w-xl"><InquiryForm mode="contact" productName={product?.slice(0, 120)} /></div></section>
    </>
  );
}
