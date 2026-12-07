import { Breadcrumbs } from "./Breadcrumbs";
import { Photo } from "./Photo";

export function PageHero({ crumbs, title, intro, image, eyebrow }: { crumbs: { name: string; path: string }[]; title: string; intro?: string; image?: string; eyebrow?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-dark text-white">
      {image && <><Photo src={image} alt="" priority sizes="100vw" label labelPosition="bottom-right" /><div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" /></>}
      <div className="container-x relative py-8 sm:py-12">
        <Breadcrumbs items={crumbs} tone="light" />
        {eyebrow && <p className="eyebrow mt-5 !text-gold-light">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl !text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] text-white">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-white/85">{intro}</p>}
      </div>
    </section>
  );
}
