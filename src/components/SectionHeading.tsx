import { AnimatedReveal } from "@/components/AnimatedReveal";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  intro?: string;
  /** Visual theme for placement over light or dark backgrounds. */
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  heading,
  intro,
  tone = "dark",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isLight = tone === "light";
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl ${alignment} ${className}`}>
      {eyebrow ? (
        <AnimatedReveal variant="fade" duration={0.8}>
          <p
            className={`mb-5 text-sm font-medium uppercase tracking-[0.22em] ${
              isLight ? "text-white/60" : "text-gray"
            }`}
          >
            {eyebrow}
          </p>
        </AnimatedReveal>
      ) : null}

      <AnimatedReveal variant="fade-up" duration={1}>
        <h2
          className={`text-balance text-h2 font-semibold ${
            isLight ? "text-white" : "text-ink"
          }`}
        >
          {heading}
        </h2>
      </AnimatedReveal>

      {intro ? (
        <AnimatedReveal variant="fade-up" delay={0.1} duration={1}>
          <p
            className={`mt-6 text-lg leading-relaxed ${
              isLight ? "text-white/70" : "text-gray"
            }`}
          >
            {intro}
          </p>
        </AnimatedReveal>
      ) : null}
    </div>
  );
}
