import type { NavLink, SocialLink } from "@/types";

export const SITE = {
  name: "ATLAS Group",
  shortName: "ATLAS",
  tagline: "Build for generations.",
  description:
    "ATLAS Group is a global construction and infrastructure holding building enduring value across energy, transport and the built environment.",
  url: "https://atlas-group.example.com",
  locale: "en_US",
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { label: "About", href: "#intro" },
  { label: "Difference", href: "#values" },
  { label: "Groups", href: "#groups" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#footer" },
] as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "X", href: "https://x.com" },
  { label: "YouTube", href: "https://www.youtube.com" },
] as const;
