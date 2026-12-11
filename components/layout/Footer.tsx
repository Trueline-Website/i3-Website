import Link from "next/link";
import { NAV_LINKS } from "@/data/group";
import { PORTFOLIO_CATEGORIES } from "@/data/portfolio";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com",
    svg: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com",
    svg: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    svg: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[#263148] bg-[#070D20] text-[#F5F5F2]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="flex flex-col justify-between gap-14 lg:flex-row lg:items-end">
          {/* Left: Big Crisp i3 Display + Socials */}
          <div>
            <Link
              href="#home"
              className="inline-block font-display text-7xl font-bold leading-none tracking-[-0.04em] text-[#F5F5F2] transition-colors duration-300 hover:text-[#C7B58C] sm:text-8xl lg:text-9xl"
            >
              i3<span className="text-[#C7B58C]">.</span>
            </Link>
            <p className="mt-4 font-display text-xs font-medium uppercase tracking-[0.26em] text-[#A0A9B8]">
              Impact · Innovation · Investment
            </p>

            <div className="mt-7 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`I3 Group on ${social.name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#263148] bg-[#0D162B] text-[#A0A9B8] transition-all duration-300 hover:border-[#C7B58C] hover:text-[#C7B58C]"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Navigation & Portfolio Verticals */}
          <div className="grid gap-10 sm:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-[#739ACB]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#A0A9B8] transition-colors duration-200 hover:text-[#F5F5F2]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-[#739ACB]">
                Portfolio Verticals
              </h3>
              <ul className="mt-4 space-y-2.5">
                {PORTFOLIO_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href="#sectors"
                      className="text-sm text-[#A0A9B8] transition-colors duration-200 hover:text-[#F5F5F2]"
                    >
                      {cat.category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#263148] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs tracking-[0.06em] text-[#A0A9B8]">
            © 2026 I3 Group. All Rights Reserved.
          </p>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#A0A9B8]/70">
            Invest · Integrate · Incubate
          </p>
        </div>
      </div>
    </footer>
  );
}
