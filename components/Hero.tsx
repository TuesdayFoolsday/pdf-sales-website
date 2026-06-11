"use client";

import { useRef } from "react";
import Link from "next/link";
import Topo from "@/components/Topo";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PHONE_DISPLAY, PHONE_HREF, TRUST_SIGNALS } from "@/lib/site";

const HEADLINE_LINES = ["Weekly mowing", "from $45.", "Same crew,", "every time."];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Staggered headline reveal on load.
        gsap
          .timeline({ defaults: { ease: "power4.out" } })
          .from("[data-hero-line]", {
            yPercent: 115,
            duration: 1.1,
            stagger: 0.12,
          })
          .from(
            "[data-hero-fade]",
            { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" },
            "-=0.55",
          );

        // Parallax: decorative layers drift at different rates as the hero scrolls out.
        gsap.to("[data-hero-sun]", {
          yPercent: 42,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-topo]", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section
      ref={ref}
      className="grain relative overflow-hidden bg-verde-900 text-cream-50"
      aria-label="Verde Lawn & Landscape — weekly mowing from $45"
    >
      <div data-hero-topo className="absolute inset-0">
        <Topo className="h-[120%] w-full text-cream-50 opacity-[0.08]" />
      </div>
      <div
        data-hero-sun
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/90 md:-right-16 md:top-10 md:h-[26rem] md:w-[26rem]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-2 border-cream-50/20 md:-right-16 md:top-10 md:h-[26rem] md:w-[26rem]"
        style={{ transform: "translate(-14px, 14px)" }}
      />

      <div className="relative mx-auto max-w-site px-5 pb-20 pt-16 md:px-8 md:pb-32 md:pt-24">
        <p
          data-hero-fade
          className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400 md:text-sm"
        >
          Dallas · Plano · Frisco · McKinney · Richardson
        </p>

        <h1 className="mt-6 font-display text-[clamp(2.9rem,11vw,7.5rem)] font-bold leading-[0.98] tracking-tight">
          {HEADLINE_LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className={`block ${i >= 2 ? "text-gold-400" : ""}`}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <p
          data-hero-fade
          className="mt-7 max-w-xl text-base leading-relaxed text-cream-200/90 md:text-xl"
        >
          Verde keeps North Texas yards sharp — mowed, edged, and blown clean before
          you&apos;re home from work. No contracts, no mystery crews, no surprises on
          the invoice. Just a lawn you&apos;re proud to pull up to.
        </p>

        <div data-hero-fade className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/contact"
            className="bg-clay-500 px-8 py-4 text-center text-sm font-bold uppercase tracking-wide text-cream-50 transition-colors hover:bg-clay-600"
          >
            Get a Free Quote
          </Link>
          <a
            href={PHONE_HREF}
            className="border-2 border-cream-50 px-8 py-[14px] text-center text-sm font-bold uppercase tracking-wide transition-colors hover:bg-cream-50 hover:text-verde-900"
          >
            Call {PHONE_DISPLAY}
          </a>
        </div>

        <ul data-hero-fade className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
          {TRUST_SIGNALS.map((t) => (
            <li
              key={t}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cream-200/80"
            >
              <span aria-hidden="true" className="block h-1.5 w-1.5 rotate-45 bg-gold-400" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
