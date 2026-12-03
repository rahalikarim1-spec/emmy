import { assertAdmin } from "@/lib/admin/guard";
import { ProductForm } from "../ProductForm";

export default async function NewProduct({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const role = assertAdmin();
  const sp = await searchParams;
  return (<><h1 className="!text-3xl text-primary-dark">New product</h1><ProductForm role={role} error={sp.error} /></>);
}
