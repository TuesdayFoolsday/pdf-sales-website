"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { SERVICES } from "@/lib/site";

/** Editorial numbered index of services with staggered scroll-in rows. */
export default function ServicesIndex() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-service-row]", {
          y: 48,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.14,
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref}>
      <ul className="border-t-2 border-verde-900">
        {SERVICES.map((service) => (
          <li key={service.slug} data-service-row className="border-b-2 border-verde-900">
            <Link
              href={`/services#${service.slug}`}
              className="group grid gap-x-8 gap-y-2 py-7 transition-colors hover:bg-cream-200/60 md:grid-cols-[4rem_1fr_auto] md:items-baseline md:py-9"
            >
              <span className="font-display text-sm font-semibold text-clay-600 md:text-base">
                {service.number}
              </span>
              <span>
                <span className="block font-display text-3xl font-bold tracking-tight text-verde-900 transition-colors group-hover:text-clay-600 md:text-5xl">
                  {service.name}
                </span>
                <span className="mt-2 block max-w-lg text-sm leading-relaxed text-verde-700 md:text-base">
                  {service.tagline}
                </span>
              </span>
              <span className="flex items-center gap-3 md:justify-self-end">
                <span className="text-xs font-bold uppercase tracking-widest text-verde-600">
                  {service.price}
                </span>
                <span
                  aria-hidden="true"
                  className="font-display text-2xl text-clay-600 transition-transform group-hover:translate-x-1.5"
                >
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
