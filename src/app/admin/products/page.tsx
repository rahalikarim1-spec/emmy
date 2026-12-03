import { admin } from "@/lib/repositories";

export default async function AdminProducts() {
  const products = await admin.listAllProducts();
  return (<><h1 className="!text-3xl text-primary-dark">Products</h1>
    <div className="card mt-4 overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-hairline text-xs uppercase text-muted"><tr><th className="p-3">SKU</th><th>Name</th><th>Mode</th><th>Price</th><th>Supplier cost</th><th>Margin</th><th>Status</th></tr></thead>
      <tbody>{products.map((p) => <tr key={p.id} className="border-b border-hairline last:border-0"><td className="p-3 font-mono text-xs">{p.sku}</td><td>{p.name}</td><td>{p.bookingMode}</td><td>THB {p.priceTHB}</td><td>{p.supplierCostTHB ? `THB ${p.supplierCostTHB}` : "n/a"}</td><td>{p.supplierCostTHB ? `${Math.round(((p.priceTHB - p.supplierCostTHB) / p.priceTHB) * 100)}%` : "n/a"}</td><td>{p.status}{p.isDemo ? " (demo)" : ""}</td></tr>)}</tbody></table></div></>);
}
