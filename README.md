# wefixers.ae

Website for WeFixers, doorstep iPhone, MacBook and iPad repair in Dubai. Built with Next.js, TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things are

| To change | Edit |
|---|---|
| Phone, email, address, hours | `src/config/site.ts` |
| Page text and FAQs | `src/content/` |
| SEO titles and descriptions | `src/content/seo-meta.json` |
| Customer reviews | `src/content/reviews.ts` (the section shows once it has entries) |
| Icons | `scripts/icons.json`, then `npm run icons` |
| Logo | `src/components/ui/Logo.tsx` and `public/favicon.svg` |

The build plan and decisions are in `docs/EXECUTION-PLAN.md`.
