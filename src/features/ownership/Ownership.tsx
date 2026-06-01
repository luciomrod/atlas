import Image from "next/image";
import { Container } from "@/components/Container";
import { AnimatedReveal } from "@/components/AnimatedReveal";
import { OWNERSHIP, MEDIA } from "@/constants/content";

export function Ownership() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden bg-navy py-section">
      <Image
        src={MEDIA.ownershipImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/30"
        aria-hidden
      />

      <Container size="wide" className="relative z-10">
        <div className="max-w-2xl">
          <AnimatedReveal variant="fade" duration={1.2}>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.22em] text-white/60">
              {OWNERSHIP.eyebrow}
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" duration={1.4}>
            <h2 className="text-balance text-h2 font-semibold text-white">
              {OWNERSHIP.heading}
            </h2>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" duration={1.4} delay={0.15}>
            <p className="mt-8 text-lg leading-relaxed text-white/75 lg:text-xl">
              {OWNERSHIP.body}
            </p>
          </AnimatedReveal>
          <AnimatedReveal variant="fade-up" duration={1.2} delay={0.3}>
            <a
              href={OWNERSHIP.cta.href}
              className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-white"
            >
              {OWNERSHIP.cta.label}
              <span
                aria-hidden
                className="transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </AnimatedReveal>
        </div>
      </Container>
    </section>
  );
}
