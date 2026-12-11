"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PHILOSOPHY_DATA } from "@/data/group";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import {
  ANIMATION_CONFIG,
  prefersReducedMotion,
} from "@/components/animations/animationConfig";

export function PhilosophySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".philosophy-header",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: ANIMATION_CONFIG.duration.medium,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".philosophy-monolith",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: ".philosophy-monoliths",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="approach"
      ref={sectionRef}
      className="border-t border-[#263148] bg-[#0D162B] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Editorial Header */}
        <div className="philosophy-header flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel text={PHILOSOPHY_DATA.eyebrow} />
            <h2 className="mt-6 font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-[#F5F5F2] sm:text-5xl">
              {PHILOSOPHY_DATA.headline}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A0A9B8] lg:text-base">
            {PHILOSOPHY_DATA.supportingText}
          </p>
        </div>

        {/* Architectural Monoliths */}
        <div className="philosophy-monoliths mt-16 grid gap-6 lg:grid-cols-3 lg:gap-8">
          {PHILOSOPHY_DATA.principles.map((item) => (
            <article
              key={item.number}
              className="philosophy-monolith group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-lg border border-[#263148] bg-[#070D20] p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C7B58C]/70 sm:p-10 lg:min-h-[400px]"
            >
              {/* Subtle top-to-bottom champagne accent line */}
              <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#C7B58C] to-[#739ACB] transition-transform duration-500 group-hover:scale-x-100" />

              {/* Oversized watermarked numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 right-5 font-serif text-[7.5rem] font-normal italic leading-none text-[#101A30] transition-all duration-500 group-hover:scale-105 group-hover:text-[#1A2744]"
              >
                {item.number}
              </span>

              {/* Top row */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-display text-xs font-semibold tracking-[0.24em] text-[#C7B58C]">
                  {item.number}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#263148] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C7B58C]" />
              </div>

              {/* Bottom content */}
              <div className="relative z-10 mt-16">
                <h3 className="font-display text-2xl font-semibold uppercase tracking-[0.18em] text-[#F5F5F2] transition-colors duration-300 group-hover:text-[#C7B58C]">
                  {item.title}
                </h3>
                <div className="mt-4 h-px w-10 bg-[#263148] transition-all duration-500 group-hover:w-20 group-hover:bg-[#C7B58C]" />
                <p className="mt-5 text-sm leading-relaxed text-[#A0A9B8] transition-colors duration-300 group-hover:text-[#F5F5F2]/90">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
