"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { PROCESS_STEPS } from "@/lib/site";

/**
 * Signature moment: "Our Process" pins and scrolls horizontally through the
 * four steps. Without motion (reduced-motion or no JS) the track falls back
 * to a native horizontally scrollable row.
 */
export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const viewport = viewportRef.current!;
        const track = trackRef.current!;
        const distance = () => track.scrollWidth - viewport.clientWidth;

        // Take over from the native overflow scroll while motion is allowed.
        gsap.set(viewport, { overflowX: "hidden" });

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        gsap.to("[data-process-bar]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: 1,
          },
        });

        return () => {
          tween.scrollTrigger?.kill();
          gsap.set(viewport, { clearProps: "overflowX" });
        };
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Our process"
      className="grain flex min-h-screen flex-col justify-center overflow-hidden bg-verde-950 py-16 text-cream-50 md:py-20"
    >
      <div className="mx-auto w-full max-w-site px-5 md:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
          How it works
        </p>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl">
          Four steps. Zero hassle.
        </h2>
      </div>

      <div ref={viewportRef} className="mt-10 overflow-x-auto md:mt-14">
        <div
          ref={trackRef}
          className="flex w-max gap-5 px-5 md:gap-8 md:px-[max(2rem,calc((100vw-76rem)/2+2rem))]"
        >
          {PROCESS_STEPS.map((step, i) => (
            <article
              key={step.number}
              className="flex w-[78vw] max-w-md shrink-0 flex-col justify-between border-2 border-cream-50/20 bg-verde-900 p-7 sm:w-[60vw] md:w-[38vw] md:p-10"
            >
              <div>
                <p className="font-display text-6xl font-bold text-gold-400/90 md:text-7xl">
                  {step.number}
                </p>
                <h3 className="mt-5 font-display text-3xl font-bold tracking-tight md:text-4xl">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-cream-200/90 md:text-base">
                  {step.copy}
                </p>
              </div>
              {i < PROCESS_STEPS.length - 1 && (
                <p
                  aria-hidden="true"
                  className="mt-8 font-display text-2xl text-clay-400"
                >
                  →
                </p>
              )}
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 w-full max-w-site px-5 md:mt-14 md:px-8">
        <div className="h-0.5 w-full bg-cream-50/15">
          <div
            data-process-bar
            className="h-full origin-left scale-x-0 bg-gold-400"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
