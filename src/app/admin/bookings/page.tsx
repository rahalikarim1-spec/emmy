import { assertAdmin } from "@/lib/admin/guard";
import { AdminTable } from "@/components/AdminTable";
export default function Page() {
  assertAdmin();
  return <AdminTable title="Bookings" note="Payment status and supplier status are tracked separately (see src/lib/types.ts). Demo checkouts live in each visitor's browser, so none appear here." head={["Reference", "Product", "Payment", "Supplier"]} rows={[]} empty="No server-side bookings. Payments and supplier integrations are not active in Phase 1." />;
}
