import { catalog } from "@/lib/repositories";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { FavoritesList } from "@/components/FavoritesList";
export const metadata = buildMetadata({ title: "Favorites", description: "Experiences you have saved.", path: "/favorites", noindex: true });
export default async function Page() {
  const [products, destinations, categories] = await Promise.all([catalog.listProducts(), catalog.listDestinations(), catalog.listCategories()]);
  return (<><PageHero crumbs={[{ name: "Favorites", path: "/favorites" }]} title="Your Favorites" /><section className="container-x section"><FavoritesList products={products} destinations={destinations} categories={categories} /></section></>);
}
