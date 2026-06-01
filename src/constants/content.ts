import type {
  BusinessGroup,
  FooterColumn,
  Project,
  Stat,
  Testimonial,
  ValueItem,
} from "@/types";

/* ------------------------------------------------------------------ */
/*  Assets                                                             */
/*  Single source of truth. Swap any URL here (or point to /public).   */
/* ------------------------------------------------------------------ */

/** Build an optimized Unsplash URL. */
const ux = (id: string, w = 1600): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const MEDIA = {
  // Background videos (Pexels CDN). Posters cover load gaps gracefully.
  heroVideo:
    "https://videos.pexels.com/video-files/3214448/3214448-uhd_3840_2160_25fps.mp4",
  heroPoster: ux("1503387762-592deb58ef4e", 1920),
  statementVideo:
    "https://videos.pexels.com/video-files/2169880/2169880-uhd_3840_2160_30fps.mp4",
  statementPoster: ux("1518005020951-eccb494ad742", 1920),

  introImage: ux("1486406146926-c627a92ad1ab", 1200),
  ownershipImage: ux("1581094794329-c8112a89af12", 1920),
} as const;

/* ------------------------------------------------------------------ */
/*  Copy                                                               */
/* ------------------------------------------------------------------ */

export const HERO = {
  eyebrow: "ATLAS Group",
  headline: "Build for generations.",
  subheadline:
    "A global construction and infrastructure holding shaping the energy, transport and built environment the next century depends on.",
  cta: { label: "Discover Atlas", href: "#intro" },
} as const;

export const INTRO = {
  eyebrow: "Who we are",
  heading:
    "We bring together the people, capital and craft to deliver infrastructure that endures.",
  body: [
    "For more than a century, Atlas has partnered with cities, governments and industry to build the foundations of modern life — from transit networks and clean energy to the places where communities gather.",
    "We operate as a federation of specialist companies, united by a single conviction: that the work we leave behind should be worthy of the generations who inherit it.",
  ],
  cta: { label: "Our story", href: "#values" },
} as const;

export const VALUES = {
  eyebrow: "Why Atlas",
  heading: "The Atlas difference.",
  intro:
    "Legacy, collaboration and ownership define how we work — and why our partners stay with us for decades.",
  items: [
    {
      id: "legacy",
      title: "Legacy",
      description:
        "We measure success in decades, not quarters — building assets designed to serve communities long after we hand over the keys.",
      image: ux("1496307653780-42ee777d4833", 900),
      imageAlt: "Modern building facade viewed from below",
      cta: "Read more",
    },
    {
      id: "collaboration",
      title: "Collaboration",
      description:
        "Our specialist companies share knowledge, talent and ambition, turning complex programmes into seamless delivery.",
      image: ux("1487958449943-2429e8be8625", 900),
      imageAlt: "Steel and glass structure against the sky",
      cta: "Read more",
    },
    {
      id: "ownership",
      title: "Ownership",
      description:
        "As an employee-owned group, every Atlas team member has a stake in the outcome — and a reason to care about the detail.",
      image: ux("1431576901776-e539bd916ba2", 900),
      imageAlt: "Architectural concrete and glass detail",
      cta: "Read more",
    },
  ] satisfies readonly ValueItem[],
} as const;

export const OWNERSHIP = {
  eyebrow: "Employee ownership",
  heading: "Owned by the people who build it.",
  body: "When the people doing the work also own the company, standards rise. Sixteen thousand colleagues share in the success of Atlas — and in the responsibility of getting it right, on every site, every day.",
  cta: { label: "How ownership works", href: "#stats" },
} as const;

export const STATS = {
  eyebrow: "Atlas in numbers",
  heading: "Scale that delivers.",
  items: [
    { id: "revenue", value: 18, prefix: "$", suffix: "B", label: "Annual revenue" },
    { id: "companies", value: 21, suffix: "", label: "Operating companies" },
    { id: "people", value: 16, suffix: "K", label: "Employee owners" },
    { id: "growth", value: 20, suffix: "%", label: "Year-on-year growth" },
  ] satisfies readonly Stat[],
} as const;

