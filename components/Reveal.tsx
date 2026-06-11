"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to delay once the trigger fires. */
  delay?: number;
  /** Stagger descendants marked with data-reveal-item instead of the block itself. */
  stagger?: boolean;
};

/**
 * Scroll-triggered fade/slide reveal. Content is fully visible by default
 * (no-JS and reduced-motion safe); GSAP only hides it the instant before
 * it animates, and only when the user allows motion.
 */
export default function Reveal({ children, className, delay = 0, stagger = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = stagger
          ? ref.current!.querySelectorAll("[data-reveal-item]")
          : ref.current!;
        gsap.from(targets, {
          y: 36,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          delay,
          stagger: stagger ? 0.12 : 0,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
