import { PageHero } from "./PageHero";
export function LegalPage({ title, path, children }: { title: string; path: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ name: title, path }]} title={title} />
      <section className="container-x section"><div className="prose-article mx-auto max-w-3xl space-y-4 text-muted">
        <p className="rounded-xl border border-gold bg-gold-light/30 p-4 text-sm text-ink"><strong>Draft template.</strong> This text is a placeholder for the prototype and is not legal advice. It must be reviewed and completed by qualified counsel, with the registered business identity, before launch.</p>
        {children}
      </div></section>
    </>
  );
}
