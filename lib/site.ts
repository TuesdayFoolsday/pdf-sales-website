export const SITE_NAME = "Verde Lawn & Landscape";
export const SITE_URL = "https://www.verdelawntx.com";
export const PHONE_DISPLAY = "(214) 555-0119";
export const PHONE_HREF = "tel:+12145550119";
export const EMAIL = "howdy@verdelawntx.com";

export type Service = {
  slug: string;
  number: string;
  name: string;
  price: string;
  tagline: string;
  description: string;
  bullets: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "weekly-mowing",
    number: "01",
    name: "Weekly Mowing",
    price: "From $45 / visit",
    tagline: "Same crew, same day, every week.",
    description:
      "Mow, edge, string-trim, and blow — every visit, no shortcuts. You get the same two-person crew on the same day each week, so your lawn always looks like it's Friday afternoon. We close the gates, watch for dogs, and leave the sidewalk cleaner than we found it.",
    bullets: [
      "Mow, edge, trim, and blow on every visit",
      "Same crew assigned to your route — they learn your yard",
      "Text the night before, photo when we're done",
      "Skip a week anytime. No contracts, ever",
    ],
  },
  {
    slug: "landscape-design",
    number: "02",
    name: "Landscape Design",
    price: "Free design consult",
    tagline: "Built for Texas heat, not a catalog.",
    description:
      "Beds, borders, native plantings, stone work, and shade trees chosen for blackland clay and a North Texas August — not for how they look in a brochure from Oregon. We design it, plant it, and stand behind every plant for a full year.",
    bullets: [
      "Native and adapted plants that survive zone 8a summers",
      "Stone borders, steel edging, and walkway work",
      "Drip-converted beds to cut your water bill",
      "One-year warranty on every plant we put in the ground",
    ],
  },
  {
    slug: "sod-installation",
    number: "03",
    name: "Sod Installation",
    price: "From $1.85 / sq ft",
    tagline: "New lawn in a day, roots in two weeks.",
    description:
      "Bermuda, Zoysia, or St. Augustine — cut fresh, never off a pallet that sat over the weekend. We strip what's dead, grade it right, roll it tight, and water it in. Most yards are done in a single day, and you're mowing it yourself in three weeks.",
    bullets: [
      "Tifway 419 Bermuda, Palisades Zoysia, or Raleigh St. Augustine",
      "Old turf stripped and hauled off, grade corrected",
      "Sod cut within 24 hours of install — never pallet-stale",
      "Watering schedule taped to your back door before we leave",
    ],
  },
  {
    slug: "irrigation-repair",
    number: "04",
    name: "Irrigation Repair",
    price: "$95 diagnostic, applied to repair",
    tagline: "Find the leak before it finds your water bill.",
    description:
      "Broken heads, busted valves, wiring gremlins, and controllers stuck in 2009. Our licensed irrigators walk every zone, mark every problem with a flag, and hand you a straight quote before a single wrench comes out. The diagnostic fee comes off the repair.",
    bullets: [
      "Licensed Texas irrigators (TX LI #21940)",
      "Full system walk-through with flagged problem report",
      "Head, valve, line, and controller repair or replacement",
      "Smart controller upgrades that pay for themselves in a summer",
    ],
  },
  {
    slug: "seasonal-cleanup",
    number: "05",
    name: "Seasonal Cleanup",
    price: "From $249",
    tagline: "Spring and fall resets that keep the year easy.",
    description:
      "Leaves out, beds cut back, ornamental grasses trimmed, gutters cleared, and fresh mulch laid two inches deep. One hard-working day in March and one in November keeps your yard from ever getting away from you.",
    bullets: [
      "Full leaf removal, hauled off — not blown to the curb",
      "Perennials and grasses cut back on the right schedule",
      "Hardwood mulch refreshed in all beds",
      "Gutter and flower-bed debris cleared and hauled",
    ],
  },
];

export type City = {
  name: string;
  blurb: string;
  neighborhoods: string;
};

export const CITIES: City[] = [
  {
    name: "Dallas",
    blurb:
      "Where we started — one truck and a 21-inch mower in Lakewood, 2014. Old trees, old sprinkler systems, and yards with real character. We know which M Streets lawns flood and which Preston Hollow live oaks drop everything in February.",
    neighborhoods: "Lakewood · M Streets · Lake Highlands · Preston Hollow · East Dallas",
  },
  {
    name: "Plano",
    blurb:
      "Mature trees out east, newer builds out west, and HOA letters everywhere in between. We keep more than 300 Plano yards on weekly routes — if you got a notice about your edging, we can make it the last one.",
    neighborhoods: "West Plano · Legacy · Willow Bend · East Plano",
  },
  {
    name: "Frisco",
    blurb:
      "Builder-grade sod over compacted clay is half our Frisco work — we fix what the builder rushed. The other half is keeping new lawns sharp in neighborhoods that grew up faster than their trees did.",
    neighborhoods: "Starwood · Phillips Creek Ranch · The Trails · Panther Creek",
  },
  {
    name: "McKinney",
    blurb:
      "From historic district lots with hundred-year-old pecans to Stonebridge Ranch fairway views. McKinney yards run big out here, and our route pricing stays honest when the square footage doesn't.",
    neighborhoods: "Historic District · Stonebridge Ranch · Craig Ranch · Eldorado",
  },
  {
    name: "Richardson",
    blurb:
      "Canyon Creek ranch homes, Duck Creek greenbelt lots, and some of the best-kept St. Augustine in the metroplex. Richardson was our second route, and it's still one of our tightest.",
    neighborhoods: "Canyon Creek · Duck Creek · Heights Park · Breckinridge",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  location: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Three lawn crews quit on me in two years. Verde has been here every Thursday for three. The yard has never looked better, and I've never once had to think about it.",
    name: "Mike R.",
    location: "Lakewood",
  },
  {
    quote:
      "They redid our front beds in March, then texted me in July — during the heat wave — to check on the plants. Who does that? Every plant made it.",
    name: "Danielle T.",
    location: "Plano",
  },
  {
    quote:
      "Quoted me in an hour, sodded the whole backyard on a Saturday, and my kids were playing on it two weeks later. Straight shooters, fair price, zero surprises.",
    name: "Carlos M.",
    location: "Frisco",
  },
];

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export const STATS: Stat[] = [
  { value: 2400, suffix: "+", label: "Yards serviced every month" },
  { value: 12, suffix: "", label: "Years in business" },
  { value: 480, suffix: "+", label: "Five-star reviews" },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Quote",
    copy: "Tell us your address. We measure your lot from above, price it straight, and text you a quote — usually inside two hours. No walkthrough, no salesman at your door.",
  },
  {
    number: "02",
    title: "Schedule",
    copy: "Pick your day and you're on the route. Same day, same crew, every week — and a text the night before, every time, so you're never surprised by a mower at 8 a.m.",
  },
  {
    number: "03",
    title: "Service",
    copy: "Mow, edge, trim, blow. Gates latched, dogs accounted for, clippings off your sidewalk and out of your pool. Done right before you're home from work.",
  },
  {
    number: "04",
    title: "Follow-up",
    copy: "After every visit you get a photo and a note. Something off? Say the word and we're back within 48 hours to make it right — free, no argument.",
  },
];

export const TRUST_SIGNALS = ["Licensed & Insured", "Free Quotes", "No Contracts"];
