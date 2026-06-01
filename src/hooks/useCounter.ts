"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

interface CounterOptions {
  readonly value: number;
  readonly duration?: number;
}

/**
 * Animates a number from 0 → value when the element scrolls into view.
 * Returns a ref to attach to the element whose textContent will be updated.
 */
export function useCounter({ value, duration = 2 }: CounterOptions) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        el.textContent = String(value);
        return;
      }

      const counter = { n: 0 };
      gsap.to(counter, {
        n: value,
        duration,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
        onUpdate: () => {
          el.textContent = String(Math.round(counter.n));
        },
      });
    },
    { scope: ref, dependencies: [value, duration] },
  );

  return ref;
}
