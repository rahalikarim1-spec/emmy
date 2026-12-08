import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowRight, Compass, HeartHandshake, MapPinned, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { catalog } from "@/lib/repositories";
import { experienceTypes } from "@/data/categories";
import { Photo } from "@/components/Photo";
import { mediaUrl } from "@/lib/media";
import { homeSeo } from "@/config/keywords";
import { buildMetadata, itemListLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { en } from "@/i18n/en";
import { JsonLd } from "@/components/JsonLd";
import { DecorImage } from "@/components/Decor";
import { Button } from "@/components/ui/Button";
import { SearchPanel } from "@/components/SearchPanel";
import { DestinationCard } from "@/components/DestinationCard";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductCard } from "@/components/ProductCard";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata = buildMetadata({ title: homeSeo.title, description: homeSeo.description, path: "/" });

const FEATURED = ["bangkok-dinner-cruise", "mahanakhon-skywalk-tickets", "phi-phi-island-tour", "krabi-4-islands-tour", "phuket-elephant-sanctuary", "pattaya-coral-island-tour", "safari-world-bangkok", "chao-phraya-princess-cruise", "bangkok-cooking-class", "sanctuary-of-truth-tickets"];

const HERO_ALT = "Wat Arun temple glowing at sunset across the Chao Phraya River, with a luxury dinner cruise boat in the foreground";

