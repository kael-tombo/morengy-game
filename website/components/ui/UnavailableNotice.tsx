interface UnavailableNoticeProps {
  title: string;
  children: React.ReactNode;
}

/**
 * Honest "not yet available" panel used by contact, waitlist and
 * nomination experiences while no backend provider is configured.
 * Never simulates success.
 */
export function UnavailableNotice({ title, children }: UnavailableNoticeProps) {
  return (
    <div
      role="status"
      className="card border-moraingy-bronze/40 p-6"
    >
      <div className="flex gap-4">
        <span
          aria-hidden
          className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-moraingy-bronze"
        />
        <div>
          <h3 className="text-lg font-semibold text-moraingy-ivory">{title}</h3>
          <div className="mt-2 space-y-2 text-sm leading-relaxed text-moraingy-ivory/75">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
