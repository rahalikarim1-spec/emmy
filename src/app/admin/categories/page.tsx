import { assertAdmin } from "@/lib/admin/guard";
import { categories } from "@/data/categories";
import { demoStore } from "@/lib/admin/demo-store";
import { AdminTable } from "@/components/AdminTable";
export default async function Page() {
  assertAdmin();
  const p = await demoStore.list();
  return <AdminTable title="Categories" note="A category is published only when it has at least one active product. Read-only in the prototype." head={["Name", "Slug", "Active products", "Published"]} rows={categories.map((c) => { const n = p.filter((y) => y.status === "active" && y.categoryIds.includes(c.id)).length; return [c.name, `/categories/${c.slug}`, n, n > 0 ? "Yes" : "No (hidden)"]; })} />;
}
