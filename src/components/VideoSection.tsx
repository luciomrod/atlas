"use client";

import { useRef } from "react";
import { Container } from "@/components/Container";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

interface VideoSectionProps {
  videoSrc: string;
  poster: string;
  eyebrow: string;
  heading: string;
  body?: string;
}

/**
 * Epic, fullscreen video statement. Background video drifts slowly (parallax),
 * text reveals very slowly. Falls back to the poster image if the video
 * cannot load.
 */
export function VideoSection({
  videoSrc,
  poster,
  eyebrow,
  heading,
  body,
}: VideoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || prefersReducedMotion()) return;

      const video = section.querySelector<HTMLElement>("[data-parallax-media]");
      const content = section.querySelector<HTMLElement>("[data-statement-content]");

      if (video) {
        gsap.fromTo(
          video,
          { yPercent: -8, scale: 1.1 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      if (content) {
        gsap.from(content.children, {
          opacity: 0,
          y: 40,
          duration: 1.6,
          ease: "power3.out",
          stagger: 0.18,
          scrollTrigger: { trigger: section, start: "top 60%", once: true },
        });
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy"
    >
      <div data-parallax-media className="absolute inset-[-10%]" aria-hidden>
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </div>

      <div className="absolute inset-0 bg-navy/65" aria-hidden />

      <Container className="relative z-10">
        <div data-statement-content className="max-w-4xl">
          <p className="mb-6 text-sm font-medium uppercase tracking-[0.22em] text-white/60">
            {eyebrow}
          </p>
          <h2 className="text-balance text-display font-semibold text-white">
            {heading}
          </h2>
          {body ? (
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75 lg:text-xl">
              {body}
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
