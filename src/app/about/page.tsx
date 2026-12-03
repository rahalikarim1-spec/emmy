import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { PageHero } from "@/components/PageHero";
export const metadata = buildMetadata({ title: "About Sawasdee Thai Trip", description: "Our approach: local knowledge, carefully selected experiences and transparent booking information for Thailand.", path: "/about" });
export default function AboutPage() {
  return (<><PageHero crumbs={[{ name: "About", path: "/about" }]} title="About Sawasdee Thai Trip" intro={site.slogan} />
    <section className="container-x section"><div className="prose-article mx-auto max-w-3xl text-muted">
      <p>Sawasdee means hello in Thai. We built {site.name} to make it easier to discover and book Thailand&apos;s best experiences, with clear information and real people to ask.</p>
      <p>We focus on authentic hospitality, local knowledge and transparent details such as inclusions, meeting points and policies. Browse by <Link className="link" href="/destinations">destination</Link> or <Link className="link" href="/categories">category</Link>, or <Link className="link" href="/contact">contact our team</Link>.</p>
      <p className="text-sm">Company registration, licence and address details will be added here once confirmed.</p>
    </div></section></>);
}
