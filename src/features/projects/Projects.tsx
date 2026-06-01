"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard, Mousewheel } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper/types";
import "swiper/css";

import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECTS } from "@/constants/content";

export function Projects() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section id="projects" className="scroll-mt-24 overflow-hidden bg-bg py-section">
      <Container size="wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow={PROJECTS.eyebrow} heading={PROJECTS.heading} />

          {/* Minimalist navigation */}
          <div className="flex gap-3">
            <button
              type="button"
              aria-label="Previous projects"
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-navy hover:text-navy"
            >
              <span aria-hidden>←</span>
            </button>
            <button
              type="button"
              aria-label="Next projects"
              onClick={() => swiperRef.current?.slideNext()}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-navy hover:text-navy"
            >
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </Container>

      <div className="mt-14 lg:mt-20">
        <Swiper
          modules={[A11y, Keyboard, Mousewheel]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          grabCursor
          keyboard={{ enabled: true }}
          mousewheel={{ forceToAxis: true }}
          speed={700}
          slidesPerView={1.15}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 1.8, spaceBetween: 24 },
            1024: { slidesPerView: 2.6, spaceBetween: 28 },
            1440: { slidesPerView: 3.2, spaceBetween: 32 },
          }}
          className="!px-6 sm:!px-8 lg:!px-12"
        >
          {PROJECTS.items.map((project) => (
            <SwiperSlide key={project.id} className="!h-auto">
              <ProjectCard {...project} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
