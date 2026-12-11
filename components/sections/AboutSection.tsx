"use client";

import { useRef } from "react";
import Image from "next/image";
import { ABOUT_DATA } from "@/data/group";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import {
  ANIMATION_CONFIG,
  prefersReducedMotion,
} from "@/components/animations/animationConfig";

const CAPABILITIES = [
  {
    index: "01",
    label: "Strategic Capital",
    detail: "Deploying patient, institutional capital into essential industries.",
  },
  {
    index: "02",
    label: "Operational Integration",
    detail: "Connecting governance and capabilities across our operating companies.",
  },
  {
    index: "03",
    label: "Long-Term Incubation",
    detail: "Building innovation-led enterprises for tomorrow's markets.",
  },
] as const;

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Headline & eyebrow stagger
      gsap.fromTo(
        ".about-stagger",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: ANIMATION_CONFIG.duration.medium,
          stagger: 0.12,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Horizontal divider line draw
      gsap.fromTo(
        ".about-divider-line",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.1,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: ".about-divider-line",
            start: "top 82%",
            once: true,
          },
        }
      );

      // Capability cards stagger
      gsap.fromTo(
        ".about-cap-card",
        { x: -24, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: ".about-caps-list",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Image curtain reveal
      gsap.fromTo(
        ".about-image-frame",
        { clipPath: "inset(0% 0% 18% 0%)", opacity: 0.35 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.25,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: ".about-image-frame",
            start: "top 80%",
            once: true,
          },
        }
      );

      // Scrubbed inner-image parallax
      gsap.fromTo(
        ".about-image-inner",
        { scale: 1.12, yPercent: -6 },
        {
          scale: 1,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-image-frame",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Floating quote card subtle scroll glide
      gsap.fromTo(
        ".about-floating-quote",
        { y: 24 },
        {
          y: -16,
          ease: "none",
          scrollTrigger: {
            trigger: ".about-image-frame",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-t border-[#263148] bg-[#070D20] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Editorial Header */}
        <div className="max-w-4xl">
          <div className="about-stagger">
            <SectionLabel text={ABOUT_DATA.eyebrow} />
          </div>
          <h2 className="about-stagger mt-6 font-display text-3xl font-medium leading-[1.08] tracking-[-0.025em] text-[#F5F5F2] sm:text-5xl lg:text-[3.5rem]">
            {ABOUT_DATA.headline.prefix}
            <em className="font-serif text-[1.08em] font-normal italic text-[#C7B58C]">
              {ABOUT_DATA.headline.italic}
            </em>
          </h2>
        </div>

        <div className="about-divider-line mt-12 h-px w-full bg-[#263148]" />

        {/* Main Asymmetric Split */}
        <div className="mt-14 flex flex-col gap-12 lg:mt-16 lg:flex-row lg:items-start lg:gap-16">
          {/* Left: Narrative + Animated Capability Cards */}
          <div className="w-full space-y-6 lg:w-6/12">
            <p className="about-stagger text-lg leading-relaxed text-[#F5F5F2]/95 sm:text-xl">
              {ABOUT_DATA.leadParagraph}
            </p>
            <p className="about-stagger text-base leading-relaxed text-[#A0A9B8]">
              {ABOUT_DATA.bodyParagraph}
            </p>

            <div className="about-caps-list space-y-3 pt-4">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.index}
                  className="about-cap-card group relative overflow-hidden rounded-lg border border-[#263148] bg-[#0D162B] p-5 transition-all duration-300 hover:border-[#C7B58C]/70 hover:bg-[#101A30]"
                >
                  <div className="absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-[#C7B58C] transition-transform duration-300 group-hover:scale-y-100" />
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F2] transition-colors group-hover:text-[#C7B58C]">
                      {cap.label}
                    </h3>
                    <span className="font-serif text-lg italic text-[#739ACB] transition-colors group-hover:text-[#C7B58C]">
                      {cap.index}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A0A9B8]">
                    {cap.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Layered Architectural Visual + Floating Quote */}
          <div className="relative w-full lg:w-6/12">
            <div className="about-image-frame relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#263148] bg-[#0D162B] lg:aspect-[4/4.3]">
              <Image
                src={ABOUT_DATA.image.src}
                alt={ABOUT_DATA.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="about-image-inner object-cover object-center will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D20]/85 via-transparent to-transparent" />
            </div>

            {/* Floating Institutional Statement */}
            <div className="about-floating-quote relative z-10 mx-4 -mt-14 rounded-lg border border-[#263148] bg-[#101A30]/95 p-6 shadow-2xl backdrop-blur-md sm:mx-8 lg:-ml-10 lg:mr-8">
              <p className="text-sm leading-relaxed text-[#F5F5F2]/90">
                {ABOUT_DATA.secondaryStatement}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
