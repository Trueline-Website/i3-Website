export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/about" },
  { label: "Our Group", href: "/#portfolio" },
  { label: "Future Outlook", href: "/#future" },
  { label: "Contact", href: "/#contact" },
] as const;

export const HERO_DATA = {
  eyebrow: "IMPACT · INNOVATION · INVESTMENT",
  headlineLines: [
    { text: "Building the ", italic: "future" },
    { text: "through strategic", italic: null },
    { text: "investment.", italic: null },
  ],
  description:
    "I3 Group is a diversified investment holding company building, integrating and incubating innovation-led enterprises across essential industries.",
  primaryCta: { label: "Explore Our Group", href: "#portfolio" },
  secondaryCta: { label: "Discover Our Vision", href: "#about" },
  pillars: [
    "Strategic Investment",
    "Diversified Portfolio",
    "Innovation-led Growth",
  ],
  image: {
    src: "/images/hero-architecture.jpg",
    alt: "Modern glass and steel architectural tower at twilight representing I3 Group's institutional presence",
  },
} as const;

export const ABOUT_DATA = {
  eyebrow: "01 / WHO WE ARE",
  headline: {
    prefix: "An investment platform built for ",
    italic: "tomorrow.",
  },
  leadParagraph:
    "Impact Innovation Investment (I3 GROUP) is a diversified investment holding company focused on building, integrating and incubating innovation-led operating companies across multiple essential industries.",
  bodyParagraph:
    "Through strategic capital, operational integration and long-term development, I3 Group brings together businesses across finance, construction, real estate, technology and media under a connected investment platform.",
  secondaryStatement:
    "Our approach combines strategic vision with operational execution, enabling our companies to pursue opportunities within their respective industries while contributing to a broader group vision.",
  image: {
    src: "/images/about-architecture.jpg",
    alt: "Minimalist contemporary corporate headquarters facade at dusk",
  },
} as const;

export const PHILOSOPHY_DATA = {
  eyebrow: "02 / OUR APPROACH",
  headline: "How we create lasting value.",
  supportingText:
    "Our investment philosophy is built around three interconnected principles.",
  principles: [
    {
      number: "01",
      title: "INVEST",
      description:
        "Deploy strategic capital into essential industries and businesses with long-term growth potential.",
    },
    {
      number: "02",
      title: "INTEGRATE",
      description:
        "Connect operational capabilities, governance and strategic resources across our family of companies.",
    },
    {
      number: "03",
      title: "INCUBATE",
      description:
        "Build and develop innovation-led enterprises that respond to emerging market opportunities.",
    },
  ],
} as const;

export const FUTURE_DATA = {
  eyebrow: "05 / LOOKING AHEAD",
  headline: {
    prefix: "Beyond today's ",
    italic: "opportunities.",
  },
  description:
    "I3 Group continues to explore opportunities to expand its operating ecosystem through strategic partnerships, new business development and innovation-led ventures.",
  focusAreas: [
    {
      label: "EXPANSION",
      title: "Strategic Expansion",
      description:
        "Evaluating high-potential markets and essential sectors where our holding platform can establish long-term institutional value.",
    },
    {
      label: "OPPORTUNITIES",
      title: "Emerging Business Opportunities",
      description:
        "Identifying structural shifts across industries to position our operating companies ahead of evolving demand.",
    },
    {
      label: "VENTURES",
      title: "Innovation-led Ventures",
      description:
        "Incubating next-generation capabilities that combine operational discipline with modern technology.",
    },
    {
      label: "ALLIANCES",
      title: "Partnership Development",
      description:
        "Collaborating with aligned institutional investors, operators and industry leaders on shared growth initiatives.",
    },
  ],
  image: {
    src: "/images/hero-architecture.jpg",
    alt: "Futuristic glass architectural pavilion overlooking calm water at night",
  },
} as const;

export const CONTACT_DATA = {
  headline: {
    prefix: "Let's build what ",
    italic: "comes next.",
  },
  description:
    "We welcome conversations with strategic partners, investors and organizations aligned with our vision for long-term growth and innovation.",
  primaryCta: { label: "Get in Touch", href: "#contact" },
  secondaryCta: { label: "Explore Our Group", href: "#portfolio" },
} as const;
