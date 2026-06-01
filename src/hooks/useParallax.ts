"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

interface ParallaxOptions {
  /** Total travel as a fraction of element height (0.1–0.15 = subtle). */
  readonly amount?: number;
}

/**
 * Light, cinematic parallax tied to scroll position.
 * Returns a ref for the element that should drift.
 */
export function useParallax<T extends HTMLElement = HTMLDivElement>({
  amount = 0.12,
}: ParallaxOptions = {}) {
  const ref = useRef<T>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const distance = el.offsetHeight * amount;
      gsap.fromTo(
        el,
        { y: -distance },
        {
          y: distance,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: ref, dependencies: [amount] },
  );

  return ref;
}
