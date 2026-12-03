import { assertAdmin } from "@/lib/admin/guard";
import { AdminTable } from "@/components/AdminTable";
export default function Page() {
  assertAdmin();
  return <AdminTable title="Customers" head={["Name", "Email"]} rows={[]} empty="No customer records. Customer data is not stored server-side in Phase 1." />;
}
