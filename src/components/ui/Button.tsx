"use client";
import Link from "next/link";
import { ArrowRight, Loader2 } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

/**
 * Get & Go button system (single source of truth for every button/CTA, including admin).
 *
 * Hierarchy:
 *  - primary     deep violet, white text    -> discovery actions on light backgrounds ("View experience")
 *  - booking     flat champagne gold, deep violet text -> high-intent actions ("Book now", "Check availability"),
 *                and the homepage hero primary CTA (violet would not separate from the violet photo overlay)
 *  - secondary   neutral tint                -> restrained alternative action
 *  - outline     1px border                  -> secondary action (use onDark on violet/photo backgrounds)
 *  - ghost       no chrome                   -> utilities (nav items, close, menu)
 *  - text        link style + optional arrow -> tertiary actions
 *  - icon        square 44px ghost           -> icon-only utilities (always give an aria-label)
 *  - destructive red                         -> irreversible actions
 * Rules: flat colours only (no gradients/glow/shadows), 8px radius, sentence-case labels, >=44px touch target
 * below 1024px, labels never wrap (except fullWidth, which balances). Motion (V4): 200ms colour transitions, a 2px arrow nudge on hover and a
 * 0.98 press scale; all disabled under prefers-reduced-motion. No size/layout animation.
 * Circular shapes are reserved for genuinely circular utilities (favourite heart, contact FAB), not CTAs.
 */
export type ButtonVariant = "primary" | "booking" | "secondary" | "outline" | "ghost" | "text" | "icon" | "destructive";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

interface Common {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Use on violet / photo backgrounds (switches outline, ghost, text, secondary to light-on-dark). */
  onDark?: boolean;
  /** true = always full width; "mobile" = full width below the sm breakpoint only. */
  fullWidth?: boolean | "mobile";
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** Adds the standard trailing directional arrow. */
  arrow?: boolean;
  loading?: boolean;
  className?: string;
  children?: ReactNode;
}
type ButtonProps = Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };
type LinkProps = Common & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children" | "href"> & { href: string; disabled?: boolean };

const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-lg font-medium leading-tight no-underline select-none cursor-pointer " +
  "transition-[background-color,color,border-color,transform] duration-200 ease-out active:scale-[0.98] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-busy:cursor-progress";

const light: Record<ButtonVariant, string> = {
  primary: "bg-primary-dark text-white hover:bg-primary active:bg-primary focus-visible:outline-primary-light",
  booking: "bg-gold font-semibold text-primary-dark hover:bg-gold-hover active:bg-gold-hover focus-visible:outline-primary",
  secondary: "bg-surface-muted text-primary-dark hover:bg-hairline active:bg-hairline focus-visible:outline-primary-light",
  outline: "border border-primary bg-white text-primary hover:bg-primary/5 active:bg-primary/10 focus-visible:outline-primary-light",
  ghost: "text-ink hover:bg-primary/5 active:bg-primary/10 focus-visible:outline-primary-light",
  text: "text-primary underline-offset-4 hover:underline focus-visible:outline-primary-light",
  icon: "text-ink hover:bg-primary/5 active:bg-primary/10 focus-visible:outline-primary-light",
  destructive: "bg-red-700 text-white hover:bg-red-800 active:bg-red-800 focus-visible:outline-red-700",
};
const dark: Partial<Record<ButtonVariant, string>> = {
  secondary: "bg-white/10 text-white hover:bg-white/20 active:bg-white/20 focus-visible:outline-gold-light",
  outline: "border border-white/70 bg-transparent text-white hover:bg-white/10 active:bg-white/15 focus-visible:outline-gold-light",
  ghost: "text-white hover:bg-white/10 active:bg-white/15 focus-visible:outline-gold-light",
  text: "text-white underline-offset-4 hover:underline focus-visible:outline-gold-light",
  icon: "text-white hover:bg-white/10 active:bg-white/15 focus-visible:outline-gold-light",
  booking: "bg-gold font-semibold text-primary-dark hover:bg-gold-hover active:bg-gold-hover focus-visible:outline-gold-light",
};
const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3.5 text-sm max-lg:min-h-11",
  md: "min-h-11 px-5 text-[0.9375rem]",
  lg: "min-h-12 px-6 text-base",
  icon: "h-11 w-11 shrink-0 p-0",
};

export function buttonClass({ variant = "primary", size, onDark, fullWidth, className = "" }: Pick<Common, "variant" | "size" | "onDark" | "fullWidth" | "className">) {
  const v = variant;
  const s = size ?? (v === "icon" ? "icon" : "md");
  const colour = (onDark && dark[v]) || light[v];
  const sz = v === "text" ? "min-h-11 px-0.5 text-[0.9375rem]" : sizes[s];
  const w = fullWidth === true ? "w-full whitespace-normal text-balance" : fullWidth === "mobile" ? "w-full whitespace-normal text-balance sm:w-auto sm:whitespace-nowrap" : "whitespace-nowrap";
  return `${base} ${colour} ${sz} ${w} ${className}`.trim();
}

function Inner({ loading, leadingIcon, trailingIcon, arrow, children }: Pick<Common, "loading" | "leadingIcon" | "trailingIcon" | "arrow" | "children">) {
  return (
    <>
      {loading ? <Loader2 className="h-4 w-4 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden /> : leadingIcon}
      {children}
      {trailingIcon ?? (arrow ? <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover/btn:translate-x-0" aria-hidden /> : null)}
    </>
  );
}

export function Button(props: ButtonProps | LinkProps) {
  const { variant, size, onDark, fullWidth, leadingIcon, trailingIcon, arrow, loading, className, children, ...rest } = props;
  const cls = buttonClass({ variant, size, onDark, fullWidth, className });
  const inner = <Inner loading={loading} leadingIcon={leadingIcon} trailingIcon={trailingIcon} arrow={arrow}>{children}</Inner>;
  if ("href" in rest && rest.href !== undefined) {
    const { href, disabled, onClick, ...a } = rest as LinkProps;
    const blocked = disabled || loading;
    const handle: AnchorHTMLAttributes<HTMLAnchorElement>["onClick"] = (e) => { if (blocked || a["aria-disabled"] === true || a["aria-disabled"] === "true") { e.preventDefault(); return; } onClick?.(e); };
    const external = /^(https?:)?\/\//.test(href) || a.target === "_blank";
    const common = { ...a, className: cls, onClick: handle, "aria-disabled": blocked || a["aria-disabled"] || undefined, "aria-busy": loading || undefined };
    return external ? <a href={href} {...common}>{inner}</a> : <Link href={href} {...common}>{inner}</Link>;
  }
  const { type = "button", disabled, ...b } = rest as ButtonProps;
  return <button type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={cls} {...b}>{inner}</button>;
}
