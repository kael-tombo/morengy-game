import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "onRed";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-brand-gold text-brand-deep-black hover:bg-brand-ivory",
  secondary:
    "border border-brand-ivory/40 text-brand-ivory hover:border-brand-ivory hover:bg-brand-ivory/5",
  onRed: "bg-brand-deep-black text-brand-ivory hover:bg-brand-obsidian",
};

const BASE =
  "inline-flex min-h-[48px] items-center justify-center px-6 py-3 text-base font-semibold transition-colors duration-150 active:translate-y-px";

export function LinkButton({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${BASE} ${VARIANT_CLASSES[variant]}`}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className = "",
  ...rest
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button {...rest} className={`${BASE} ${VARIANT_CLASSES[variant]} ${className}`} />
  );
}

/** Link back up to the parent page. */
export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center gap-2 text-brand-stone hover:text-brand-ivory"
    >
      <span aria-hidden>←</span>
      {children}
    </Link>
  );
}

/** Inline text link with an arrow, for "go deeper" moments. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-brand-gold underline decoration-brand-gold/40 underline-offset-4 hover:decoration-brand-gold"
    >
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}
