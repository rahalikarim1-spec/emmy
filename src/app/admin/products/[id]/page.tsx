import Link from "next/link";
import { notFound } from "next/navigation";
import { assertAdmin } from "@/lib/admin/guard";
import { demoStore } from "@/lib/admin/demo-store";
import { can } from "@/lib/admin/roles";
import { margin } from "@/lib/admin/margin";
import { ProductForm } from "../ProductForm";
import { Button } from "@/components/ui/Button";

export default async function EditProduct({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string; saved?: string }> }) {
  const role = assertAdmin();
  const { id } = await params;
  if (id === "new") return <ProductForm role={role} error={(await searchParams).error} />;
  const sp = await searchParams;
  const p = await demoStore.get(id);
  if (!p) notFound();
  return (<><div className="flex flex-wrap items-center justify-between gap-3"><h1 className="!text-3xl text-primary-dark">{p.name}</h1><Button href={`/admin/products/${p.id}/preview`} variant="outline" size="sm">Preview</Button></div>
    <p className="mt-1 font-mono text-xs text-muted">{p.sku} · {p.status}{can(role, "view_costs") && <> · gross margin {margin(p.priceTHB, p.supplierCostTHB)}</>}</p>
    <ProductForm role={role} product={p} error={sp.error} saved={!!sp.saved} /></>);
}
