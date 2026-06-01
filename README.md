# ATLAS Group — Premium Corporate Landing

An Awwwards-grade, cinematic corporate landing page for a fictional construction &
infrastructure holding. Built with Next.js 15 (App Router), TypeScript (strict),
Tailwind CSS v4, GSAP + ScrollTrigger, Lenis smooth scroll and Swiper.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
```

## Tech

- **Next.js 15 App Router** + **TypeScript** (`strict`, `noUncheckedIndexedAccess`, zero `any`)
- **Tailwind CSS v4** — CSS-first design tokens in `src/app/globals.css` (`@theme`)
- **GSAP + ScrollTrigger** — cinematic reveals, counters, parallax
- **Lenis** — global smooth scroll, driven by the GSAP ticker (single RAF loop)
- **Swiper** — projects carousel
- **next/font** (Manrope) · **next/image** (Unsplash via `remotePatterns`)

## Architecture

```
src/
  app/          layout, page, globals.css, robots.ts, sitemap.ts
  components/   reusable UI (Navbar, Footer, AnimatedReveal, StatCard, ...)
  features/     page sections (hero, intro, values, ... statement)
  hooks/        useCounter, useParallax
  lib/          gsap.ts (plugin registration), SmoothScroll.tsx (Lenis)
  constants/    site.ts, content.ts  ← all copy + asset URLs live here
  types/        shared interfaces
```

## Notes

- All copy and asset URLs are centralized in `src/constants/content.ts`. To swap any
  image or background video, edit `MEDIA` / section objects there — or point them at
  local files in `/public`.
- Background videos use Pexels CDN with Unsplash **poster** fallbacks, so the hero and
  statement sections degrade gracefully if a remote video is unavailable.
- All motion respects `prefers-reduced-motion` (animations are skipped and content
  shown instantly).
