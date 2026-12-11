"use client";

import { useRef } from "react";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_HEADER } from "@/data/portfolio";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import {
  ANIMATION_CONFIG,
  prefersReducedMotion,
} from "@/components/animations/animationConfig";

export function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Entrance animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".portfolio-tree",
          start: "top 78%",
          once: true,
        },
      });

      tl.fromTo(
        ".portfolio-parent",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: ANIMATION_CONFIG.ease.institutional,
        }
      ).fromTo(
        ".portfolio-node",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: ANIMATION_CONFIG.ease.institutional,
        },
        "-=0.3"
      );

      // True running light beads traveling along the lines infinitely
      const runTl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0,
      });

      runTl
        // 1. Single light bead runs down from I3 GROUP (y: 0 -> 48)
        .set(".bead-stem", { attr: { cx: 500, cy: 0 }, opacity: 1 })
        .to(".bead-stem", {
          attr: { cy: 48 },
          duration: 0.55,
          ease: "power1.in",
        })
        .set(".bead-stem", { opacity: 0 })

        // 2. Splits into 4 beads traveling horizontally to each column's X at the exact same time
        .set(".bead-1, .bead-2, .bead-3, .bead-4", {
          attr: { cx: 500, cy: 48 },
          opacity: 1,
        })
        .to(
          ".bead-1",
          { attr: { cx: 125 }, duration: 0.65, ease: "power2.out" },
          "split"
        )
        .to(
          ".bead-2",
          { attr: { cx: 375 }, duration: 0.65, ease: "power2.out" },
          "split"
        )
        .to(
          ".bead-3",
          { attr: { cx: 625 }, duration: 0.65, ease: "power2.out" },
          "split"
        )
        .to(
          ".bead-4",
          { attr: { cx: 875 }, duration: 0.65, ease: "power2.out" },
          "split"
        )

        // 3. All 4 beads drop down into their cards at the exact same time
        .to(
          ".bead-1, .bead-2, .bead-3, .bead-4",
          { attr: { cy: 96 }, duration: 0.35, ease: "power1.in" },
          "split+=0.65"
        )

        // 4. All 4 cards illuminate simultaneously as the light arrives
        .to(
          ".portfolio-card-inner-glow",
          {
            borderColor: "rgba(115, 154, 203, 0.9)",
            boxShadow: "0 0 28px -4px rgba(115, 154, 203, 0.45)",
            duration: 0.35,
          },
          "split+=0.9"
        )
        .to(
          ".bead-1, .bead-2, .bead-3, .bead-4",
          { opacity: 0, duration: 0.3 },
          "split+=1.0"
        )
        .to(
          ".portfolio-card-inner-glow",
          {
            borderColor: "#263148",
            boxShadow: "0 0 0 0 rgba(199, 181, 140, 0)",
            duration: 0.7,
          },
          "+=0.15"
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="border-t border-[#263148] bg-[#0D162B] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <SectionLabel text={PORTFOLIO_HEADER.eyebrow} />
          <h2 className="mt-6 font-display text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[#F5F5F2] sm:text-4xl lg:whitespace-nowrap lg:text-5xl">
            {PORTFOLIO_HEADER.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A0A9B8]">
            {PORTFOLIO_HEADER.description}
          </p>
        </div>

        {/* Organizational Hierarchy Diagram */}
        <div className="portfolio-tree mt-16 lg:mt-20">
          {/* Parent Holding Entity */}
          <div className="flex justify-center">
            <div className="portfolio-parent relative w-full max-w-md rounded-lg border border-[#C7B58C]/80 bg-[#101A30] px-8 py-6 text-center shadow-[0_0_32px_-8px_rgba(199,181,140,0.25)]">
              <p className="font-display text-xl font-semibold tracking-[0.22em] text-[#F5F5F2]">
                {PORTFOLIO_HEADER.parentEntity.name}
              </p>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-[#C7B58C]">
                {PORTFOLIO_HEADER.parentEntity.subtitle}
              </p>
            </div>
          </div>

          {/* Desktop SVG Circuit with Running Light Beads */}
          <div className="hidden w-full lg:block" aria-hidden="true">
            <svg
              viewBox="0 0 1000 96"
              fill="none"
              preserveAspectRatio="none"
              className="h-24 w-full overflow-visible"
            >
              <defs>
                <filter
                  id="light-bead-glow"
                  x="-100%"
                  y="-100%"
                  width="300%"
                  height="300%"
                >
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Base Structural Lines */}
              <path d="M500 0 V48" stroke="#263148" strokeWidth="1.5" />
              <path d="M125 48 H875" stroke="#263148" strokeWidth="1.5" />
              <path d="M125 48 V96" stroke="#263148" strokeWidth="1.5" />
              <path d="M375 48 V96" stroke="#263148" strokeWidth="1.5" />
              <path d="M625 48 V96" stroke="#263148" strokeWidth="1.5" />
              <path d="M875 48 V96" stroke="#263148" strokeWidth="1.5" />

              {/* Running Light Beads */}
              <circle
                cx="500"
                cy="0"
                r="4"
                fill="#93C5FD"
                filter="url(#light-bead-glow)"
                className="bead-stem opacity-0"
              />
              <circle
                cx="500"
                cy="48"
                r="3.5"
                fill="#739ACB"
                filter="url(#light-bead-glow)"
                className="bead-1 opacity-0"
              />
              <circle
                cx="500"
                cy="48"
                r="3.5"
                fill="#739ACB"
                filter="url(#light-bead-glow)"
                className="bead-2 opacity-0"
              />
              <circle
                cx="500"
                cy="48"
                r="3.5"
                fill="#739ACB"
                filter="url(#light-bead-glow)"
                className="bead-3 opacity-0"
              />
              <circle
                cx="500"
                cy="48"
                r="3.5"
                fill="#739ACB"
                filter="url(#light-bead-glow)"
                className="bead-4 opacity-0"
              />
            </svg>
          </div>

          {/* Mobile Vertical Connector */}
          <div className="flex justify-center lg:hidden" aria-hidden="true">
            <div className="h-8 w-px bg-gradient-to-b from-[#C7B58C] to-[#263148]" />
          </div>

          {/* Four Vertical Categories */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {PORTFOLIO_CATEGORIES.map((group) => (
              <div key={group.id} className="portfolio-node flex flex-col">
                <div className="portfolio-card-inner-glow flex h-full flex-col rounded-lg border border-[#263148] bg-[#070D20] p-6 transition-colors duration-300 hover:border-[#C7B58C]/80">
                  <div className="border-b border-[#263148] pb-4">
                    <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#739ACB]">
                      {group.category}
                    </h3>
                  </div>

                  <ul className="mt-5 flex flex-1 flex-col gap-3">
                    {group.companies.map((company) => (
                      <li
                        key={company}
                        className="rounded-md border border-[#263148]/80 bg-[#101A30]/70 px-4 py-3.5 text-sm font-medium text-[#F5F5F2] transition-colors duration-300 hover:border-[#C7B58C]/60"
                      >
                        {company}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
