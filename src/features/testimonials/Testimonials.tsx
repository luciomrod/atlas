import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedReveal } from "@/components/AnimatedReveal";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TESTIMONIALS } from "@/constants/content";

export function Testimonials() {
  return (
    <section className="bg-[#f6f7f9] py-section">
      <Container size="wide">
        <SectionHeading eyebrow={TESTIMONIALS.eyebrow} heading={TESTIMONIALS.heading} />

        <AnimatedReveal
          variant="fade-up"
          stagger={0.12}
          className="mt-16 grid gap-6 md:grid-cols-3 lg:mt-20 lg:gap-8"
        >
          {TESTIMONIALS.items.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </AnimatedReveal>
      </Container>
    </section>
  );
}
