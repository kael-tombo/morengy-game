import { BRAND } from "@/lib/brand";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display font-semibold uppercase tracking-[0.12em] text-brand-ivory ${className}`}
    >
      {BRAND.name}
    </span>
  );
}
