"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_DATA } from "@/data/group";
import { Button } from "@/components/ui/Button";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import {
  ANIMATION_CONFIG,
  prefersReducedMotion,
} from "@/components/animations/animationConfig";

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const tl = gsap.timeline({
        defaults: { ease: ANIMATION_CONFIG.ease.institutional },
      });

      // Cinematic curtain + zoom-out on background
      tl.fromTo(
        ".hero-bg-wrap",
        { clipPath: "inset(6% 4% 6% 4%)", opacity: 0.4 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          duration: 1.4,
          ease: "power3.inOut",
        },
        0
      )
        .fromTo(
          ".hero-bg-image",
          { scale: 1.14 },
          { scale: 1, duration: 2.0, ease: "power2.out" },
          0
        )
        .fromTo(
          ".hero-eyebrow-line",
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.7 },
          0.35
        )
        .fromTo(
          ".hero-eyebrow-text",
          { opacity: 0, x: -10 },
          { opacity: 1, x: 0, duration: 0.7 },
          0.45
        )
        .fromTo(
          ".hero-line-inner",
          { yPercent: 115, skewY: 2, opacity: 0 },
          {
            yPercent: 0,
            skewY: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.13,
          },
          0.45
        )
        .fromTo(
          ".hero-description",
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85 },
          0.8
        )
        .fromTo(
          ".hero-cta",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.12 },
          0.95
        )
        .fromTo(
          ".hero-mandate-card",
          { y: 30, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 0.95 },
          0.85
        )
        .fromTo(
          ".hero-footer-strip",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75 },
          1.1
        );

      // Scrubbed parallax on scroll
      gsap.to(".hero-bg-image", {
        yPercent: 14,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-content-parallax", {
        y: -40,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#070D20] pt-28 pb-10 lg:pt-36 lg:pb-12"
    >
      {/* Full-bleed architectural background */}
      <div className="hero-bg-wrap pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src={HERO_DATA.image.src}
          alt={HERO_DATA.image.alt}
          fill
          priority
          sizes="100vw"
          className="hero-bg-image object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-[#070D20]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070D20]/95 via-[#070D20]/60 to-[#070D20]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070D20] via-transparent to-[#070D20]/55" />
      </div>

      {/* Main Editorial Content */}
      <div className="hero-content-parallax relative z-10 mx-auto my-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
          {/* Left: Primary Statement */}
          <div className="w-full lg:max-w-3xl">
            <div className="inline-flex items-center gap-3">
              <span
                className="hero-eyebrow-line h-px w-10 bg-[#C7B58C]"
                aria-hidden="true"
              />
              <p className="hero-eyebrow-text font-display text-[11px] font-medium uppercase tracking-[0.28em] text-[#C7B58C]">
                {HERO_DATA.eyebrow}
              </p>
            </div>

            <h1 className="mt-7 font-display text-4xl font-medium leading-[1.03] tracking-[-0.028em] text-[#F5F5F2] sm:text-6xl lg:text-[5rem]">
              {HERO_DATA.headlineLines.map((line, index) => (
                <span key={index} className="block overflow-hidden pb-1.5">
                  <span className="hero-line-inner block will-change-transform">
                    {line.text}
                    {line.italic && (
                      <em className="font-serif text-[1.08em] font-normal italic text-[#C7B58C]">
                        {line.italic}
                      </em>
                    )}
                  </span>
                </span>
              ))}
            </h1>

            <p className="hero-description mt-8 max-w-xl text-base leading-relaxed text-[#A0A9B8] sm:text-lg">
              {HERO_DATA.description}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <div className="hero-cta">
                <Button
                  href={HERO_DATA.primaryCta.href}
                  variant="primary"
                  showArrow
                >
                  {HERO_DATA.primaryCta.label}
                </Button>
              </div>
              <div className="hero-cta">
                <Button href={HERO_DATA.secondaryCta.href} variant="secondary">
                  {HERO_DATA.secondaryCta.label}
                </Button>
              </div>
            </div>
          </div>

          {/* Right: Institutional Mandate Card */}
          <div className="hero-mandate-card hidden w-full shrink-0 lg:block lg:w-[350px]">
            <div className="group relative rounded-lg border border-[#263148] bg-[#070D20]/75 p-7 backdrop-blur-md transition-colors duration-500 hover:border-[#C7B58C]/60">
              <div className="flex items-center justify-between">
                <p className="font-display text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C7B58C]">
                  Holding Mandate
                </p>
                <ArrowUpRight className="h-4 w-4 text-[#739ACB] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C7B58C]" />
              </div>
              <p className="mt-4 font-serif text-2xl italic leading-snug text-[#F5F5F2]">
                Invest. Integrate. Incubate.
              </p>
              <div className="mt-6 space-y-3 border-t border-[#263148] pt-5 text-xs text-[#A0A9B8]">
                <div className="flex items-center justify-between gap-4">
                  <span className="uppercase tracking-[0.16em]">Platform</span>
                  <span className="text-[#F5F5F2]">Diversified Holding</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="uppercase tracking-[0.16em]">Focus</span>
                  <span className="text-[#F5F5F2]">4 Strategic Verticals</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Information Strip & Scroll Indicator */}
      <div className="hero-footer-strip relative z-10 mx-auto mt-12 w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 border-t border-[#F5F5F2]/15 pt-6 sm:flex-row sm:items-center">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
            {HERO_DATA.pillars.map((pillar, index) => (
              <li
                key={pillar}
                className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A0A9B8]"
              >
                <span className="text-[#C7B58C]">0{index + 1}</span>
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#A0A9B8] transition-colors hover:text-[#C7B58C]"
          >
            <span>Scroll</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
