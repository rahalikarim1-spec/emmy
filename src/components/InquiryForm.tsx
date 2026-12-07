"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { addDemoBooking } from "@/lib/demo-bookings";
import { Button } from "./ui/Button";

interface Props {
  mode: "contact" | "inquiry" | "demo-checkout";
  productName?: string; productSlug?: string; date?: string; adults?: number; children?: number; totalTHB?: number;
}

export function InquiryForm({ mode, productName, productSlug = "", date = "", adults = 0, children = 0, totalTHB = 0 }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [err, setErr] = useState("");
  const [ref, setRef] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = { name: fd.get("name"), email: fd.get("email"), message: fd.get("message") || `${mode === "demo-checkout" ? "Demo checkout" : "Inquiry"} for ${productName}` };
    setState("sending");
    try {
      const res = await fetch("/api/inquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (!data.ok) { setErr(data.error ?? "Something went wrong."); setState("error"); return; }
      if (mode !== "contact" && productName) {
        const reference = `DEMO-${Date.now().toString(36).toUpperCase()}`;
        addDemoBooking({ reference, kind: mode === "demo-checkout" ? "demo-checkout" : "inquiry", productName, productSlug, date, adults, children, totalTHB, name: String(payload.name), email: String(payload.email), createdAt: new Date().toISOString() });
        setRef(reference);
      }
      setState("done");
    } catch { setErr("Network error. Please try again."); setState("error"); }
  }

  if (state === "done") {
    return (
      <div role="status" className="card p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-success" aria-hidden />
        <h2 className="mt-2 !text-2xl">{mode === "contact" ? "Message received (demo)" : mode === "inquiry" ? "Inquiry recorded (demo)" : "Demo checkout complete"}</h2>
        <p className="mt-2 text-sm text-muted">{mode === "demo-checkout" ? "No payment was taken and no booking was made with a supplier. This only demonstrates the flow." : "This prototype does not send emails yet. In production our team would reply to you directly."}</p>
        {ref && <p className="mt-3 text-sm">Reference: <strong>{ref}</strong></p>}
      </div>
    );
  }
  return (
    <form onSubmit={submit} className="card space-y-4 p-5 sm:p-6" noValidate>
      <label className="block text-sm font-semibold">Full name<input name="name" required autoComplete="name" className="input mt-1 font-normal" /></label>
      <label className="block text-sm font-semibold">Email<input name="email" type="email" required autoComplete="email" className="input mt-1 font-normal" /></label>
      <label className="block text-sm font-semibold">{mode === "contact" ? "How can we help?" : "Notes (optional)"}
        <textarea name="message" rows={4} required={mode === "contact"} defaultValue={mode === "contact" && productName ? `Hello Get & Go, I am interested in the ${productName}. Could you please provide more information?` : ""} className="input mt-1 font-normal" /></label>
      {mode === "demo-checkout" && <p className="rounded-lg bg-canvas p-3 text-xs text-muted">Payment step intentionally omitted: live payments are not enabled. No card details are collected.</p>}
      {state === "error" && <p role="alert" className="text-sm text-red-700">{err}</p>}
      <Button type="submit" variant="booking" size="lg" fullWidth loading={state === "sending"}>{state === "sending" ? "Sending…" : mode === "demo-checkout" ? "Complete demo checkout" : mode === "inquiry" ? "Send booking inquiry" : "Send message"}</Button>
    </form>
  );
}
