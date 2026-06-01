"use client";

import { useRef } from "react";
import { Container } from "@/components/Container";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { HERO, MEDIA } from "@/constants/content";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const items = gsap.utils.toArray<HTMLElement>("[data-hero-item]", el);
      const scrollCue = el.querySelector("[data-hero-scroll]");

      if (prefersReducedMotion()) {
        gsap.set([...items, scrollCue].filter(Boolean), { opacity: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(items, {
        opacity: 0,
        y: 40,
        duration: 1.2,
        stagger: 0.15,
        delay: 0.3,
      });
      if (scrollCue) {
        tl.from(scrollCue, { opacity: 0, duration: 1 }, "-=0.4");
      }

      // Subtle background drift as the hero leaves the viewport.
      const media = el.querySelector("[data-hero-media]");
      if (media) {
        gsap.to(media, {
          yPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex h-[100svh] min-h-[560px] items-center overflow-hidden bg-navy"
    >
      <div data-hero-media className="absolute inset-[-8%]" aria-hidden>
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={MEDIA.heroPoster}
        >
          <source src={MEDIA.heroVideo} type="video/mp4" />
        </video>
      </div>

      {/* Overlay for legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/45 to-navy/75"
        aria-hidden
      />

      <Container className="relative z-10">
        <div className="max-w-4xl">
          <p
            data-hero-item
            className="mb-6 text-sm font-medium uppercase tracking-[0.28em] text-white/70"
          >
            {HERO.eyebrow}
          </p>
          <h1
            data-hero-item
            className="text-balance text-display font-bold text-white"
          >
            {HERO.headline}
          </h1>
          <p
            data-hero-item
            className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 lg:text-xl"
          >
            {HERO.subheadline}
          </p>
          <div data-hero-item className="mt-10">
            <a
              href={HERO.cta.href}
              className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-navy transition-colors hover:bg-white/90"
            >
              {HERO.cta.label}
              <span
                aria-hidden
                className="transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </Container>

      {/* Scroll indicator */}
      <div
        data-hero-scroll
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
        aria-hidden
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.3em] text-white/60">
          Scroll
        </span>
        <span className="relative flex h-10 w-px overflow-hidden bg-white/25">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollCue_1.8s_ease-in-out_infinite] bg-white" />
        </span>
      </div>

      <style>{`
        @keyframes scrollCue {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}
