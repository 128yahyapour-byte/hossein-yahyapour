# Hossein Yahyapour — Personal Brand Website

A production-quality, bilingual (FA/EN) personal brand + resume site for a serial
internet-business founder, built with **Next.js 15 (App Router) + TypeScript +
Tailwind CSS v4**, statically exported for free static hosting (GitHub Pages,
FreeMilk preview).

## Stack

| Concern | Choice | Why |
|---|---|---|
| Framework | Next.js 15, App Router, static export | SEO + speed, zero server cost |
| Styling | Tailwind CSS v4 (CSS-first tokens) | design tokens as CSS variables |
| Animation | Framer Motion | scroll reveals, counters, page feedback |
| i18n | Hand-rolled, typed dictionaries in `/[locale]` routes | FA (RTL) + EN (LTR) with static export, ~zero runtime cost |
| Icons | Inline Lucide-style SVGs (`components/ui/icons.tsx`) | no icon runtime dependency |
| Hosting | Static files | GitHub Pages workflow included |

Deliberate deviations from the brief: `next-intl` replaced by a 40-line typed
i18n layer (static-export-safe, no provider bloat); `shadcn/ui` primitives are
hand-rolled in `components/ui/` in the same API style without the CLI/runtime;
MDX blog omitted (optional in the brief).

## File structure

```
app/
  globals.css            design tokens, dark theme, aurora/marquee keyframes
  sitemap.ts, robots.ts  SEO routes (generated at build)
  [locale]/
    layout.tsx           root layout: fonts, theme script, nav, footer, JSON-LD
    page.tsx             Home: hero, trust bar, about teaser, bento, skills,
                         experience + projects previews, CTA
    about/page.tsx       editorial about, values, full facts + skills
    experience/page.tsx  full career timeline (10 ventures)
    projects/page.tsx    full project grid
    contact/page.tsx     contact form + direct channels
components/              section components + ui/ primitives (button, card, badge, icons)
lib/
  data.ts               all résumé content (ventures, skills, contact) — edit here
  dictionaries/fa.ts    Persian copy (source of truth for the Dict type)
  dictionaries/en.ts    English copy
  i18n.tsx, theme.tsx   locale + theme providers
scripts/postbuild.mjs    copies out/fa/index.html → out/index.html (root entry)
.github/workflows/deploy.yml   builds and deploys to GitHub Pages
docs/design-system.md    full design system & UX specification
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000 → /fa (Persian), /en (English)
npm run build      # static export to out/ (+ postbuild root copy)
```

## Deploy

**GitHub Pages:** push to `main` — the included workflow builds with
`NEXT_PUBLIC_BASE_PATH=/hossein-yahyapour` and deploys `out/`.
Live at: `https://128yahyapour-byte.github.io/hossein-yahyapour/`

**Any static host (Vercel/Netlify/FreeMilk preview):** build with **no**
`NEXT_PUBLIC_BASE_PATH` and serve the `out/` directory.

## Personalization guide

1. **Content** — everything lives in `lib/data.ts` (ventures, skills, contact)
   and `lib/dictionaries/{fa,en}.ts` (all copy). Nothing is hardcoded in pages.
2. **Colors / theme** — edit the CSS variables at the top of `app/globals.css`
   (`:root` = light, `.dark` = dark). Accent color is `--accent`.
3. **Fonts** — swap the `next/font/google` imports in `app/[locale]/layout.tsx`
   (currently Vazirmatn + Inter).
4. **Profile photo** — replace the monogram block in `components/hero.tsx`
   with a `next/image` (add the file to `public/`, e.g. `public/avatar.webp`).
5. **CV file** — drop your PDF at `public/resume.pdf`, then restore the
   "Download CV" button: import `DownloadIcon` in `components/hero.tsx` /
   `components/navbar.tsx` and point a `Button` at `"/resume.pdf"`. The button
   is currently omitted so no visitor hits a 404 before the file exists.
6. **Social links** — add real profile URLs in `components/footer.tsx`.
7. **Project screenshots** — replace the gradient monogram cover in
   `components/projects-grid.tsx` with an `<img>`/`next/image` per venture.

### Content honesty note
All numbers and descriptions come from the résumé. The contact form opens the
visitor's mail client (no backend); testimonials section is intentionally not
rendered until real quotes exist — the pattern is ready in the design doc.

## Accessibility & performance

- WCAG 2.2 AA targets: skip-to-content link, semantic landmarks, `aria-current`
  nav state, labelled form fields with inline `role="alert"` errors, visible
  focus rings, `prefers-reduced-motion` fully honored, RTL via logical
  properties (`ps-`, `me-`, `start-` utilities).
- Core Web Vitals: static export, no layout-shifting animations (JS applies
  initial states), `font-display: swap` via `next/font`, lazy client bundles,
  form assets are zero-dependency.

## Future improvements (suggested next 3–5)

1. **Case-study pages** per venture (`/[locale]/work/[slug]`) generated from
   `lib/data.ts` — the timeline rows already link-ready.
2. **Testimonials** with real quotes, rendered from data once collected.
3. **Blog / MDX** with `next-mdx-remote` on static export for writing.
4. **Booking CTA** (Calendly) on the contact page for consulting calls.
5. **View Transitions API** page transitions + OG images generated at build.
