import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  showArrow?: boolean;
  className?: string;
}

export function Button({
  href,
  children,
  variant = "primary",
  showArrow = false,
  className = "",
}: ButtonProps) {
  const base =
    "group inline-flex items-center justify-center gap-3 rounded-md px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C7B58C]";

  const variants = {
    primary:
      "bg-[#F5F5F2] text-[#070D20] hover:bg-[#C7B58C] hover:text-[#070D20]",
    secondary:
      "border border-[#263148] bg-transparent text-[#F5F5F2] hover:border-[#C7B58C] hover:text-[#C7B58C]",
  };

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
