# E.F.A. Public School — Website

Marketing/informational website for **E.F.A. Public School**, Ramgarh, Kaimur (Bhabua), Bihar.
Recreated from the Claude Design handoff (`../design-reference/`) with content and media
migrated from the school's existing site (www.efapublicschool.com).

## Stack

- **Next.js 16** (App Router, Turbopack, static prerender — all routes are `○ Static`)
- **Tailwind CSS v4** (design tokens in `app/globals.css` `@theme`)
- **next/font** — Spectral (headings) + Mukta (body), self-hosted
- **lucide-react** icons

## Run

```bash
npm run dev     # development
npm run build   # production build
npm start       # serve production build
```

## Routes

`/` · `/about` · `/academics` · `/admissions` · `/fees` · `/news` · `/gallery` · `/contact` · `/disclosure`
(+ `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, favicon/apple icons)

## Where things live

- `lib/site-config.ts` — **single source of truth**: address, phones, emails, hours, fee rows,
  nav, disclosure documents. Edit here to change everywhere.
- `lib/news.ts` — news + events data (swap for a CMS later; components only consume this module).
- `components/ui` — Button, Reveal (scroll animation), CountUp, Photo, Placeholder, Skeleton,
  SectionHeader, PageHero, JsonLd.
- `components/site` — SiteHeader (sticky + mobile drawer), SiteFooter.
- `components/home` — one component per homepage section.
- `public/images` — web-optimized photos from the school's existing site (semantic names).
- `public/documents` — CBSE mandatory-disclosure PDFs + prospectus (from the existing site).

## SEO

Per-page metadata + canonical URLs, Open Graph/Twitter cards, JSON-LD (`School` sitewide,
`BreadcrumbList` on inner pages, `FAQPage` on admissions), sitemap, robots, web manifest.
Scroll-reveal animations are gated on a `js-anim` class so crawlers/no-JS visitors always
see full content; count-up stats server-render their final values.

## Pending from the school (placeholders)

- **Fee amounts** — shown as `₹ —` (`lib/site-config.ts` → `feeRows` / `feeTable`)
- **Amit Kumar (School Manager) photo** — placeholder card on `/about`
- **Enquiry & contact forms** — validate locally and show a success state; wire the submit to
  email/WhatsApp/backend before launch (`components/forms/*`)
- Some infrastructure photos on the old site were Wix/Unsplash stock; the rebuild prefers the
  school's own photos, with stock used only where the old site used it (e.g. science-lab, library).
