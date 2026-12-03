import { admin, catalog } from "@/lib/repositories";

export default async function AdminHome() {
  const [products, suppliers, destinations, categories] = await Promise.all([admin.listAllProducts(), admin.listSuppliers(), catalog.listDestinations(), catalog.listCategories()]);
  const stats = [["Products", products.length], ["Active", products.filter((p) => p.status === "active").length], ["Destinations", destinations.length], ["Published categories", categories.length], ["Suppliers", suppliers.length]];
  return (<><h1 className="!text-3xl text-primary-dark">Overview</h1>
    <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-5">{stats.map(([l, n]) => <li key={l} className="card p-4"><p className="text-xs text-muted">{l}</p><p className="text-2xl font-bold">{n}</p></li>)}</ul>
    <p className="mt-6 text-sm text-muted">Prototype. Product create/edit forms, SKU generation UI and the other modules are not built yet.</p></>);
}
