import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { BusinessBlock } from "@/components/BusinessBlock";
import { BUSINESS_GROUPS } from "@/constants/content";

export function BusinessGroups() {
  return (
    <section id="groups" className="scroll-mt-24 bg-bg py-section">
      <Container size="wide">
        <SectionHeading
          eyebrow={BUSINESS_GROUPS.eyebrow}
          heading={BUSINESS_GROUPS.heading}
        />
      </Container>

      <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-40">
        {BUSINESS_GROUPS.items.map((group) => (
          <BusinessBlock key={group.id} {...group} />
        ))}
      </div>
    </section>
  );
}
