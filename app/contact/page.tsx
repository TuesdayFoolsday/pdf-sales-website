import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import Topo from "@/components/Topo";
import { EMAIL, PHONE_DISPLAY, PHONE_HREF, TRUST_SIGNALS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get a Free Quote — Lawn Care in Dallas, TX",
  description:
    "Request a free lawn care quote from Verde Lawn & Landscape. Weekly mowing from $45 in Dallas, Plano, Frisco, McKinney, and Richardson. Quotes usually back same day — no contracts.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="grain relative overflow-hidden bg-verde-900 text-cream-50">
        <Topo className="absolute inset-0 h-full w-full text-cream-50 opacity-[0.07]" />
        <div className="relative mx-auto max-w-site px-5 py-16 md:px-8 md:py-20">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-gold-400">Contact</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            Get your free quote.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-200/90 md:text-lg">
            Fill this out and we&apos;ll text you a straight price — usually the same
            day. Prefer to talk to a human? Call. A Treviño probably picks up.
          </p>
        </div>
      </section>

      <section aria-label="Quote request form" className="bg-cream-100">
        <div className="mx-auto max-w-site px-5 py-14 md:px-8 md:py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
            <Reveal>
              <ContactForm />
            </Reveal>

            <Reveal delay={0.15} className="space-y-8 self-start">
              <div className="border-2 border-verde-900 bg-cream-50 p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-clay-600">
                  Rather call?
                </p>
                <a
                  href={PHONE_HREF}
                  className="mt-2 block font-display text-3xl font-bold text-verde-900 hover:text-clay-600"
                >
                  {PHONE_DISPLAY}
                </a>
                <p className="mt-3 text-sm leading-relaxed text-verde-700">
                  Mon–Fri 7am–6pm · Sat 8am–2pm
                </p>
                <a
                  href={`mailto:${EMAIL}`}
                  className="mt-4 block text-sm font-semibold text-verde-800 underline decoration-clay-500 decoration-2 underline-offset-4 hover:text-clay-600"
                >
                  {EMAIL}
                </a>
              </div>

              <div className="border-2 border-verde-900 bg-verde-900 p-7 text-cream-50">
                <p className="text-xs font-bold uppercase tracking-widest text-gold-400">
                  The fine print, minus the fine print
                </p>
                <ul className="mt-4 space-y-3">
                  {TRUST_SIGNALS.map((t) => (
                    <li key={t} className="flex items-center gap-3 text-sm font-semibold">
                      <span aria-hidden="true" className="block h-1.5 w-1.5 rotate-45 bg-gold-400" />
                      {t}
                    </li>
                  ))}
                  <li className="flex items-center gap-3 text-sm font-semibold">
                    <span aria-hidden="true" className="block h-1.5 w-1.5 rotate-45 bg-gold-400" />
                    Quotes good for 30 days
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
