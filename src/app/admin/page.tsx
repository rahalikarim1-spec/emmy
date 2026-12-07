import { assertAdmin } from "@/lib/admin/guard";
import { demoStore } from "@/lib/admin/demo-store";
import { resetDemoAction } from "@/lib/admin/actions";
import { catalog } from "@/lib/repositories";
import { Button } from "@/components/ui/Button";

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ reset?: string }> }) {
  assertAdmin();
  const sp = await searchParams;
  const [products, destinations, categories, articles, modified] = await Promise.all([demoStore.list(), catalog.listDestinations(), catalog.listCategories(), catalog.listArticles(), demoStore.isModified()]);
  const stats = [["Products", products.length], ["Active", products.filter((p) => p.status === "active").length], ["Draft", products.filter((p) => p.status === "draft").length], ["Destinations", destinations.length], ["Published categories", categories.length], ["Articles", articles.length]];
  return (<><h1 className="!text-3xl text-primary-dark">Overview</h1>
    {sp.reset && <p role="status" className="mt-3 rounded-lg bg-canvas p-3 text-sm">Demo data reset to the seed catalogue.</p>}
    <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">{stats.map(([l, n]) => <li key={l} className="card p-4"><p className="text-xs text-muted">{l}</p><p className="text-2xl font-bold">{n}</p></li>)}</ul>
    <div className="card mt-6 p-4 text-sm"><p className="font-semibold">Demo storage</p><p className="mt-1 text-muted">{modified ? "Local demo edits exist." : "Using unmodified seed data."} Stored in <code>.data/demo-admin.json</code>. Not a database.</p>
      <form action={resetDemoAction} className="mt-3"><Button type="submit" variant="outline" size="sm">Reset demo data</Button></form></div></>);
}
