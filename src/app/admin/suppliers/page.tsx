import { assertAdmin } from "@/lib/admin/guard";
import { suppliers } from "@/data/suppliers";
import { AdminTable } from "@/components/AdminTable";
export default function Page() {
  assertAdmin();
  return <AdminTable title="Suppliers" note="Placeholder suppliers only. No real supplier is connected." head={["ID", "Name", "Status"]} rows={suppliers.map((s) => [s.id, s.name, s.status])} />;
}
