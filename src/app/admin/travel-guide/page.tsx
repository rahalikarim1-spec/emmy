import { assertAdmin } from "@/lib/admin/guard";
import { catalog } from "@/lib/repositories";
import { AdminTable } from "@/components/AdminTable";
export default async function Page() {
  assertAdmin();
  const a = await catalog.listArticles();
  return <AdminTable title="Travel Guide" note="Read-only in the prototype." head={["Title", "Slug", "Published", "Linked products"]} rows={a.map((x) => [x.title, `/travel-guide/${x.slug}`, x.publishedAt, x.productIds.length])} />;
}
