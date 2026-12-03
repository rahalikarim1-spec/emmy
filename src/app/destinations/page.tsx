import { catalog } from "@/lib/repositories";
import { buildMetadata, itemListLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { DestinationCard } from "@/components/DestinationCard";

export const metadata = buildMetadata({
  title: "Thailand Destinations: Bangkok, Phuket, Krabi & More",
  description: "Compare Thailand's top destinations, from Bangkok and Pattaya to Phuket, Krabi and Hua Hin, and find the best things to do in each.",
  path: "/destinations",
});

export default async function DestinationsPage() {
  const destinations = await catalog.listDestinations();
  return (
    <>
      <JsonLd data={itemListLd(destinations.map((d) => ({ name: d.name, path: `/${d.slug}` })))} />
      <PageHero crumbs={[{ name: "Destinations", path: "/destinations" }]} title="Thailand Destinations" intro="Five destinations to start with. Each page covers the best experiences, seasonal notes and nearby options." image="/images/scenes/dest-phuket.svg" />
      <section className="container-x section">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">{destinations.map((d) => <li key={d.id}><DestinationCard destination={d} /></li>)}</ul>
      </section>
    </>
  );
}
