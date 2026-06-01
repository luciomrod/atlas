"use client";

import { useCounter } from "@/hooks/useCounter";
import type { Stat } from "@/types";

export function StatCard({ value, prefix, suffix, label }: Stat) {
  const ref = useCounter({ value });

  return (
    <div className="border-t border-line pt-6">
      <p className="flex items-baseline text-stat font-semibold text-navy">
        {prefix ? <span aria-hidden>{prefix}</span> : null}
        <span ref={ref} aria-hidden>
          0
        </span>
        {suffix ? <span aria-hidden>{suffix}</span> : null}
        <span className="sr-only">{`${prefix ?? ""}${value}${suffix ?? ""}`}</span>
      </p>
      <p className="mt-3 text-sm font-medium uppercase tracking-[0.14em] text-gray">
        {label}
      </p>
    </div>
  );
}
