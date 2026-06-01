"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/constants/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[var(--ease-premium)] ${
        solid
          ? "border-b border-line bg-bg/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1480px] items-center justify-between px-6 sm:px-8 lg:h-20 lg:px-12"
      >
        <a
          href="#top"
          className={`text-lg font-bold tracking-[0.2em] transition-colors ${
            solid ? "text-ink" : "text-white"
          }`}
        >
          {SITE.shortName}
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors hover:opacity-60 ${
                  solid ? "text-ink" : "text-white/90"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href="#footer"
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
              solid
                ? "bg-navy text-white hover:bg-navy-700"
                : "bg-white text-navy hover:bg-white/90"
            }`}
          >
            Get in touch
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`relative z-50 flex h-10 w-10 items-center justify-center lg:hidden ${
            solid ? "text-ink" : "text-white"
          }`}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <div className="flex w-6 flex-col gap-1.5" aria-hidden>
            <span
              className={`h-px w-full bg-current transition-transform duration-300 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-current transition-transform duration-300 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden bg-bg transition-[max-height] duration-500 ease-[var(--ease-premium)] lg:hidden ${
          open ? "max-h-[100svh]" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 pb-8 pt-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-4 text-2xl font-semibold text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-6">
            <a
              href="#footer"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-navy px-6 py-4 text-center text-base font-semibold text-white"
            >
              Get in touch
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
