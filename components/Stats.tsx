"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { STATS } from "@/lib/site";

/**
 * Number counters that count up on scroll into view. Final values are
 * rendered in the markup, so reduced-motion users and crawlers see them as-is.
 */
export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const counters = gsap.utils.toArray<HTMLElement>("[data-counter]");
        counters.forEach((el) => {
          const target = Number(el.dataset.counter);
          const state = { value: 0 };
          gsap.to(state, {
            value: target,
            duration: 1.8,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            onUpdate: () => {
              el.textContent = Math.round(state.value).toLocaleString("en-US");
            },
          });
        });

        gsap.from("[data-stat]", {
          y: 40,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="grid gap-y-10 sm:grid-cols-3 sm:gap-x-8">
      {STATS.map((stat) => (
        <div key={stat.label} data-stat className="border-l-4 border-clay-500 pl-5">
          <p className="font-display text-5xl font-bold tracking-tight text-verde-900 md:text-7xl">
            <span data-counter={stat.value}>{stat.value.toLocaleString("en-US")}</span>
            {stat.suffix}
          </p>
          <p className="mt-2 text-xs font-bold uppercase tracking-widest text-verde-600 md:text-sm">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
