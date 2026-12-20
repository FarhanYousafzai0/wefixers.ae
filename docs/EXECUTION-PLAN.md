# WeFixers execution plan

Rebuild of getfixer.ae as wefixers.ae: same 34 pages, layout, copy and SEO structure, with WeFixers branding and contact details.

## Stack
Next.js (App Router, every page prerendered), React, TypeScript, Tailwind CSS 4, Lucide icons. No animation library: motion is CSS.

## Phases
1. **Foundation:** settings (`src/config/site.ts`), routes, SEO data, header, footer, shared UI.
2. **Pages, built in parallel by area:**

| Area | Folder | Pages |
|---|---|---|
| Home and booking | `components/home` | 1 |
| FAQs, guidelines, 404, specialist repairs | `components/info`, `local/SpecialistPage` | 5 + 404 |
| Screen services | `components/services` | 2 |
| Battery and camera services | `components/services` | 2 |
| iPhone model pages | `components/models` | 14 |
| Areas, MacBook, iPad | `components/local` | 10 |

3. **Checks:** compare with the original on desktop and mobile, then links, booking, SEO and speed.

## Decisions
- **Server first:** pages ship as HTML. Only the carousel, tabs, filters, mobile menu, booking form and scroll fade-ins use JavaScript.
- **One settings file:** phone, email, address and hours live in `src/config/site.ts`.
- **No invented proof:** the original's reviews, ratings, customer counts and Apple certification claims are not carried over. `src/content/reviews.ts` is empty; the reviews section appears once real reviews are added.
- **SEO:** titles, descriptions, keywords, JSON-LD and sitemap priorities follow the original.
