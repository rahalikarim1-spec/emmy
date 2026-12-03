import { Breadcrumbs } from "./Breadcrumbs";
import { SceneImage } from "./SceneImage";

export function PageHero({ crumbs, title, intro, image, eyebrow }: { crumbs: { name: string; path: string }[]; title: string; intro?: string; image?: string; eyebrow?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-primary-dark text-white">
      {image && <><SceneImage src={image} alt="" priority sizes="100vw" className="opacity-60" /><div className="absolute inset-0 bg-gradient-to-r from-primary-dark via-primary-dark/70 to-primary-dark/20" /></>}
      <div className="container-x relative py-8 sm:py-12">
        <Breadcrumbs items={crumbs} tone="light" />
        {eyebrow && <p className="eyebrow mt-5 !text-gold-light">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl !text-[clamp(2rem,1.4rem+2.4vw,3.25rem)] text-white">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-white/85">{intro}</p>}
      </div>
    </section>
  );
}
