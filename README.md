# Verde Lawn & Landscape

Marketing website for Verde Lawn & Landscape, a fictional residential lawn care
and landscaping company serving Dallas, TX and the northern suburbs (Plano,
Frisco, McKinney, Richardson).

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **GSAP + ScrollTrigger** for scroll animations (all gated behind
  `prefers-reduced-motion: no-preference`)
- No CMS, no backend — fully static content. The contact form is UI only.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
| --- | --- |
| `/` | Home — hero, service index, pinned horizontal "Our Process", stats counters, testimonials |
| `/services` | Service detail sections with anchors (`#weekly-mowing`, `#landscape-design`, `#sod-installation`, `#irrigation-repair`, `#seasonal-cleanup`) |
| `/about` | Company story, values, crew |
| `/service-areas` | City-by-city coverage |
| `/contact` | Quote request form (no submission logic) |

## Notes

- All content (copy, phone number, reviews, license number) is fictional.
- Images are intentional CSS-pattern placeholders with descriptive alt text —
  no external image requests.
- LocalBusiness JSON-LD schema is embedded on the home page.