export default async function HomePage() {
  const common = { alt: HERO_ALT, quality: 80, sizes: "100vw" };
  const { props: heroDesktop } = getImageProps({ ...common, src: "/images/hero/thailand-hero-desktop.webp", width: 1672, height: 941 });
  const { props: heroMobile } = getImageProps({ ...common, src: "/images/hero/thailand-hero-mobile.webp", width: 753, height: 941 });
  const [destinations, categories, allProducts, articles] = await Promise.all([catalog.listDestinations(), catalog.listCategories(), catalog.listProducts(), catalog.listArticles()]);
  const featured = FEATURED.map((s) => allProducts.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => !!p);
  const destById = Object.fromEntries(destinations.map((d) => [d.id, d]));
  const catById = Object.fromEntries(categories.map((c) => [c.id, c]));
  const t = en.hero;

  const editorial = [
    { image: "dest-bangkok", title: "Bangkok city experiences", href: "/bangkok", text: "Temples, river cruises and skyline views." },
    { image: "phi-phi-island-tour-cover", title: "Tropical island adventures", href: "/categories/island-tours", text: "Boat days across the Andaman Sea and Gulf of Thailand." },
    { image: "sanctuary-of-truth-tickets-cover", title: "Thai culture", href: "/pattaya/attractions", text: "Wooden temples, performances and local heritage." },
    { image: "bangkok-cooking-class-cover", title: "Food and dining", href: "/categories/food-and-dining", text: "Cooking classes and dining worth planning a day around." },
    { image: "bangkok-thai-massage-spa-package-cover", title: "Wellness and relaxation", href: "/categories/spa-and-wellness", text: "Traditional massage and spa time." },
  ];
  const values = [
    { Icon: MapPinned, title: "Local Knowledge", text: "Destination guides written around how trips actually work on the ground." },
    { Icon: Sparkles, title: "Carefully Selected Experiences", text: "We feature a focused set of activities instead of an endless list." },
    { Icon: ShieldCheck, title: "Transparent Information", text: "Clear inclusions, exclusions, meeting points and policies on every page." },
    { Icon: Compass, title: "Convenient Trip Planning", text: "Compare by destination, category and experience type in one place." },
    { Icon: HeartHandshake, title: "Personal Customer Assistance", text: "Ask our local team about availability and options before you book." },
  ];

  return (
    <>
      <JsonLd data={itemListLd(featured.map((p) => ({ name: p.name, path: `/experiences/${p.slug}` })))} />

      {/* 02 Hero: art-directed photo (landscape ≥768px, portrait crop below) */}
      <section className="relative isolate overflow-hidden bg-primary-dark text-white" aria-labelledby="hero-title">
        <picture>
          <source media="(min-width: 768px)" srcSet={heroDesktop.srcSet} sizes="100vw" />
          <img
            src={heroMobile.src}
            srcSet={heroMobile.srcSet}
            sizes="100vw"
            alt={HERO_ALT}
            width={753}
            height={941}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-x-0 bottom-0 -z-10 h-[74%] w-full object-cover object-[55%_26%] md:inset-0 md:h-full md:object-[center_right]"
          />
        </picture>
        {/* Readability: left-to-right on desktop, top-down on mobile. Photo stays visible. */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-primary-dark/85 via-primary-dark/40 via-45% to-transparent to-70% md:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark from-26% via-primary-dark/50 via-44% to-transparent to-64% md:hidden" />
        <div className="container-x relative flex min-h-[600px] flex-col justify-start pb-24 pt-6 sm:min-h-[600px] sm:pb-28 sm:pt-16 md:min-h-[560px] md:justify-center lg:min-h-[620px] xl:min-h-[680px]">
          <p className="eyebrow !text-gold-light">{site.tagline.toUpperCase()}</p>
          <h1 id="hero-title" className="mt-3 max-w-3xl text-white [text-shadow:0_2px_18px_rgb(59_13_92/0.55)]">{t.h1a} <em className="font-display italic text-gold">{t.h1b}</em></h1>
          <p className="mt-3 max-w-[30ch] text-[0.9375rem] leading-snug text-white/95 [text-shadow:0_1px_10px_rgb(59_13_92/0.6)] min-[420px]:max-w-[36ch] sm:mt-4 sm:max-w-xl sm:text-lg sm:leading-relaxed">{t.description}</p>
          <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:gap-3">
            <Button href="/experiences" variant="booking" size="lg" arrow fullWidth="mobile">{t.primary}</Button>
            <Button href="/destinations" variant="outline" onDark size="lg" fullWidth="mobile">{t.secondary}</Button>
          </div>
        </div>
      </section>

      {/* 03 Search */}
      <section className="container-x relative z-10 -mt-14 sm:-mt-16" aria-label="Search experiences" id="search">
        <SearchPanel destinations={destinations.map((d) => ({ id: d.id, name: d.name }))} categories={categories.map((c) => ({ id: c.id, name: c.name }))} types={experienceTypes} />
      </section>

      {/* 04 Destinations */}
      <section className="section" aria-labelledby="dest-h">
        <div className="container-x">
          <SectionHeading title="Popular Destinations in" accent="Thailand" sub="Explore Thailand's top travel destinations and find the best things to do." />
          <h2 id="dest-h" className="sr-only">Popular destinations</h2>
          <ul className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:grid md:grid-cols-5 md:gap-4 md:overflow-visible md:px-0">
            {destinations.map((d) => <li key={d.id} className="w-[62%] shrink-0 snap-start sm:w-[42%] md:w-auto"><DestinationCard destination={d} /></li>)}
          </ul>
          <p className="mt-4 text-center"><Link href="/destinations" className="link">Compare all Thailand destinations</Link></p>
        </div>
      </section>

      {/* 05 Categories */}
      <section className="bg-white section" aria-labelledby="cat-h">
        <div className="container-x">
          <SectionHeading title="Explore by Category" sub="Find the perfect experience in Thailand, from cruises and island tours to wellness and dining." />
          <h2 id="cat-h" className="sr-only">Categories</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
            {categories.map((c) => <li key={c.id} className="h-full"><CategoryCard category={c} /></li>)}
          </ul>
        </div>
      </section>

      {/* 06 Featured */}
      <section className="section" aria-labelledby="feat-h">
        <div className="container-x">
          <SectionHeading title="Featured" accent="Experiences" sub="A hand-picked starting selection across Thailand. Prices shown are demo data." />
          <h2 id="feat-h" className="sr-only">Featured experiences</h2>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {featured.map((p, i) => <li key={p.id}><ProductCard product={p} destination={destById[p.destinationId]} category={catById[p.categoryIds[0]]} priority={i < 2} /></li>)}
          </ul>
          <p className="mt-8 text-center"><Button href="/experiences" variant="outline" arrow>Browse all experiences</Button></p>
        </div>
      </section>

      {/* 07 Discover Thailand */}
      <section className="bg-white section" aria-labelledby="disc-h">
        <div className="container-x">
          <SectionHeading title="Discover" accent="Thailand" sub="Five ways to shape your trip." />
          <h2 id="disc-h" className="sr-only">Discover Thailand</h2>
          <ul className="grid gap-4 md:grid-cols-6 md:grid-rows-2">
            {editorial.map((e, i) => (
              <li key={e.href} className={`${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
                <Link href={e.href} className="group relative flex aspect-[16/10] flex-col justify-end overflow-hidden rounded-xl border border-hairline bg-surface-muted p-5 md:aspect-auto md:h-64">
                  <Photo src={mediaUrl(e.image)} alt="" label labelPosition="bottom-right" sizes={i < 2 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"} className="transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" aria-hidden />
                  <div className="relative text-white"><h3 className="!text-xl text-white">{e.title}</h3><p className="mt-1 text-sm text-white/90">{e.text}</p><span className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-gold-light">Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden /></span></div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 08 Why */}
      <section className="section" aria-labelledby="why-h">
        <div className="container-x">
          <SectionHeading title="Why" accent={site.name} />
          <h2 id="why-h" className="sr-only">Why {site.name}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {values.map(({ Icon, title, text }) => (
              <li key={title} className="card p-5 text-center"><Icon className="mx-auto h-8 w-8 text-gold" strokeWidth={1.5} aria-hidden /><h3 className="mt-3 !font-sans !text-base font-semibold">{title}</h3><p className="mt-1 text-sm text-muted">{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 09 Travel Guide */}
      <section className="bg-white section" aria-labelledby="guide-h">
        <div className="container-x">
          <SectionHeading title="Travel" accent="Guide" sub="Practical advice to plan your trip, with links to the experiences mentioned." />
          <h2 id="guide-h" className="sr-only">Travel guide articles</h2>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => <li key={a.id}><ArticleCard article={a} destinations={destinations} categories={categories} /></li>)}
          </ul>
          <p className="mt-8 text-center"><Button href="/travel-guide" variant="outline" arrow>Read all travel guides</Button></p>
        </div>
      </section>

      {/* 10 Final CTA */}
      <section className="section">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-xl bg-primary-dark px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <DecorImage name="island" w={126} h={160} className="absolute -bottom-2 left-6 hidden h-40 w-auto opacity-95 lg:block" />
            <DecorImage name="longtail" w={190} h={103} className="absolute bottom-3 right-6 hidden h-24 w-auto opacity-95 lg:block" />
            <div className="relative">
              <h2 className="text-white">Ready for Your Thailand <em className="italic text-gold">Adventure?</em></h2>
              <p className="mx-auto mt-3 max-w-xl text-white/85">{site.slogan} Browse experiences or talk to our local team about your plans.</p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/experiences" variant="booking" size="lg" arrow fullWidth="mobile">Find your next experience</Button>
                <Button href="/contact" variant="outline" onDark size="lg" fullWidth="mobile">Contact our local team</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
