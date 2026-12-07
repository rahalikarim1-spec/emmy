export const dynamic = "force-dynamic";
export function GET() {
  return Response.json({ status: "ok", service: "getngo", time: new Date().toISOString() });
}
