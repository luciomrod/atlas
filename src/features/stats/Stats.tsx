import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { StatCard } from "@/components/StatCard";
import { STATS } from "@/constants/content";

export function Stats() {
  return (
    <section id="stats" className="scroll-mt-24 bg-bg py-section">
      <Container size="wide">
        <SectionHeading eyebrow={STATS.eyebrow} heading={STATS.heading} />
        <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-12 lg:mt-20 lg:grid-cols-4">
          {STATS.items.map((stat) => (
            <StatCard key={stat.id} {...stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
