"use client";

import { useCallback, useRef, useState } from "react";
import { DiveCanvas, type DiveState } from "@/components/dive/DiveCanvas";
import { DiveInterface } from "@/components/dive/DiveInterface";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { gsap, useGSAP } from "@/components/animations/useGsap";
import { prefersReducedMotion } from "@/components/animations/animationConfig";
import { AboutSection } from "@/components/sections/AboutSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { SectorsSection } from "@/components/sections/SectorsSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { FutureSection } from "@/components/sections/FutureSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [diveState, setDiveState] = useState<DiveState>({
    t: 4.1,
    speed: 0.085,
    hasInteracted: false,
  });

  const pushRef = useRef<((amount: number) => void) | null>(null);
  const heroRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !heroRef.current) return;

      gsap.to(heroRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=1500",
          pin: true,
          scrub: true,
        },
      });
    },
    { scope: heroRef }
  );

  const handleReady = useCallback(() => {
    setIsReady(true);
  }, []);

  const handleNextCardClick = useCallback(() => {
    pushRef.current?.(1.5);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#070D20] text-[#F5F5F2]">
      <ScrollProgress />

      {/* Top 100svh Endless Dive Intro Hero (Pinned during initial scroll) */}
      <section
        id="home"
        ref={heroRef}
        className="relative z-10 h-[100svh] w-full overflow-hidden bg-[#070D20]"
      >
        <DiveCanvas
          onLoadProgress={setLoadProgress}
          onReady={handleReady}
          onStateChange={setDiveState}
          pushRef={pushRef}
        />
        <DiveInterface
          loadProgress={loadProgress}
          isReady={isReady}
          diveState={diveState}
          onNextCardClick={handleNextCardClick}
        />
      </section>

      {/* Main I3 Group Sections */}
      <main className="relative z-30 flex-1 bg-[#070D20]">
        <AboutSection />
        <PhilosophySection />
        <SectorsSection />
        <PortfolioSection />
        <FutureSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
