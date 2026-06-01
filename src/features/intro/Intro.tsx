import Image from "next/image";
import { Container } from "@/components/Container";
import { AnimatedReveal } from "@/components/AnimatedReveal";
import { INTRO, MEDIA } from "@/constants/content";

export function Intro() {
  return (
    <section id="intro" className="scroll-mt-24 bg-navy py-section text-white">
      <Container size="wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          {/* Text */}
          <div className="lg:col-span-7">
            <AnimatedReveal variant="fade" duration={0.8}>
              <p className="mb-6 text-sm font-medium uppercase tracking-[0.22em] text-white/55">
                {INTRO.eyebrow}
              </p>
            </AnimatedReveal>
            <AnimatedReveal variant="fade-up">
              <h2 className="text-balance text-h2 font-semibold text-white">
                {INTRO.heading}
              </h2>
            </AnimatedReveal>
            <div className="mt-8 space-y-5">
              {INTRO.body.map((paragraph, i) => (
                <AnimatedReveal key={i} variant="fade-up" delay={0.1 + i * 0.05}>
                  <p className="max-w-xl text-lg leading-relaxed text-white/70">
                    {paragraph}
                  </p>
                </AnimatedReveal>
              ))}
            </div>
            <AnimatedReveal variant="fade-up" delay={0.2}>
              <a
                href={INTRO.cta.href}
                className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-white"
              >
                {INTRO.cta.label}
                <span
                  aria-hidden
                  className="transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </AnimatedReveal>
          </div>

          {/* Image */}
          <div className="lg:col-span-5">
            <AnimatedReveal
              variant="clip"
              className="relative overflow-hidden rounded-[var(--radius-card)]"
            >
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={MEDIA.introImage}
                  alt="Vertical view of a contemporary glass tower"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </AnimatedReveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
