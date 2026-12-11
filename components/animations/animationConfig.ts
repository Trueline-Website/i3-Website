export const ANIMATION_CONFIG = {
  ease: {
    institutional: "power3.out",
    smooth: "power2.out",
    inOut: "power2.inOut",
  },
  duration: {
    fast: 0.5,
    medium: 0.85,
    slow: 1.2,
    heroImage: 1.8,
  },
  stagger: {
    tight: 0.08,
    normal: 0.14,
    wide: 0.2,
  },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
