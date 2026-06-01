import Image from "next/image";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedReveal } from "@/components/AnimatedReveal";
import { VALUES } from "@/constants/content";

export function Values() {
  return (
    <section id="values" className="scroll-mt-24 bg-bg py-section">
      <Container size="wide">
        <SectionHeading
          eyebrow={VALUES.eyebrow}
          heading={VALUES.heading}
          intro={VALUES.intro}
        />

        <AnimatedReveal
          variant="fade-up"
          stagger={0.12}
          className="mt-16 grid gap-8 md:grid-cols-3 lg:mt-20"
        >
          {VALUES.items.map((item) => (
            <article key={item.id} className="group flex flex-col">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-card)]">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-premium)] group-hover:scale-105"
                />
              </div>
              <h3 className="mt-7 text-h3 font-semibold text-ink">{item.title}</h3>
              <p className="mt-4 flex-1 leading-relaxed text-gray">
                {item.description}
              </p>
              <a
                href="#groups"
                className="group/cta mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-navy"
              >
                {item.cta}
                <span
                  aria-hidden
                  className="transition-transform duration-500 ease-[var(--ease-premium)] group-hover/cta:translate-x-1"
                >
                  →
                </span>
              </a>
            </article>
          ))}
        </AnimatedReveal>
      </Container>
    </section>
  );
}
