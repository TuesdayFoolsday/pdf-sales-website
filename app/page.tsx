import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ServicesIndex from "@/components/ServicesIndex";
import Process from "@/components/Process";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTABand from "@/components/CTABand";
import Reveal from "@/components/Reveal";
import { CITIES, PHONE_DISPLAY, SERVICES, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} — Weekly Mowing from $45 in Dallas, Plano & Frisco`,
  description:
    "Weekly lawn mowing from $45 with the same crew every time. Landscape design, sod installation, irrigation repair, and seasonal cleanup across Dallas, Plano, Frisco, McKinney, and Richardson. Licensed, insured, no contracts.",
  alternates: { canonical: "/" },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  description:
    "Residential lawn care and landscaping company serving Dallas, TX and the northern suburbs. Weekly mowing, landscape design, sod installation, irrigation repair, and seasonal cleanup.",
  url: SITE_URL,
  telephone: "+1-214-555-0119",
  email: "howdy@verdelawntx.com",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4218 Garland Rd",
    addressLocality: "Dallas",
    addressRegion: "TX",
    postalCode: "75214",
    addressCountry: "US",
  },
  areaServed: CITIES.map((c) => ({ "@type": "City", name: `${c.name}, TX` })),
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "14:00",
    },
  ],
  makesOffer: SERVICES.map((s) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: s.name },
  })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "480",
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <Hero />
      <Marquee />

      <section aria-label="Services" className="bg-cream-100">
        <div className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-clay-600">
              What we do
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-verde-900 md:text-6xl">
              Five things, done right.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-verde-700 md:text-lg">
              We don&apos;t do everything. We do the five things a North Texas yard
              actually needs — and we do them like our name&apos;s on the truck.
              Because it is.
            </p>
          </Reveal>
          <div className="mt-12 md:mt-16">
            <ServicesIndex />
          </div>
        </div>
      </section>

      <Process />

      <section aria-label="By the numbers" className="bg-cream-100">
        <div className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-clay-600">
              By the numbers
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-verde-900 md:text-6xl">
              Twelve years of showing up.
            </h2>
          </Reveal>
          <div className="mt-12 md:mt-16">
            <Stats />
          </div>
        </div>
      </section>

      <section aria-label="Testimonials" className="border-t-2 border-verde-900 bg-cream-100">
        <div className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24 md:pb-32">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-clay-600">
              The neighbors talk
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-verde-900 md:text-6xl">
              Don&apos;t take our word for it.
            </h2>
          </Reveal>
          <div className="mt-12 md:mt-16">
            <Testimonials />
          </div>
        </div>
      </section>

      <CTABand heading={`One call. ${PHONE_DISPLAY}. Yard handled.`} />
    </>
  );
}