export const BUSINESS_GROUPS = {
  eyebrow: "What we do",
  heading: "Two groups, one ambition.",
  items: [
    {
      id: "construction",
      eyebrow: "Atlas Construction",
      title: "Landmark building for a changing world.",
      description:
        "From cultural institutions to commercial districts, our construction group delivers ambitious architecture with precision, safety and craft at scale.",
      image: ux("1545459720-aac8509eb02c", 1400),
      imageAlt: "Aerial view of a highway interchange at dusk",
      cta: "Explore construction",
      reversed: false,
    },
    {
      id: "infrastructure",
      eyebrow: "Atlas Infrastructure",
      title: "The networks that move and power nations.",
      description:
        "Transit, energy and water — we design, build and operate the long-life infrastructure that keeps economies running and communities connected.",
      image: ux("1466611653911-95081537e5b7", 1400),
      imageAlt: "Wind turbines on a green hillside",
      cta: "Explore infrastructure",
      reversed: true,
    },
  ] satisfies readonly BusinessGroup[],
} as const;

export const PROJECTS = {
  eyebrow: "Selected work",
  heading: "Projects that define skylines.",
  items: [
    {
      id: "p1",
      title: "Meridian Transit Hub",
      category: "Infrastructure",
      location: "Singapore",
      image: ux("1449157291145-7efd050a4d0e", 1200),
      imageAlt: "Sweeping modern transit station architecture",
    },
    {
      id: "p2",
      title: "Northgate Cultural Centre",
      category: "Construction",
      location: "London, UK",
      image: ux("1496307653780-42ee777d4833", 1200),
      imageAlt: "Contemporary cultural building facade",
    },
    {
      id: "p3",
      title: "Solana Energy Park",
      category: "Energy",
      location: "Andalusia, Spain",
      image: ux("1509391366360-2e959784a276", 1200),
      imageAlt: "Rows of solar panels at sunset",
    },
    {
      id: "p4",
      title: "Harbour Crossing",
      category: "Infrastructure",
      location: "Sydney, Australia",
      image: ux("1545459720-aac8509eb02c", 1200),
      imageAlt: "Long-span bridge over water",
    },
    {
      id: "p5",
      title: "Vertex Tower",
      category: "Construction",
      location: "Dubai, UAE",
      image: ux("1486406146926-c627a92ad1ab", 1200),
      imageAlt: "Glass skyscraper reaching into the sky",
    },
  ] satisfies readonly Project[],
} as const;

export const TESTIMONIALS = {
  eyebrow: "In their words",
  heading: "Trusted on the work that matters.",
  items: [
    {
      id: "t1",
      quote:
        "Atlas delivered a generational piece of infrastructure on time and beyond the brief. Their teams treated our city as if it were their own.",
      author: "Elena Vossberg",
      role: "Director of Transport, City of Meridian",
    },
    {
      id: "t2",
      quote:
        "What sets Atlas apart is ownership — everyone on site behaves like a partner with something to lose. It changes the quality of everything.",
      author: "Marcus Adeyemi",
      role: "Programme Lead, National Energy Authority",
    },
    {
      id: "t3",
      quote:
        "A rare combination of scale and care. They engineer the complex calmly, and they never lose sight of the people who will use what they build.",
      author: "Sophie Laurent",
      role: "Principal Architect, Laurent Studio",
    },
  ] satisfies readonly Testimonial[],
} as const;

export const STATEMENT = {
  eyebrow: "Our purpose",
  heading: "Pursuing a greater kind of value.",
  body: "Beyond the balance sheet lies the value that lasts — the bridge a child crosses to school, the grid that keeps a hospital running, the skyline a city is proud of. That is the value Atlas pursues.",
} as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "#intro" },
      { label: "The Atlas difference", href: "#values" },
      { label: "Ownership", href: "#stats" },
      { label: "Careers", href: "#footer" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Construction", href: "#groups" },
      { label: "Infrastructure", href: "#groups" },
      { label: "Energy", href: "#groups" },
      { label: "Operations", href: "#groups" },
    ],
  },
  {
    title: "Projects",
    links: [
      { label: "Selected work", href: "#projects" },
      { label: "Case studies", href: "#projects" },
      { label: "Sectors", href: "#groups" },
      { label: "Awards", href: "#projects" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Get in touch", href: "mailto:hello@atlas-group.example.com" },
      { label: "Media enquiries", href: "#footer" },
      { label: "Offices", href: "#footer" },
      { label: "Newsletter", href: "#footer" },
    ],
  },
] as const;
