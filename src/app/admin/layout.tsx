import Link from "next/link";
import { assertAdmin } from "@/lib/admin/guard";
import { roleLabels } from "@/lib/admin/roles";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin (prototype)", robots: { index: false, follow: false } };

const nav = [["Overview", "/admin"], ["Products", "/admin/products"], ["Destinations", "/admin/destinations"], ["Categories", "/admin/categories"], ["Suppliers", "/admin/suppliers"], ["Bookings", "/admin/bookings"], ["Customers", "/admin/customers"], ["Contact Inquiries", "/admin/inquiries"], ["Travel Guide", "/admin/travel-guide"], ["SEO Metadata", "/admin/seo"], ["Settings", "/admin/settings"]];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const role = assertAdmin(); // 404 unless the demo admin is explicitly enabled
  return (
    <div>
      <div role="alert" className="bg-gold-light px-4 py-2 text-center text-xs font-semibold text-primary-dark">
        DEMO ADMIN: no authentication. Role &ldquo;{roleLabels[role]}&rdquo; is simulated. Edits are saved to a local demo file only and do not change the public website.
      </div>
      <div className="container-x grid gap-6 py-8 md:grid-cols-[14rem_1fr]">
        <nav aria-label="Admin" className="card h-fit p-3 text-sm"><ul>{nav.map(([n, h]) => <li key={h}><Link href={h} className="block min-h-10 rounded-lg px-3 py-2 hover:bg-canvas hover:text-primary">{n}</Link></li>)}</ul></nav>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
