"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight } from "lucide-react";
import { NAV_LINKS } from "@/data/group";
import { Logo } from "@/components/ui/Logo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export function MobileMenu({
  isOpen,
  onClose,
  activeSection,
}: MobileMenuProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className={`fixed inset-0 z-50 flex flex-col bg-[#070D20] transition-all duration-500 ease-out lg:hidden ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
    >
      <div className="flex h-20 items-center justify-between border-b border-[#263148] px-6">
        <Logo compact />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#263148] text-[#F5F5F2] transition-colors hover:border-[#C7B58C] hover:text-[#C7B58C]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex flex-1 flex-col justify-between px-6 py-12">
        <ul className="space-y-6">
          {NAV_LINKS.map((link, index) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <li
                key={link.href}
                className="border-b border-[#263148]/60 pb-5"
                style={{
                  transitionDelay: isOpen ? `${index * 45}ms` : "0ms",
                }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className={`flex items-center justify-between font-display text-2xl font-medium tracking-tight transition-colors ${
                    isActive
                      ? "text-[#C7B58C]"
                      : "text-[#F5F5F2] hover:text-[#C7B58C]"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs tracking-[0.2em] text-[#A0A9B8]">
                    0{index + 1}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="pt-8">
          <Link
            href="#contact"
            onClick={onClose}
            className="flex w-full items-center justify-between border border-[#C7B58C] bg-[#101A30] px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F5F5F2] transition-colors hover:bg-[#C7B58C] hover:text-[#070D20]"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-[#A0A9B8]">
            Impact · Innovation · Investment
          </p>
        </div>
      </nav>
    </div>
  );
}
