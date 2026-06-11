import Link from "next/link";
import Topo from "@/components/Topo";
import { CITIES, EMAIL, PHONE_DISPLAY, PHONE_HREF, SERVICES } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-verde-950 pb-24 text-cream-100 lg:pb-0">
      <Topo className="absolute inset-0 h-full w-full text-cream-50 opacity-[0.06]" />
      <div className="mx-auto max-w-site px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold">Verde Lawn &amp; Landscape</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream-200/80">
              Weekly mowing, landscaping, sod, and irrigation for Dallas and the
              northern suburbs since 2014. Same crew, every time.
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-gold-400">
              Licensed &amp; Insured · TX LI #21940
            </p>
          </div>

          <nav aria-label="Footer services">
            <p className="text-xs font-bold uppercase tracking-widest text-cream-200/60">Services</p>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className="text-sm hover:text-gold-400">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer service areas">
            <p className="text-xs font-bold uppercase tracking-widest text-cream-200/60">Where We Work</p>
            <ul className="mt-4 space-y-2.5">
              {CITIES.map((c) => (
                <li key={c.name}>
                  <Link href="/service-areas" className="text-sm hover:text-gold-400">
                    {c.name}, TX
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-cream-200/60">Talk to Us</p>
            <a href={PHONE_HREF} className="mt-4 block font-display text-2xl font-bold hover:text-gold-400">
              {PHONE_DISPLAY}
            </a>
            <a href={`mailto:${EMAIL}`} className="mt-2 block text-sm text-cream-200/80 hover:text-gold-400">
              {EMAIL}
            </a>
            <p className="mt-4 text-sm text-cream-200/80">
              Mon–Fri 7am–6pm
              <br />
              Sat 8am–2pm
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block bg-clay-500 px-5 py-3 text-sm font-bold uppercase tracking-wide text-cream-50 transition-colors hover:bg-clay-600"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-cream-100/15 pt-6 text-xs text-cream-200/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Verde Lawn &amp; Landscape. All rights reserved.</p>
          <p>Proudly serving Dallas, Plano, Frisco, McKinney &amp; Richardson, Texas.</p>
        </div>
      </div>
    </footer>
  );
}
