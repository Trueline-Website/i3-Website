export interface PortfolioCategory {
  id: string;
  category: string;
  companies: string[];
}

export const PORTFOLIO_HEADER = {
  eyebrow: "04 / OUR PORTFOLIO",
  headline: "One vision. A family of companies.",
  description:
    "I3 Group brings together specialized operating companies across essential industries through a connected investment holding platform.",
  parentEntity: {
    name: "I3 GROUP",
    subtitle: "Parent Holding Company — Impact Innovation Investment",
  },
} as const;

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  {
    id: "finance",
    category: "FINANCE & INVESTMENT",
    companies: ["IDFIC", "Sustainable Investment Capital Ltd"],
  },
  {
    id: "construction",
    category: "CONSTRUCTION & EPC",
    companies: [
      "Strategic Partners Turnkey Projects LLC",
      "Mittura Building Contracting LLC",
    ],
  },
  {
    id: "realestate",
    category: "REAL ESTATE & URBAN TECH",
    companies: ["Solvita Living LLC", "Dezzex Technologies LLC FZ"],
  },
  {
    id: "media",
    category: "MEDIA & MARKETING",
    companies: ["IVAH Media Marketing LLC"],
  },
];
