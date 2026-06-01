export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface ValueItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly cta: string;
}

export interface Stat {
  readonly id: string;
  /** Numeric target the counter animates to. */
  readonly value: number;
  /** Rendered before the number, e.g. "$". */
  readonly prefix?: string;
  /** Rendered after the number, e.g. "B", "K", "%". */
  readonly suffix?: string;
  readonly label: string;
}

export interface BusinessGroup {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly cta: string;
  /** When true, image renders on the left (alternating layout). */
  readonly reversed: boolean;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly location: string;
  readonly image: string;
  readonly imageAlt: string;
}

export interface Testimonial {
  readonly id: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
}

export interface FooterColumn {
  readonly title: string;
  readonly links: readonly NavLink[];
}

export interface SocialLink {
  readonly label: string;
  readonly href: string;
}
