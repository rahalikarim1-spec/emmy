import Link from "next/link";
import { assertAdmin } from "@/lib/admin/guard";
import { can } from "@/lib/admin/roles";
import { demoStore } from "@/lib/admin/demo-store";
import { setStatusAction } from "@/lib/admin/actions";
import { margin } from "@/lib/admin/margin";
import { Button } from "@/components/ui/Button";

export default async function AdminProducts() {
  const role = assertAdmin();
  const products = await demoStore.list();
  const costs = can(role, "view_costs");
  return (<><div className="flex items-center justify-between gap-3"><h1 className="!text-3xl text-primary-dark">Products</h1><Button href="/admin/products/new" variant="primary" size="sm">New product</Button></div>
    <div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-hairline text-xs uppercase text-muted"><tr><th className="p-3">SKU</th><th>Name</th><th>Mode</th><th>Price</th>{costs && <><th>Cost</th><th>Margin</th></>}<th>Status</th><th></th></tr></thead>
      <tbody>{products.map((p) => <tr key={p.id} className="border-b border-hairline last:border-0">
        <td className="p-3 font-mono text-xs">{p.sku}</td><td><Link className="link" href={`/admin/products/${p.id}`}>{p.name}</Link></td><td>{p.bookingMode}</td><td>THB {p.priceTHB.toLocaleString("en-US")}</td>
        {costs && <><td>{p.supplierCostTHB ? `THB ${p.supplierCostTHB.toLocaleString("en-US")}` : "n/a"}</td><td>{margin(p.priceTHB, p.supplierCostTHB)}</td></>}
        <td><form action={setStatusAction} className="flex items-center gap-1"><input type="hidden" name="id" value={p.id} /><select name="status" defaultValue={p.status} aria-label={`Status for ${p.name}`} className="min-h-10 rounded-lg border border-hairline px-2 text-xs"><option>draft</option><option>active</option><option>inactive</option></select><Button type="submit" variant="secondary" size="sm">Set</Button></form></td>
        <td><Link className="link text-xs" href={`/admin/products/${p.id}/preview`}>Preview</Link></td></tr>)}</tbody></table></div></>);
}
