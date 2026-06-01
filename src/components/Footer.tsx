import { Container } from "@/components/Container";
import { FOOTER_COLUMNS } from "@/constants/content";
import { SITE, SOCIAL_LINKS } from "@/constants/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="scroll-mt-24 bg-navy text-white">
      <Container size="wide" className="py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-10">
          {/* Brand */}
          <div>
            <p className="text-2xl font-bold tracking-[0.18em]">{SITE.shortName}</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              {SITE.description}
            </p>
            <ul className="mt-7 flex flex-wrap gap-4">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-white/70 transition-colors hover:text-white"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-white/75 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-sm text-white/55 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
