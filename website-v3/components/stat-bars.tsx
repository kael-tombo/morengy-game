export type Stat = { label: string; value: number | null };

/** The number is always written out. The bar and the rival's mark only repeat it. */
export function StatBars({ stats, rival, unset }: { stats: Stat[]; rival?: Stat[]; unset: string }) {
  return (
    <dl className="bars">
      {stats.map(({ label, value }, i) => {
        const other = rival?.[i]!.value;
        return (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              {value ?? unset}
              {rival && <span>{other ?? unset}</span>}
              <span className="bar" aria-hidden="true">
                <b style={{ scale: `${(value ?? 0) / 100} 1` }} />
                {typeof other === "number" && <i style={{ left: `${other}%` }} />}
              </span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
