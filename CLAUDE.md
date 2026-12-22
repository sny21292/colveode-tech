@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing website for Cloveode Technologies (cloveode.com), an IT services studio in Mandi, Himachal Pradesh. Next.js 16 App Router, TypeScript, Tailwind CSS v4, shadcn/ui, `motion` (Framer Motion successor) for animation, three.js for the 3D objects, Lenis for smooth scrolling. Deploys to Vercel. Visual direction (modelled on dot-studio-template.framer.website, at the client’s request): a light warm-grey ground with white cards, one black panel for the closing call, and one solid accent (`--accent-solid`, the logo’s coral); Inter everywhere, semibold and tightly tracked for headings, medium for body; headings in one colour (black), with a supporting line in grey body text beside them; pill buttons with a round chip on the left; one small corner radius on everything (every radius token is 0.375rem, so use `rounded-md`; only tiny dots are round); client work as the picture (never the stock 3D illustrations in `public/process` and `public/services`); pinned scroll sections on the home page. Type is modest: hero 62px, section headings 48px, body 16px.

Next 16 differs from older training data. Read `node_modules/next/dist/docs/` before using an unfamiliar API (params are Promises, `proxy.ts` replaces middleware, `next lint` is gone).

## Commands

```bash
npm run dev                 # dev server on :3000
npm run build               # production build (also type-checks)
npm run start -- -p 3011    # serve the production build
npm run lint                # eslint (flat config, eslint-config-next)
npx tsc --noEmit -p .       # type-check only
node scripts/screenshots.mjs --base http://localhost:3011 --out ./shots --full /            # stitched full-page shot
node scripts/screenshots.mjs --base http://localhost:3011 --out ./shots --mobile / /about  # 390px iPhone viewport
```

No test runner is set up. Visual QA is done with `scripts/screenshots.mjs`, which drives the local Chrome binary via puppeteer-core and logs console errors per page. Use it after any layout or animation change; headless Chrome is the only reliable way to see motion here because background tabs pause `requestAnimationFrame`.

`scripts/brand-assets.mjs` regenerates `public/brand/*` and `src/app/icon.png` / `apple-icon.png` from a source logo PNG using sharp. Re-run it when the client sends final logo files.

## Architecture

Folder rules are in `AGENTS.md`. What lives where:

**Content** (`src/data/`), everything a non-developer might change:
- `site.ts` – name, tagline, email, address, socials, nav, headline figures.
- `services.ts` – six services. `slug` values match the old site’s URLs and must not change without a redirect.
- `projects.ts` – case studies; see the file header for the fields.
- `blog.ts`, `process.ts`, `faq.ts`. Copy used by one page sits in that page’s folder (`Service/data.ts`, `About/data.ts`, `Contact/data.tsx`).

**Pages**: `/`, `/services`, `/services/[slug]`, `/work`, `/work/[slug]`, `/about`, `/blog`, `/blog/[slug]`, `/contact`. The metadata image files, `sitemap.ts`, `robots.ts` and `not-found.tsx` stay at the root of `src/app/`: inside a route group the image URLs get a hash.

**Shell**: `app/layout.tsx` loads the font, JSON-LD, `SmoothScroll` (Lenis, off under `prefers-reduced-motion`) and analytics. `app/(marketing)/layout.tsx` adds the header and footer. Analytics listens for clicks on mailto, tel, map and `/contact` links.

**Design tokens** are in `src/app/globals.css`. The page ground is light grey; `on-tint` is a white panel with an accent glow, `on-ink` a black panel and `on-lava` a panel filled with the accent, and a `<section>` in `<main>` with any of them becomes an inset panel (`on-paper` is the plain ground). Use `text-foreground`, `text-muted-foreground`, `bg-card`, `bg-secondary`, `bg-spot` and `border` rather than raw colours. Type scale: `text-display`, `text-page`, `text-headline`, `text-title`, `text-lede`, `text-article`, `text-copy`, `text-fine`, `text-mono`. Layout: `wrap` (container), `section` (vertical padding); `chip` for small rounded labels. Section openers use `SectionHead` with `title` and a `tail` sentence set as body text. `pin:` is the variant for screens big enough to pin a scene.

**Project pictures** go through `Shared/project-picture.tsx`. The device mockups in `public/work/*-mockup.png` are 1500 × 957; give new ones the same shape.

**Laptop pictures** for the home page’s Selected work are rendered by `brand-source/blender/build_laptop.py` (a laptop with the client’s site on screen and a few objects from their trade; add a slug to `PROPS` for its objects), then `node scripts/posters.mjs public/work/laptop/`. Output is `public/work/laptop/<slug>.webp`.

**Stage objects** for “How a project runs” (compass, magnifier, blocks, rocket) come from `brand-source/blender/build_stages.py` → `public/process/stage-N.webp`. The laptop pictures have a dark screen: `Marketing/Home/work-reel.tsx` lays the client’s pages over it with a projective transform (`SCREEN` holds the corners the laptop script prints). After re-rendering a picture under the same name, delete `.next/dev/cache/images` or the dev server keeps serving the old one.

**Blog**: `src/lib/blog.ts` has the read time, contents list, related posts and `linkify`, which links the first mention of each service topic in an article to its page. The header logo is `public/brand/logo-full.png`, cropped from `brand-source/logo-full.webp`.

**3D**: `brand-source/blender/build_mark.py` models the objects and renders posters and the studio panorama; run it with the Blender binary, then `node scripts/posters.mjs`. Output is `public/3d/`. `<Model name="…" />` (`Shared/Model`) shows the poster first, then the live object. All of them draw through the one WebGL renderer in `Shared/Model/stage.ts`; never create a second one. Reduced motion and browsers without WebGL keep the poster.

**Motion**: `Reveal` for blocks, `WordReveal` for headlines, `Unveil` for pictures (`Shared/reveal.tsx`). Put `motion-still` on every element `motion` animates, so reduced motion shows it at rest. Don’t branch the markup on `useReducedMotion`; the server can’t know the setting, so its hidden starting styles would stick.

**Contact form**: `components/Marketing/Contact/contact-form.tsx` (client, `useActionState`) → `actions.ts` server action → `lib/db.ts` and `lib/email/enquiry.ts`. Variables are listed in `.env.example`. Has a honeypot field named `website`.

## Conventions

- Typographic apostrophes (’) in all prose, including string content. Straight quotes in JSX text fail lint.
- No ALL-CAPS eyebrows (section labels are `Label` from `Shared/section-head`), no “→” in link text; arrows are lucide icons, and an arrow placed last inside a `Button` becomes its round chip. Buttons and links use the shadcn `Button` (`asChild` with `Link`).
- Placeholder content must be flagged in the data file’s header comment.
- Don't commit or deploy without being asked.

## Deploying

Vercel project not yet linked. First deploy: `npx vercel login` (interactive, user runs it), then `npx vercel --prod`, then point the GoDaddy DNS for cloveode.com at Vercel (A record `76.76.21.21`, CNAME `www` → `cname.vercel-dns.com`) and add the env vars from `.env.example` in the Vercel dashboard.
