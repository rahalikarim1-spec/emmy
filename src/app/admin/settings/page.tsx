import { assertAdmin, currentRole } from "@/lib/admin/guard";
import { site } from "@/lib/site";
import { roles, roleLabels, rolePermissions } from "@/lib/admin/roles";
import { AdminTable } from "@/components/AdminTable";
export default function Page() {
  assertAdmin();
  const set = (v: string) => (v ? "configured" : "not configured");
  return (<><AdminTable title="Settings" note="Values come from environment variables. Secrets are never displayed." head={["Setting", "State"]} rows={[["Site URL", site.url], ["Indexing allowed", String(site.allowIndexing)], ["WhatsApp", set(site.contact.whatsapp)], ["LINE", set(site.contact.lineUrl)], ["Contact email", set(site.contact.email)], ["Booking email", set(site.contact.bookingEmail)], ["Data source", process.env.DATA_SOURCE || "mock"], ["Simulated role", roleLabels[currentRole()]]]} />
    <div className="mt-8"><AdminTable title="Planned roles" note="Prototype permission matrix. Real authentication is required before any role is enforced." head={["Role", "Permissions"]} rows={roles.map((r) => [roleLabels[r], rolePermissions[r].join(", ")])} /></div></>);
}
