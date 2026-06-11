const ITEMS = [
  "Weekly Mowing",
  "Landscape Design",
  "Sod Installation",
  "Irrigation Repair",
  "Seasonal Cleanup",
  "Free Quotes",
  "No Contracts",
];

/** Scrolling service ticker. Pure CSS animation; freezes under reduced motion. */
export default function Marquee() {
  const row = (hidden: boolean) => (
    <span aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-6 font-display text-lg font-semibold uppercase tracking-wide md:text-2xl">
            {item}
          </span>
          <span aria-hidden="true" className="block h-2 w-2 rotate-45 bg-verde-900" />
        </span>
      ))}
    </span>
  );

  return (
    <div className="overflow-hidden border-y-2 border-verde-900 bg-clay-500 py-3.5 text-cream-50 md:py-4">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
