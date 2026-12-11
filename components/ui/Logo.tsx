import Link from "next/link";

interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = "" }: LogoProps) {
  return (
    <Link
      href="#home"
      aria-label="I3 Group — Impact Innovation Investment"
      className={`group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7B58C] ${className}`}
    >
      <span className="font-display text-2xl font-semibold tracking-tight text-[#F5F5F2] transition-colors duration-300 group-hover:text-[#C7B58C]">
        i3
      </span>
      <span className="h-5 w-px bg-[#263148]" aria-hidden="true" />
      <span
        className={`flex flex-col leading-none ${compact ? "hidden sm:flex" : "flex"}`}
      >
        <span className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5F5F2]">
          I3 Group
        </span>
        <span className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#A0A9B8]">
          Impact Innovation Investment
        </span>
      </span>
    </Link>
  );
}
