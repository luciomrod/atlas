"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Variant = "fade-up" | "fade" | "scale" | "clip";

interface AnimatedRevealProps {
  children: ReactNode;
  as?: ElementType;
  variant?: Variant;
  delay?: number;
  duration?: number;
  /** When set, direct children animate in sequence with this stagger (s). */
  stagger?: number;
  start?: string;
  className?: string;
}

/**
 * Cinematic scroll reveal. Targets start hidden via the `data-reveal`
 * attribute (see globals.css) to prevent flash-of-unstyled-content, then
 * animate in once on scroll. No bounce — premium easing only.
 */
export function AnimatedReveal({
  children,
  as,
  variant = "fade-up",
  delay = 0,
  duration = 1,
  stagger,
  start = "top 85%",
  className,
}: AnimatedRevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      const fromVars: gsap.TweenVars = { opacity: 0 };
      const toVars: gsap.TweenVars = {
        opacity: 1,
        duration,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start, once: true },
      };

      if (variant === "fade-up") fromVars.y = 50;
      if (variant === "scale") fromVars.scale = 1.05;
      if (variant === "clip") {
        fromVars.clipPath = "inset(0% 0% 100% 0%)";
        fromVars.scale = 1.05;
        toVars.clipPath = "inset(0% 0% 0% 0%)";
        toVars.scale = 1;
        toVars.duration = duration * 1.3;
      }

      const targets =
        stagger !== undefined
          ? gsap.utils.toArray<HTMLElement>(el.children)
          : el;

      // Reveal wrapper, then animate the real targets (avoids FOUC flash).
      gsap.set(el, { opacity: 1 });
      gsap.set(targets, fromVars);
      gsap.to(targets, { ...toVars, stagger });
    },
    { scope: ref, dependencies: [variant, delay, duration, stagger, start] },
  );

  return (
    <Tag ref={ref} data-reveal className={className}>
      {children}
    </Tag>
  );
}
