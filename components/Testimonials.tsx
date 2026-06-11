import Reveal from "@/components/Reveal";
import { TESTIMONIALS } from "@/lib/site";

function Stars() {
  return (
    <p aria-label="Five star review" className="text-gold-500">
      <span aria-hidden="true" className="text-lg tracking-[0.2em]">
        ★★★★★
      </span>
    </p>
  );
}

export default function Testimonials() {
  return (
    <Reveal stagger className="grid gap-6 md:grid-cols-3 md:gap-8">
      {TESTIMONIALS.map((t, i) => (
        <figure
          key={t.name}
          data-reveal-item
          className={`flex flex-col justify-between border-2 border-verde-900 bg-cream-50 p-7 md:p-8 ${
            i === 1 ? "md:translate-y-10" : ""
          }`}
        >
          <div>
            <Stars />
            <blockquote className="mt-4 font-display text-xl font-medium leading-snug text-verde-900 md:text-2xl">
              “{t.quote}”
            </blockquote>
          </div>
          <figcaption className="mt-6 text-xs font-bold uppercase tracking-widest text-clay-600">
            {t.name} · {t.location}
          </figcaption>
        </figure>
      ))}
    </Reveal>
  );
}
