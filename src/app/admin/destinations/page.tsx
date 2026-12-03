import { assertAdmin } from "@/lib/admin/guard";
import { catalog } from "@/lib/repositories";
import { demoStore } from "@/lib/admin/demo-store";
import { AdminTable } from "@/components/AdminTable";
export default async function Page() {
  assertAdmin();
  const [d, p] = await Promise.all([catalog.listDestinations(), demoStore.list()]);
  return <AdminTable title="Destinations" note="Read-only in the prototype." head={["Name", "Slug", "Products", "Nearby"]} rows={d.map((x) => [x.name, `/${x.slug}`, p.filter((y) => y.destinationId === x.id).length, x.nearby.join(", ")])} />;
}
