import { assertAdmin } from "@/lib/admin/guard";
import { demoStore } from "@/lib/admin/demo-store";
import { catalog } from "@/lib/repositories";
import { AdminTable } from "@/components/AdminTable";

const len = (s: string, max: number) => <span className={s.length > max || s.length === 0 ? "font-semibold text-red-700" : "text-success"}>{s.length}</span>;
export default async function Page() {
  assertAdmin();
  const [p, a] = await Promise.all([demoStore.list(), catalog.listArticles()]);
  const titles = [...p.map((x) => x.seo.title), ...a.map((x) => x.seo.title)];
  const dup = (t: string) => titles.filter((x) => x === t).length > 1;
  const rows = [
    ...p.map((x) => [`/experiences/${x.slug}`, x.seo.title, len(x.seo.title, 60), len(x.seo.description, 155), x.seo.primaryKeyword, dup(x.seo.title) ? "DUPLICATE" : "ok"]),
    ...a.map((x) => [`/travel-guide/${x.slug}`, x.seo.title, len(x.seo.title, 60), len(x.seo.description, 155), x.seo.primaryKeyword, dup(x.seo.title) ? "DUPLICATE" : "ok"]),
  ];
  return <AdminTable title="SEO Metadata" note="Edit product SEO inside each product. Red = empty or over the recommended length." head={["Path", "Title", "Title len", "Desc len", "Primary keyword", "Unique"]} rows={rows} />;
}
