"use client";
import Link from "next/link";
import { Button } from "./ui/Button";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FileText, Mail, MessageCircle, MessageSquareText, X } from "lucide-react";
import { mailtoLink, site, whatsappLink } from "@/lib/site";
import { useContactContext } from "./ContactProvider";

export function ContactWidget() {
  const [open, setOpen] = useState(false);
  const { productName, hasBookingBar } = useContactContext();
  const pathname = usePathname();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const onClick = (e: MouseEvent) => {
      if (!panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  // On the booking and contact pages the primary action is the form itself; on mobile the FAB would cover its CTA.
  const quiet = pathname.startsWith("/booking") || pathname === "/contact";
  const msg = productName
    ? `Hello Get & Go, I am interested in the ${productName}. Could you please provide more information?`
    : "Hello Get & Go, I would like help planning my trip to Thailand.";
  const wa = whatsappLink(msg);
  const mail = mailtoLink(productName ? `Enquiry: ${productName}` : "Thailand trip enquiry", msg);

  // Offset above the bottom nav (mobile, 3.5rem) or the product booking bar (4.75rem) + safe area.
  const bottom = hasBookingBar ? "calc(6.5rem + env(safe-area-inset-bottom))" : "calc(4.5rem + env(safe-area-inset-bottom))";
  const rows: { key: string; label: string; sub: string; href: string | null; icon: React.ReactNode; color: string; external?: boolean }[] = [
    { key: "wa", label: "WhatsApp", sub: wa ? "Chat with our team" : "Demo: number not configured", href: wa, icon: <MessageCircle className="h-5 w-5" />, color: "bg-whatsapp", external: true },
    { key: "line", label: "LINE", sub: site.contact.lineUrl ? "Message us on LINE" : "Demo: LINE not configured", href: site.contact.lineUrl || null, icon: <MessageSquareText className="h-5 w-5" />, color: "bg-line", external: true },
    { key: "mail", label: "Email", sub: mail ? "Send us an email" : "Demo: email not configured", href: mail, icon: <Mail className="h-5 w-5" />, color: "bg-primary" },
    { key: "form", label: "Contact form", sub: "We'll reply by email", href: productName ? `/contact?product=${encodeURIComponent(productName)}` : "/contact", icon: <FileText className="h-5 w-5" />, color: "bg-gold !text-primary-dark" },
  ];

  return (
    <div className={`fixed right-4 z-40 md:!bottom-6 ${quiet ? "max-md:hidden" : ""}`} style={{ bottom }}>
      {open && (
        <div ref={panel} id="contact-panel" role="dialog" aria-label="Contact the Get & Go local team" className="absolute bottom-14 right-0 w-[min(20rem,calc(100vw-2rem))] origin-bottom-right rounded-xl border border-hairline bg-white p-4 text-ink shadow-lg">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-display text-lg font-bold leading-snug text-primary-dark">Need help planning your trip?</p>
              <p className="mt-1 text-sm text-muted">Connect with the Get & Go local team.</p>
            </div>
            <Button variant="icon" onClick={() => { setOpen(false); btn.current?.focus(); }} aria-label="Close contact panel"><X className="h-5 w-5" aria-hidden /></Button>
          </div>
          <ul className="mt-3 space-y-2">
            {rows.map((r) => {
              const inner = (
                <>
                  <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white ${r.color}`}>{r.icon}</span>
                  <span className="min-w-0"><span className="block text-sm font-semibold">{r.label}</span><span className="block truncate text-xs text-muted">{r.sub}</span></span>
                </>
              );
              const cls = "flex min-h-12 items-center gap-3 rounded-lg border border-hairline px-3 py-1.5";
              return (
                <li key={r.key}>
                  {r.href ? (
                    r.href.startsWith("/") ? <Link href={r.href} className={`${cls} hover:border-primary-light`}>{inner}</Link>
                      : <a href={r.href} className={`${cls} hover:border-primary-light`} {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
                  ) : <div className={`${cls} opacity-60`} aria-disabled="true">{inner}</div>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
      <button ref={btn} type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="contact-panel" aria-label={open ? "Close contact options" : "Open contact options"} className="grid h-12 w-12 place-items-center rounded-full bg-primary-dark text-white shadow-md transition-colors hover:bg-primary">
        {open ? <X className="h-5 w-5" aria-hidden /> : <MessageCircle className="h-5 w-5" aria-hidden />}
      </button>
    </div>
  );
}
