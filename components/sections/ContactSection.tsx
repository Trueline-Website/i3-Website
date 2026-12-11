"use client";

import { useRef } from "react";
import Image from "next/image";
import { CONTACT_DATA } from "@/data/group";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import {
  ANIMATION_CONFIG,
  prefersReducedMotion,
} from "@/components/animations/animationConfig";

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".contact-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: ANIMATION_CONFIG.ease.institutional,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#263148] bg-[#0D162B] py-24 lg:py-36"
    >
      {/* Subtle Architectural Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/hero-architecture.jpg"
          alt="Modern corporate architecture"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070D20]/95 via-[#0D162B]/90 to-[#070D20]/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-12 rounded-lg border border-[#263148] bg-[#070D20]/75 p-8 backdrop-blur-md sm:p-12 lg:flex-row lg:items-end lg:p-16">
          <div className="max-w-2xl">
            <div className="contact-reveal">
              <SectionLabel text="06 / PARTNERSHIP" />
            </div>
            <h2 className="contact-reveal mt-6 font-display text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-[#F5F5F2] sm:text-5xl lg:text-6xl">
              {CONTACT_DATA.headline.prefix}
              <em className="font-serif text-[1.08em] font-normal italic text-[#C7B58C]">
                {CONTACT_DATA.headline.italic}
              </em>
            </h2>
          </div>

          <div className="max-w-md space-y-8">
            <p className="contact-reveal text-base leading-relaxed text-[#A0A9B8]">
              {CONTACT_DATA.description}
            </p>
            <div className="contact-reveal flex flex-wrap items-center gap-4">
              <Button
                href={CONTACT_DATA.primaryCta.href}
                variant="primary"
                showArrow
              >
                {CONTACT_DATA.primaryCta.label}
              </Button>
              <Button href={CONTACT_DATA.secondaryCta.href} variant="secondary">
                {CONTACT_DATA.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
