"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { FUTURE_DATA } from "@/data/group";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import {
  ANIMATION_CONFIG,
  prefersReducedMotion,
} from "@/components/animations/animationConfig";

export function FutureSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".future-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: ANIMATION_CONFIG.duration.medium,
          stagger: 0.1,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".future-bento-cell",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: ".future-bento-grid",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".future-image-inner",
        { scale: 1.1, yPercent: -5 },
        {
          scale: 1,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: ".future-image-frame",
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
      id="future"
      ref={sectionRef}
      className="border-t border-[#263148] bg-[#070D20] py-24 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-stretch lg:gap-16">
          {/* Left Column: Headline + Framed Architectural Horizon */}
          <div className="flex w-full flex-col justify-between lg:w-5/12">
            <div>
              <div className="future-reveal">
                <SectionLabel text={FUTURE_DATA.eyebrow} />
              </div>
              <h2 className="future-reveal mt-6 font-display text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-[#F5F5F2] sm:text-5xl">
                {FUTURE_DATA.headline.prefix}
                <em className="font-serif text-[1.08em] font-normal italic text-[#C7B58C]">
                  {FUTURE_DATA.headline.italic}
                </em>
              </h2>
              <p className="future-reveal mt-5 text-base leading-relaxed text-[#A0A9B8]">
                {FUTURE_DATA.description}
              </p>
            </div>

            <div className="future-image-frame relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#263148] bg-[#0D162B]">
              <Image
                src={FUTURE_DATA.image.src}
                alt={FUTURE_DATA.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="future-image-inner object-cover object-center will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070D20]/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#F5F5F2]/10 bg-[#070D20]/70 px-5 py-3 backdrop-blur-sm">
                <span className="font-display text-[10px] font-medium uppercase tracking-[0.24em] text-[#739ACB]">
                  Future Horizon
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C7B58C]">
                  Long-Term Growth
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: 2x2 Architectural Bento Grid */}
          <div className="future-bento-grid grid w-full gap-px overflow-hidden rounded-lg border border-[#263148] bg-[#263148] sm:grid-cols-2 lg:w-7/12">
            {FUTURE_DATA.focusAreas.map((area, idx) => (
              <article
                key={area.title}
                className="future-bento-cell group relative flex flex-col justify-between bg-[#0D162B] p-8 transition-colors duration-500 hover:bg-[#101A30] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-[#C7B58C]">
                    {area.label}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#263148] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#739ACB]" />
                </div>

                <div className="mt-10">
                  <span className="font-serif text-3xl italic text-[#739ACB]/50 transition-colors duration-300 group-hover:text-[#739ACB]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-medium text-[#F5F5F2]">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A0A9B8]">
                    {area.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
