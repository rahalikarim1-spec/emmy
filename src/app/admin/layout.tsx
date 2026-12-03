import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin (prototype)", robots: { index: false, follow: false } };

const nav = ["Overview", "Products", "Destinations", "Categories", "Suppliers", "Bookings", "Customers", "Contact inquiries", "Travel Guide", "SEO metadata", "Settings"];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // No authentication exists in Phase 1. The admin is hidden unless explicitly enabled for local review.
  if (process.env.ADMIN_PREVIEW !== "true") notFound();
  return (
    <div className="container-x grid gap-6 py-8 md:grid-cols-[14rem_1fr]">
      <nav aria-label="Admin" className="card h-fit p-3 text-sm"><ul>{nav.map((n) => <li key={n} className={`rounded-lg px-3 py-2 ${n === "Overview" || n === "Products" ? "" : "text-muted"}`}>{n === "Overview" ? <Link href="/admin">{n}</Link> : n === "Products" ? <Link href="/admin/products">{n}</Link> : <span title="Not built yet">{n}</span>}</li>)}</ul></nav>
      <div>{children}</div>
    </div>
  );
}
