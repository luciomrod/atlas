import Image from "next/image";
import type { Project } from "@/types";

export function ProjectCard({ title, category, location, image, imageAlt }: Project) {
  return (
    <article className="group relative overflow-hidden rounded-[var(--radius-card)] bg-navy">
      <div className="relative aspect-[3/4] w-full overflow-hidden sm:aspect-[4/5]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(max-width: 768px) 80vw, (max-width: 1200px) 45vw, 30vw"
          className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-premium)] group-hover:scale-[1.06]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent"
          aria-hidden
        />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-7">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
          {category} · {location}
        </p>
        <h3 className="mt-2 text-h3 font-semibold text-white">{title}</h3>
      </div>
    </article>
  );
}
