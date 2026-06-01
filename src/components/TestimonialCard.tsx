import type { Testimonial } from "@/types";

export function TestimonialCard({ quote, author, role }: Testimonial) {
  return (
    <figure className="flex h-full flex-col justify-between rounded-[var(--radius-card)] border border-line bg-bg p-8 lg:p-10">
      <blockquote className="text-balance text-lg leading-relaxed text-ink lg:text-xl">
        <span aria-hidden className="block text-4xl leading-none text-navy/25">
          &ldquo;
        </span>
        <p className="mt-3">{quote}</p>
      </blockquote>
      <figcaption className="mt-8 border-t border-line pt-6">
        <p className="font-semibold text-ink">{author}</p>
        <p className="mt-1 text-sm text-gray">{role}</p>
      </figcaption>
    </figure>
  );
}
