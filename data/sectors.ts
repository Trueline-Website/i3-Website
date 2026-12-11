export interface Sector {
  id: string;
  number: string;
  name: string;
  companies: string[];
  description: string;
  image: string;
  imageAlt: string;
}

export const SECTORS_HEADER = {
  eyebrow: "03 / WHERE WE OPERATE",
  headline: "Four strategic pillars. One connected vision.",
  description:
    "Our diversified portfolio spans essential industries, combining financial capabilities, infrastructure expertise, technology and communication.",
} as const;

export const SECTORS: Sector[] = [
  {
    id: "finance-investment",
    number: "01",
    name: "FINANCE & INVESTMENT",
    companies: ["IDFIC", "Sustainable Investment Capital Ltd"],
    description:
      "Supporting development finance, international capital deployment and asset management through specialized financial platforms.",
    image: "/images/sector-finance.jpg",
    imageAlt: "International financial district skyline at blue hour",
  },
  {
    id: "construction-epc",
    number: "02",
    name: "CONSTRUCTION & EPC",
    companies: [
      "Strategic Partners Turnkey Projects LLC",
      "Mittura Building Contracting LLC",
    ],
    description:
      "Delivering infrastructure, turnkey projects, general contracting and mechanical, electrical and plumbing capabilities.",
    image: "/images/about-architecture.jpg",
    imageAlt: "Modern civil engineering and infrastructure structure at dusk",
  },
  {
    id: "real-estate-urban-tech",
    number: "03",
    name: "REAL ESTATE & URBAN TECH",
    companies: ["Solvita Living LLC", "Dezzex Technologies LLC FZ"],
    description:
      "Connecting real estate opportunities with advanced technology, AI-driven vision systems and urban innovation.",
    image: "/images/hero-architecture.jpg",
    imageAlt: "Contemporary luxury residential tower and urban plaza at twilight",
  },
  {
    id: "media-marketing",
    number: "04",
    name: "MEDIA & MARKETING",
    companies: ["IVAH Media Marketing LLC"],
    description:
      "Developing media, marketing and communication capabilities that strengthen brands and business engagement.",
    image: "/images/sector-finance.jpg",
    imageAlt: "Contemporary dark minimalist architectural media studio",
  },
];
