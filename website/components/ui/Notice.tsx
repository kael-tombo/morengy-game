import type { ReactNode } from "react";

export function Notice({
  title,
  children,
  className = "",
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <aside
      className={`border border-brand-ivory/20 bg-brand-obsidian px-5 py-4 ${className}`}
    >
      <p className="font-semibold text-brand-ivory">{title}</p>
      <div className="mt-1 max-w-content leading-relaxed text-brand-ivory/80">{children}</div>
    </aside>
  );
}
