import Link from "next/link";
import Topo from "@/components/Topo";
import Reveal from "@/components/Reveal";
import { PHONE_DISPLAY, PHONE_HREF, TRUST_SIGNALS } from "@/lib/site";

/** Repeated end-of-page call to action. */
export default function CTABand({
  heading = "Ready for a yard you don't have to think about?",
}: {
  heading?: string;
}) {
  return (
    <section aria-label="Get a free quote" className="grain relative overflow-hidden bg-verde-900 text-cream-50">
      <Topo className="absolute inset-0 h-full w-full text-cream-50 opacity-[0.07]" />
      <div className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
            {heading}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-cream-200/90 md:text-lg">
            Quotes are free, usually back to you the same day, and good for 30 days.
            No contracts — we earn the next visit every visit.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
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
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {TRUST_SIGNALS.map((t) => (
              <li
                key={t}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-400"
              >
                <span aria-hidden="true" className="block h-1.5 w-1.5 rotate-45 bg-gold-400" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
