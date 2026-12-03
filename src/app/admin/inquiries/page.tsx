import { assertAdmin } from "@/lib/admin/guard";
import { AdminTable } from "@/components/AdminTable";
export default function Page() {
  assertAdmin();
  return <AdminTable title="Contact Inquiries" head={["Date", "Name", "Message"]} rows={[]} empty="/api/inquiries validates submissions but does not store them yet." />;
}
