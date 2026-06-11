import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import { PHONE_DISPLAY, PHONE_HREF, SERVICES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lawn Care & Landscaping Services in Dallas, TX",
  description:
    "Weekly mowing from $45, landscape design, sod installation, irrigation repair, and seasonal cleanup. Serving Dallas, Plano, Frisco, McKinney, and Richardson. Free quotes, no contracts.",
  alternates: { canonical: "/services" },
};

const PLACEHOLDER_ALTS: Record<string, string> = {
  "weekly-mowing":
    "Freshly mowed Bermuda lawn with crisp diagonal mower stripes and clean-edged sidewalk",
  "landscape-design":
    "Front-yard landscape bed with native Texas plantings, steel edging, and fresh hardwood mulch",
  "sod-installation":
    "New sod laid in tight rows across a graded backyard, seams staggered like brickwork",
  "irrigation-repair":
    "Sprinkler head mid-repair with marking flags across a green lawn",
  "seasonal-cleanup":
    "Cleaned-up fall yard with cut-back beds, fresh mulch, and bagged leaves at the curb",
};

export default function ServicesPage() {
  return (
    <>
      <section className="grain bg-verde-900 text-cream-50">
        <div className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">Services</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            Five services. One standard: done right.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-200/90 md:text-lg">
            Every price below is real — not a teaser that doubles when we see your
            yard. Quotes are free, good for 30 days, and there&apos;s never a contract.
          </p>
          <nav aria-label="Jump to a service" className="mt-9 flex flex-wrap gap-3">
            {SERVICES.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="border-2 border-cream-50/30 px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors hover:border-gold-400 hover:text-gold-400"
              >
                {s.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <div className="bg-cream-100">
        {SERVICES.map((service, i) => (
          <section
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-heading`}
            className={`scroll-mt-24 ${i > 0 ? "border-t-2 border-verde-900" : ""}`}
          >
            <div className="mx-auto max-w-site px-5 py-14 md:px-8 md:py-20">
              <Reveal>
                <div
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    i % 2 === 1 ? "lg:[direction:rtl]" : ""
                  }`}
                >
                  <div className="lg:[direction:ltr]">
                    <p className="font-display text-base font-semibold text-clay-600">
                      {service.number}
                    </p>
                    <h2
                      id={`${service.slug}-heading`}
                      className="mt-2 font-display text-3xl font-bold tracking-tight text-verde-900 md:text-5xl"
                    >
                      {service.name}
                    </h2>
                    <p className="mt-3 inline-block bg-verde-900 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-gold-400">
                      {service.price}
                    </p>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-verde-700 md:text-lg">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {service.bullets.map((b) => (
                        <li key={b} className="flex gap-3 text-sm text-verde-800 md:text-base">
                          <span
                            aria-hidden="true"
                            className="mt-[7px] block h-1.5 w-1.5 shrink-0 rotate-45 bg-clay-500"
                          />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <Link
                        href="/contact"
                        className="bg-clay-500 px-6 py-3.5 text-center text-sm font-bold uppercase tracking-wide text-cream-50 transition-colors hover:bg-clay-600"
                      >
                        Get a Free Quote
                      </Link>
                      <a
                        href={PHONE_HREF}
                        className="border-2 border-verde-900 px-6 py-3 text-center text-sm font-bold uppercase tracking-wide text-verde-900 transition-colors hover:bg-verde-900 hover:text-cream-50"
                      >
                        Call {PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>

                  <div className="lg:[direction:ltr]">
                    <div
                      role="img"
                      aria-label={PLACEHOLDER_ALTS[service.slug]}
                      className={`relative aspect-[4/3] border-2 border-verde-900 ${
                        i % 2 === 1 ? "stripes-clay" : "stripes-green"
                      }`}
                    >
                      <span className="absolute bottom-4 left-4 bg-cream-100 px-3 py-1.5 font-display text-sm font-semibold text-verde-900">
                        {service.tagline}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <CTABand heading="Tell us what your yard needs. We'll price it straight." />
    </>
  );
}
