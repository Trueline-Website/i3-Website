"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { NAV_LINKS } from "@/data/group";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "approach",
      "sectors",
      "portfolio",
      "future",
      "contact",
    ];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#263148] bg-[#070D20]/95 backdrop-blur-md"
            : "border-b border-[#F5F5F2]/10 bg-gradient-to-b from-[#070D20]/85 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Left: Brand Lockup */}
          <Logo compact />

          {/* Center: Architectural Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group relative flex items-center gap-2 py-2 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive
                      ? "text-[#F5F5F2]"
                      : "text-[#A0A9B8] hover:text-[#F5F5F2]"
                  }`}
                >
                  <span
                    className={`h-1 w-1 rounded-full transition-opacity duration-300 ${
                      isActive ? "bg-[#C7B58C] opacity-100" : "opacity-0"
                    }`}
                  />
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#739ACB] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Far Right: CTA + Mobile Trigger */}
          <div className="flex items-center gap-4">
            <Link
              href="#contact"
              className="group hidden items-center gap-2 rounded-md border border-[#263148] bg-[#101A30]/80 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F5F5F2] transition-all duration-300 hover:border-[#C7B58C] hover:bg-[#C7B58C] hover:text-[#070D20] lg:inline-flex"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C7B58C] transition-colors group-hover:text-[#070D20]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#263148] text-[#F5F5F2] transition-colors hover:border-[#C7B58C] hover:text-[#C7B58C] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
