"use client";

import { motion, useReducedMotion } from "framer-motion";

interface StatMeterProps {
  label: string;
  value: number;
  /** Maximum scale value. */
  max?: number;
}

/** Game-balance attribute meter. Fictional values only. */
export function StatMeter({ label, value, max = 100 }: StatMeterProps) {
  const reduceMotion = useReducedMotion();
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between text-xs">
        <span className="font-semibold uppercase tracking-wider text-moraingy-stone">
          {label}
        </span>
        <span className="font-accent text-base text-moraingy-gold">{value}</span>
      </div>
      <div
        role="progressbar"
        aria-label={`${label}: ${value} out of ${max}`}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className="h-1.5 overflow-hidden rounded-full bg-moraingy-gold/10"
      >
        <motion.div
          initial={reduceMotion ? { width: `${percent}%` } : { width: 0 }}
          whileInView={{ width: `${percent}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-moraingy-bronze to-moraingy-gold"
        />
      </div>
    </div>
  );
}
