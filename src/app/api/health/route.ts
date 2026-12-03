export const dynamic = "force-dynamic";
export function GET() {
  return Response.json({ status: "ok", service: "sawasdee-thai-trip", time: new Date().toISOString() });
}
