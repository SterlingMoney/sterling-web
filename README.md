# Sterling website

Marketing site for Sterling, built with [Astro](https://astro.build) and hosted on Netlify.
Pages are plain static HTML; only `/api/waitlist` runs as a server function.

## Run it

Needs Node.js 22.23.4 or newer (`node -v` to check). Astro 7 won't install on older versions.

```bash
npm install
npm run dev        # http://localhost:4321
npm test           # unit tests (pricing rules, waitlist logic)
npm run check      # type check + layer rules
npm run build      # production build into dist/
```

Copy `.env.example` to `.env` and fill in the Supabase values to test the waitlist locally.
Without them the form shows a friendly error and the rest of the site works.

## How the code is organised

Each layer has one job, and a layer may only import from the layers below it.
`npm run check` fails if a file breaks these rules (`scripts/check-layers.mjs`).

```
src/
├── pages/            Routes. Composition only: pick sections, set the page title.
│   └── api/          Server endpoints. The only place the data layer is wired in.
├── layouts/          Page shell: <head>, fonts, nav, footer.
├── components/       UI. No data access, no business rules.
│   ├── ui/           Small building blocks (Button, StarMark).
│   ├── layout/       Nav, Footer.
│   ├── phone/        Phone mockup (blank screen until screens are added).
│   └── sections/     Opening, Journey (scroll story + hero), Pricing, Security, FAQ.
├── features/         Self-contained features. Import them through their index.ts.
│   └── waitlist/     schema (input rules), service (business logic), form (UI), client (browser).
├── domain/           Pure rules and types: money formatting, plans and prices, waitlist contract.
├── data/             Storage. The only code that talks to Supabase.
├── content/          Site copy: story beats, security points, FAQ.
├── config/           Site name, links, nav and footer lists.
├── lib/              Shared plumbing (environment variables checked at startup).
├── scripts/          Browser behaviour: scroll story, star shine, nav.
└── styles/           Design tokens from the Sterling design system, base styles, st- components.
```

Dependency direction: `pages → features / components → domain`, and `pages/api → data → domain`.
The waitlist service never imports Supabase; it receives a repository, which keeps it testable
and lets storage change without touching the rules.

## Common changes

| To change… | Edit |
| --- | --- |
| A price | `src/domain/pricing.ts` (every price on the site reads from here) |
| Story copy or a phone screen | `src/content/story.ts` (set `screen` to an image in `public/screens/`) |
| Nav or footer links, socials | `src/config/site.ts` |
| Colours, type, spacing | `src/styles/tokens.css` (mirror of the design system's tokens) |
| Security or FAQ wording | `src/content/security.ts`, `src/content/faq.ts` |

## Waitlist setup (once)

1. Run `supabase/migrations/001_waitlist.sql` in the Supabase SQL editor. The site can only insert;
   nobody can read the list with the public key.
2. In Netlify, set `SUPABASE_URL` and `SUPABASE_ANON_KEY` under Site configuration › Environment variables.

## Deploy (Netlify + Squarespace domain)

1. Push this folder to its own GitHub repo and import it in Netlify (build settings come from `netlify.toml`).
2. In Netlify › Domain management, add `sterlingmoney.ca` and `www.sterlingmoney.ca`.
3. In Squarespace › Domains › DNS, add only the records Netlify shows you (an A record for the root and
   a CNAME for `www`). Leave the email (MX) records alone, so team@sterlingmoney.ca keeps working.
