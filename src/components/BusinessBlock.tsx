"use client";

import Image from "next/image";
import { Container } from "@/components/Container";
import { AnimatedReveal } from "@/components/AnimatedReveal";
import { useParallax } from "@/hooks/useParallax";
import type { BusinessGroup } from "@/types";

export function BusinessBlock({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  cta,
  reversed,
}: BusinessGroup) {
  const parallaxRef = useParallax<HTMLDivElement>({ amount: 0.12 });

  return (
    <Container size="wide">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <AnimatedReveal
          variant="clip"
          className={`relative overflow-hidden rounded-[var(--radius-card)] ${
            reversed ? "lg:order-1" : "lg:order-2"
          }`}
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-[5/6]">
            {/* Oversized inner wrapper so parallax drift never reveals edges */}
            <div ref={parallaxRef} className="absolute inset-[-12%]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </AnimatedReveal>

        {/* Text */}
        <div className={reversed ? "lg:order-2" : "lg:order-1"}>
          <AnimatedReveal variant="fade" duration={0.8}>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-gray">
              {eyebrow}
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up">
            <h3 className="text-balance text-h2 font-semibold text-ink">{title}</h3>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-gray">
              {description}
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" delay={0.2}>
            <a
              href="#projects"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-navy"
            >
              {cta}
              <span
                aria-hidden
                className="transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </AnimatedReveal>
        </div>
      </div>
    </Container>
  );
}
