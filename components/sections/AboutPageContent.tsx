"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_DATA } from "@/data/group";
import { SECTORS } from "@/data/sectors";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import {
  ANIMATION_CONFIG,
  prefersReducedMotion,
} from "@/components/animations/animationConfig";

const THESIS_CHAPTERS = [
  {
    number: "01",
    title: "Holding Structure",
    body: ABOUT_DATA.leadParagraph,
  },
  {
    number: "02",
    title: "Operational Integration",
    body: ABOUT_DATA.bodyParagraph,
  },
  {
    number: "03",
    title: "Long-Term Development",
    body: ABOUT_DATA.secondaryStatement,
  },
] as const;

export function AboutPageContent() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".about-hero-stagger",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: ANIMATION_CONFIG.duration.medium,
          stagger: 0.12,
          ease: ANIMATION_CONFIG.ease.institutional,
        }
      );

      gsap.fromTo(
        ".about-chapter",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.14,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: ".about-chapters",
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-[#070D20]">
      {/* Full-Bleed Architectural Hero */}
      <section className="relative flex min-h-[78svh] items-end overflow-hidden border-b border-[#263148] pt-32 pb-16 lg:pb-24">
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={ABOUT_DATA.image.src}
            alt={ABOUT_DATA.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#070D20]/55" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070D20] via-[#070D20]/65 to-[#070D20]/40" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="max-w-4xl">
            <div className="about-hero-stagger">
              <SectionLabel text="01 / ABOUT I3 GROUP" />
            </div>
            <h1 className="about-hero-stagger mt-6 font-display text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-[#F5F5F2] sm:text-6xl lg:text-[4.25rem]">
              An investment platform built for{" "}
              <em className="font-serif text-[1.08em] font-normal italic text-[#C7B58C]">
                tomorrow.
              </em>
            </h1>
            <p className="about-hero-stagger mt-6 max-w-2xl text-base leading-relaxed text-[#A0A9B8] sm:text-lg">
              Building tomorrow&apos;s enterprises through strategic investment,
              integration and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Sticky Thesis & Chapters */}
      <section className="bg-[#0D162B] py-24 lg:py-32">
        <div className="mx-auto flex max-w-7xl flex-col gap-14 px-6 lg:flex-row lg:items-start lg:justify-between lg:gap-16 lg:px-10">
          <div className="w-full lg:sticky lg:top-32 lg:w-5/12">
            <SectionLabel text="02 / OUR THESIS" />
            <h2 className="mt-6 font-display text-3xl font-medium leading-[1.12] text-[#F5F5F2] sm:text-4xl">
              Strategic vision paired with{" "}
              <em className="font-serif font-normal italic text-[#C7B58C]">
                operational execution.
              </em>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#A0A9B8]">
              Invest. Integrate. Incubate.
            </p>
          </div>

          <div className="about-chapters w-full divide-y divide-[#263148] border-y border-[#263148] lg:w-7/12">
            {THESIS_CHAPTERS.map((chapter) => (
              <article
                key={chapter.number}
                className="about-chapter py-9 first:pt-8 last:pb-8"
              >
                <div className="flex items-baseline gap-6">
                  <span className="font-serif text-3xl italic text-[#C7B58C]">
                    {chapter.number}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold uppercase tracking-[0.16em] text-[#F5F5F2]">
                      {chapter.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#A0A9B8]">
                      {chapter.body}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Four Verticals Overview */}
      <section className="border-t border-[#263148] bg-[#070D20] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionLabel text="03 / ECOSYSTEM" />
              <h2 className="mt-5 font-display text-3xl font-medium text-[#F5F5F2] sm:text-4xl">
                Four strategic verticals.
              </h2>
            </div>
            <Button href="/#portfolio" variant="primary" showArrow>
              Explore Our Group
            </Button>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SECTORS.map((sector) => (
              <div
                key={sector.id}
                className="group flex flex-col justify-between rounded-lg border border-[#263148] bg-[#0D162B] p-6 transition-colors duration-300 hover:border-[#C7B58C]/70"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl italic text-[#739ACB]">
                    {sector.number}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#263148] transition-colors group-hover:text-[#C7B58C]" />
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[#F5F5F2]">
                    {sector.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A0A9B8]">
                    {sector.companies.join(" · ")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
