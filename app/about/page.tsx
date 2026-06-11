import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Stats from "@/components/Stats";
import CTABand from "@/components/CTABand";
import Topo from "@/components/Topo";

export const metadata: Metadata = {
  title: "About Us — Dallas Lawn Care Since 2014",
  description:
    "Verde Lawn & Landscape started with one truck and a 21-inch mower in Lakewood in 2014. Today our W-2 crews keep 2,400+ North Texas yards sharp every month. Licensed, insured, no contracts.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Show up.",
    copy: "The number-one complaint about lawn crews isn't quality — it's that they vanish. Our routes are built with slack in them, so a Thursday yard gets cut on Thursday. Rain pushes us one day, never a week.",
  },
  {
    title: "Do it right.",
    copy: "Sharp blades, changed daily. Edges cut with a blade edger, not a tilted trimmer. Sod laid on graded soil, not on top of dead grass. There's a right way to do this work, and shortcuts always show within a month.",
  },
  {
    title: "Say what it costs.",
    copy: "Our quote is the price. Not a teaser, not an estimate that grows legs. If we find something unexpected mid-job, we stop and call before a single extra dollar happens.",
  },
];

const CREW_POINTS = [
  "W-2 employees, not day labor — background-checked and uniformed",
  "Crew leads average 6 years with Verde",
  "Same two-person crew assigned to your yard, every visit",
  "English- and Spanish-speaking office, real humans answer the phone",
];

export default function AboutPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-verde-900 text-cream-50">
        <Topo className="absolute inset-0 h-full w-full text-cream-50 opacity-[0.07]" />
        <div className="relative mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">About Verde</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            One truck. One mower. Twelve years of Thursdays.
          </h1>
        </div>
      </section>

      <section aria-label="Our story" className="bg-cream-100">
        <div className="mx-auto max-w-site px-5 py-14 md:px-8 md:py-20">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[1fr_24rem] lg:gap-16">
              <div className="max-w-2xl space-y-5 text-base leading-relaxed text-verde-800 md:text-lg">
                <p>
                  Verde started in 2014 when brothers Marcus and Eli Treviño bought a
                  used trailer, a 21-inch push mower, and a list of eleven yards in
                  Lakewood from a neighbor who was retiring. They kept all eleven.
                  Nine of them are still on the route today.
                </p>
                <p>
                  The plan was never to be the biggest crew in Dallas. It was to be
                  the one that shows up — the company you stop thinking about because
                  the yard just stays handled. That meant W-2 crews instead of churn,
                  routes with slack built in, and quotes that don&apos;t grow legs
                  between the phone call and the invoice.
                </p>
                <p>
                  Twelve years later we run eight trucks out of East Dallas and keep
                  more than 2,400 yards sharp every month from Lakewood up to McKinney.
                  Marcus still rides a route every Friday. Eli still answers the phone
                  when you call after 5.
                </p>
              </div>
              <div
                role="img"
                aria-label="The Treviño brothers' first truck and trailer parked outside a Lakewood bungalow, 2014"
                className="stripes-green relative aspect-[3/4] self-start border-2 border-verde-900"
              >
                <span className="absolute bottom-4 left-4 bg-cream-100 px-3 py-1.5 font-display text-sm font-semibold text-verde-900">
                  Lakewood, 2014. Truck #1.
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="What we believe" className="border-t-2 border-verde-900 bg-cream-100">
        <div className="mx-auto max-w-site px-5 py-14 md:px-8 md:py-20">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-verde-900 md:text-5xl">
              Three rules we hire by.
            </h2>
          </Reveal>
          <Reveal stagger className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3 md:gap-8">
            {VALUES.map((v, i) => (
              <article key={v.title} data-reveal-item className="border-2 border-verde-900 bg-cream-50 p-7 md:p-8">
                <p className="font-display text-sm font-semibold text-clay-600">0{i + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-bold text-verde-900 md:text-3xl">
                  {v.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-verde-700 md:text-base">{v.copy}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section aria-label="The crew" className="grain bg-verde-950 text-cream-50">
        <div className="mx-auto max-w-site px-5 py-14 md:px-8 md:py-20">
          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">The crew</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
                  The same faces in your yard, week after week.
                </h2>
                <ul className="mt-7 space-y-3.5">
                  {CREW_POINTS.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-cream-200/90 md:text-base">
                      <span aria-hidden="true" className="mt-[7px] block h-1.5 w-1.5 shrink-0 rotate-45 bg-gold-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div
                role="img"
                aria-label="Verde crew in matching green shirts loading mowers onto a trailer at sunrise"
                className="stripes-clay relative aspect-[4/3] border-2 border-cream-50/30"
              >
                <span className="absolute bottom-4 left-4 bg-verde-950 px-3 py-1.5 font-display text-sm font-semibold text-cream-50">
                  Route 3, rolling out at 7 a.m.
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-label="By the numbers" className="bg-cream-100">
        <div className="mx-auto max-w-site px-5 py-14 md:px-8 md:py-20">
          <Stats />
        </div>
      </section>

      <CTABand heading="Meet the crew that'll be there every week." />
    </>
  );
}
