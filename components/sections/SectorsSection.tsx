"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SECTORS, SECTORS_HEADER } from "@/data/sectors";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import {
  ANIMATION_CONFIG,
  prefersReducedMotion,
} from "@/components/animations/animationConfig";

export function SectorsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".sectors-header",
        { y: 26, opacity: 0 },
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
        ".sector-pillar",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: ".sectors-pillars",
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
      id="sectors"
      ref={sectionRef}
      className="border-t border-[#263148] bg-[#070D20] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="sectors-header flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionLabel text={SECTORS_HEADER.eyebrow} />
            <h2 className="mt-6 font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-[#F5F5F2] sm:text-5xl">
              {SECTORS_HEADER.headline}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A0A9B8] lg:text-base">
            {SECTORS_HEADER.description}
          </p>
        </div>

        {/* 4-Column Architectural Pillars */}
        <div className="sectors-pillars mt-16 grid gap-px overflow-hidden rounded-lg border border-[#263148] bg-[#263148] md:grid-cols-2 lg:grid-cols-4">
          {SECTORS.map((sector) => (
            <article
              key={sector.id}
              className="sector-pillar group relative flex min-h-[460px] flex-col justify-between overflow-hidden bg-[#0D162B] p-7 transition-colors duration-500 lg:min-h-[540px]"
            >
              {/* Top champagne hover beam */}
              <div className="absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 bg-[#C7B58C] transition-transform duration-500 group-hover:scale-x-100" />

              {/* Background Image */}
              <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
                <Image
                  src={sector.image}
                  alt={sector.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center opacity-55 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D20] via-[#070D20]/70 to-[#070D20]/40" />
              </div>

              {/* Top Row */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-serif text-3xl italic text-[#C7B58C]">
                  {sector.number}
                </span>
                <Link
                  href="#portfolio"
                  aria-label={`Explore ${sector.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#F5F5F2]/20 bg-[#070D20]/50 text-[#F5F5F2] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C7B58C] group-hover:bg-[#C7B58C] group-hover:text-[#070D20]"
                >
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Bottom Content */}
              <div className="relative z-10 mt-16 transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <h3 className="font-display text-lg font-semibold uppercase tracking-[0.14em] text-[#F5F5F2]">
                  {sector.name}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#A0A9B8] sm:text-sm">
                  {sector.description}
                </p>

                <div className="mt-6 border-t border-[#263148]/90 pt-4">
                  <ul className="space-y-1.5">
                    {sector.companies.map((company) => (
                      <li
                        key={company}
                        className="text-xs font-medium text-[#F5F5F2]/90"
                      >
                        {company}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
