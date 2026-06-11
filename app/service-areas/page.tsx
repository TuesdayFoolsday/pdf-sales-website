import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import Topo from "@/components/Topo";
import { CITIES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service Areas — Dallas, Plano, Frisco, McKinney & Richardson",
  description:
    "Verde Lawn & Landscape runs weekly mowing and landscaping routes across Dallas, Plano, Frisco, McKinney, and Richardson, TX. See if your neighborhood is on a route.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-verde-900 text-cream-50">
        <Topo className="absolute inset-0 h-full w-full text-cream-50 opacity-[0.07]" />
        <div className="relative mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">
            Service areas
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            Dallas and points north.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-200/90 md:text-lg">
            Tight routes are how we keep prices honest and crews on time. We run five
            cities, we run them well, and we&apos;re not stretching past them until we
            can do it without dropping a single Thursday.
          </p>
        </div>
      </section>

      <section aria-label="Cities we serve" className="bg-cream-100">
        <div className="mx-auto max-w-site px-5 py-14 md:px-8 md:py-20">
          <Reveal stagger className="grid gap-6 md:grid-cols-2 md:gap-8">
            {CITIES.map((city, i) => (
              <article
                key={city.name}
                data-reveal-item
                className={`border-2 border-verde-900 bg-cream-50 p-7 md:p-9 ${
                  i === CITIES.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-3xl font-bold tracking-tight text-verde-900 md:text-4xl">
                    {city.name}
                  </h2>
                  <span className="shrink-0 bg-verde-900 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-gold-400">
                    TX
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-verde-700 md:text-base">
                  {city.blurb}
                </p>
                <p className="mt-5 border-t-2 border-cream-200 pt-4 text-xs font-semibold uppercase tracking-widest text-clay-600">
                  {city.neighborhoods}
                </p>
              </article>
            ))}
          </Reveal>

          <Reveal className="mt-12 border-2 border-dashed border-verde-900/40 p-7 text-center md:mt-16 md:p-10">
            <p className="font-display text-2xl font-bold text-verde-900 md:text-3xl">
              On the edge of the map?
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-verde-700 md:text-base">
              If you&apos;re in Allen, Murphy, Sachse, or just over a city line, ask
              anyway — routes shift every season, and yours might be next.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block bg-clay-500 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-cream-50 transition-colors hover:bg-clay-600"
            >
              Check My Address
            </Link>
          </Reveal>
        </div>
      </section>

      <CTABand heading="If we mow your street, we can mow your yard." />
    </>
  );
}
