// Phase 1: validates and acknowledges an inquiry. Nothing is stored or emailed.
// Replace the TODO with a ContactInquiry repository write + transactional email.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 }); }
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  if (!name || name.length > 120) return Response.json({ ok: false, error: "Please enter your name." }, { status: 422 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return Response.json({ ok: false, error: "Please enter a valid email." }, { status: 422 });
  if (message.length < 5 || message.length > 3000) return Response.json({ ok: false, error: "Please enter a message." }, { status: 422 });
  // TODO: persist + notify. Add rate limiting and spam protection before launch.
  return Response.json({ ok: true, demo: true });
}
