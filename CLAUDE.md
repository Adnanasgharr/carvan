**New client from a link? Follow NEW-CLIENT.md.**

# Carvan — multi-client pitch sites

One Next.js codebase (one Vercel project) that serves a concept website per client. Each client is reachable at:
- `<slug>.localhost:3124` — local
- `<name>.vercel.app` — free Vercel alias, listed in `HOST_ALIASES` (`sites/settings.ts`)
- `<slug>.konvoystudio.com` — live subdomain (`ROOT_DOMAIN`)

Both public hostnames must also be added in Vercel → Settings → Domains. The project's own URL
(`carvan-sooty.vercel.app`) and the bare root domain show a 404 on purpose; the client list is local-only.
`carvan` is the template/demo client: all of its content is sample data with Unsplash placeholder photos.

## Stack
- Next.js 16 (App Router, TypeScript, static generation) · React 19
- Tailwind CSS v4 — theme tokens (`brand`, `cream`, `ink`, `gray-1…6`, fonts) in `app/globals.css`
- Framer Motion for all animation (helpers in `components/motion.tsx`)
- `next/image`; remote images only from `images.unsplash.com` (`next.config.ts`)

## Commands
- `npx next dev -p 3124` — dev server → http://carvan.localhost:3124/
- `npm run build` — must pass before showing anything
- `npx next start -p 3124` — production preview (stop whatever is on 3124 first; your `interior` project also uses 3124, and 3123 belongs to another project — never kill those without asking)
- Bare http://localhost:3124/ lists all clients.

## Structure
```
proxy.ts               hostname → client rewrite (alias / <slug>.<ROOT_DOMAIN> / <slug>.localhost → /<slug>/…)
sites/types.ts         the Site type every client config must satisfy
sites/slugs.ts         list of client slugs (proxy reads only this)
sites/registry.ts      slug → config, navLinks(), siteFromParams()
sites/settings.ts      ROOT_DOMAIN, HOST_ALIASES (free *.vercel.app names → slug), LOCAL_PORT
sites/<slug>/index.ts  ALL of a client's content (+ work.ts for case studies)
public/clients/<slug>/ that client's images
app/layout.tsx         html/body, fonts, noindex for everything
app/page.tsx           client index (bare localhost)
app/[site]/…           the client pages: home, services, work, work/[slug], about, contact
components/            one file per section; they only render props, never import content
legacy-static/         old plain-HTML version (unused, git-ignored)
```

## Where each kind of content goes (in `sites/<slug>/index.ts`)
| Content | Field |
|---|---|
| Business name, SEO title/description | `name`, `meta` |
| Phone, email, address, hours, map | `contact` (`hoursSummary` = footer line, `hours` = contact-page rows) |
| Socials | `socials` |
| Theme colours | `theme` (CSS variable overrides, e.g. `"--color-brand"`) |
| Services | `services[]` — `card` = home-grid card (omit to hide on home), `bookingLabel` = contact-form chip it pre-selects |
| Jobs / before & after | `work` (in `work.ts`): `image` = cover, `gallery` = more photos (before photos last) |
| Reviews | `reviews` — word for word, with name + source |
| Owner / team | `technician` (owner card), `team[]`, `pages.about` |
| FAQ | `faq` |
| Prices | `pricing` |
| Guarantee, example quote | `guarantee`, `quoteExample` |
| Home hero, steps, stats, featured job, client logos | `home.*` |
| Page headers/copy | `pages.services / about / work / contact` |
| Service area, insurers, brands | `serviceArea`, `insurers`, `brands` — typed but **not rendered yet** |

Optional fields hide their UI when missing: no phone → no call buttons; no `reviews`, `team`, `faq`, `pricing`,
`work`… → that section (and the "Our Work" nav link) disappears.

## Adding a client (details in NEW-CLIENT.md)
1. Copy `sites/carvan/` → `sites/<slug>/`, replace content; start the file with a sources/caveats comment.
2. Add the slug to `sites/slugs.ts` and `sites/registry.ts` (the build fails if one is missing).
3. Images in `public/clients/<slug>/…`, referenced as `/clients/<slug>/…`.
4. `npm run build`, then check `http://<slug>.localhost:3124/`.
5. Shipping: pick a free `<name>.vercel.app` (`curl -sI` shows `X-Vercel-Error: DEPLOYMENT_NOT_FOUND`; `<slug>.vercel.app`
   is often taken), add it to `HOST_ALIASES`, then in Vercel → Domains add it plus `<slug>.konvoystudio.com` (+ DNS record).

## Rules
- Follow the standing rules in NEW-CLIENT.md §2: plan first and wait for "go"; never commit/push unless told;
  never touch other clients; never invent facts; verify flaws in a real browser.
- Content lives only in `sites/<slug>/`. Components take props — never hard-code a client's text, colour or image.
- One currency per site. Don't mix `$` and `£`.
- Keep every page `noindex` (meta in `app/layout.tsx` + `X-Robots-Tag` header in `next.config.ts`).

## Gotchas
- Next 16: page/layout `params` are a Promise (`await params`); middleware is `proxy.ts`.
- Pages using `useSearchParams` (BookingForm) need a `<Suspense>` boundary.
- Links are root-relative (`/services`): they work on `<slug>.localhost`, not on the raw `/<slug>/…` path.
- Scroll animations (`whileInView`) only fire when the page is really scrolled — for screenshots, scroll the
  whole page first, then capture. Don't put `whileInView` on an element that starts fully clipped.
- If the build fails with errors in `.next/dev/types`, delete that folder (stale generated types).
