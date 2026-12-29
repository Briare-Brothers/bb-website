# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing site for Briare Brothers. A Next.js 14 App Router site exported as static HTML: a one-page home route with a Three.js background and framer-motion reveals, plus static landing and legal pages for the eleven live wallpapers under `/reactor`, `/enchanted-rose`, `/material-live-wallpaper`, `/hexorb`, `/gangsters-paradise`, `/tiltwater`, `/snowglobe`, `/parallax-cube`, `/angle`, `/pinpoint` and `/dunefield`. Node 20 is pinned in `.node-version` and `netlify.toml`.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export -> out/, then scripts/check-play-links.mjs
npx serve out      # preview the production build
npm run lint
```

- `npm start` does not work. Next 14 refuses `next start` when `output: 'export'` is set in `next.config.mjs`. Serve `out/` with a static server instead.
- `npm run lint` has no committed ESLint config, so the first run prompts interactively to create one. Don't rely on it in non-interactive sessions.
- There are no tests. `npm run build`, with its Play link check, is the only verification step.

## Architecture

**Home page, composed of sections.** `app/page.tsx` renders every section in order: Scene3D, Navigation, Hero, ProductsSection, SoftwareSection, AboutSection, ContactSection, Footer. Home navigation is hash anchors only. The nav label "Services" points at `#software`, and `Navigation.tsx` and `Footer.tsx` each keep their own copy of the link list, so section `id`s and both link lists must stay in sync.

**Product pages.** Each wallpaper's folder under `app/` holds its landing page (`page.tsx`), `privacy-policy/`, `terms-of-service/` and a `layout.tsx`. Because the home nav is anchor-only, these routes get their own header and footer: each `layout.tsx` renders `components/AppShell.tsx`, which nests inside the root layout. They are plain server components with no framer-motion, reuse the globals.css classes, and set `alternates.canonical` to `https://www.briarebrothers.com/...` (see Deployment). The Android apps link to these URLs from their settings screens, so don't rename them without a redirect.

Parallax Cube (`app/parallax-cube/`, legal pages added 2026-11-28 so its Play listing has policy URLs) got its landing page on 2026-12-19, after the app moved to the Briare Brothers Play account on 2026-12-18: it is in `lib/apps.ts` and `appSlugs` and its layout renders AppShell like the others. Its page copy is section 5 of `Work/live-wallpapers/parallax-cube/Store Listing/2026/play-listing.md` (4.0.1). Its privacy policy describes version 4.0, the rebuild on the Live Wallpaper SDK with Sentry and the analytics package (and its "Share anonymous usage data" switch), like HexOrb's, and keeps a "Version 3.0 and earlier" section for the 2021 build (Firebase Analytics with the advertising ID, Crashlytics and Remote Config, no switch) that Play served until 4.0 shipped (2026-11-30).

Angle (`app/angle/`, legal pages added 2026-11-29 because version 2.0 links to these URLs) got its landing page on 2026-12-24: it is in `lib/apps.ts` and `appSlugs` and its layout renders AppShell like the others. Its page copy is section 4 of `Work/live-wallpapers/angle-live-wallpaper/Store Listing/2026/growth-2026-12.md`, checked against the app. Its slug isn't its project folder's name, so `scripts/app-images.py` maps it in `FOLDERS`. Its privacy policy describes version 2.0 (version code 5), the rebuild on the Live Wallpaper SDK with Sentry and the analytics package and its "Share anonymous usage data" switch, like Parallax Cube 4.0's. It has no section for the 2014-2016 build.

ChefAide (`app/chefaide/`, added 2026-12-07 so its store listings have policy URLs) has only `privacy-policy/` and `terms-of-service/`: it isn't in `lib/apps.ts`, the sitemap or the home cards, and its `layout.tsx` is self-contained like MTGDB's, because AppShell's header links to a landing page it doesn't have. It is a recipe app with accounts, not a wallpaper, so its pages share none of the wallpapers' wording. Both describe the Flutter rewrite in `Work/chefaide`, which had not been released when they were written: the store builds (Play 2.2.1 from February 2024, App Store 1.0.4 from September 2023) are the old native app. The pages name the old app by those dates, not by version number, because the rewrite's version number was not settled, and the privacy policy points the old app to `https://spacecadetapps.com/chefaide/privacy_policy.html`. The privacy policy was written from the rewrite's code (Firebase Auth, Firestore and Storage, Mixpanel, Google Analytics for Firebase, Crashlytics, AdMob rewarded ads, RevenueCat, and Anthropic, OpenAI and Google for AI), so recheck it against that code when the app changes what it collects or sends. Its “Deleting your account and data” heading has the id `delete-account`, for a store form that asks for an account deletion URL (`/chefaide/privacy-policy#delete-account`). When it gets a landing page, add it to `lib/apps.ts` and switch its layout to AppShell.

MTGDB (`app/mtgdb/`) has only its legal pages too, with a self-contained `layout.tsx` like ChefAide's. Its privacy policy (added 2026-12-28) was written from the app's code at version 4.1.4 (Firebase Auth with anonymous accounts, Firestore, Google Analytics for Firebase, Crashlytics, AdMob, ML Kit, RevenueCat, and OpenAI through Cloud Functions), so recheck it against that code when the app changes what it collects or sends. Its “Deleting your account and data” heading has the id `delete-account`, for the store form that asks for an account deletion URL (`/mtgdb/privacy-policy#delete-account`).

Snow Globe Worlds (`app/snowglobe/`, added 2026-12-15 before its Play release) has its landing page, privacy policy and terms, and an entry in `lib/apps.ts` with images under `public/apps/snowglobe/`, and its slug was added to `appSlugs` when the app went live on Google Play (2026-12-15). The counts listed below were raised for it on 2026-12-19, together with Parallax Cube's.

- `lib/apps.ts` holds the facts shared by the landing pages, layouts, `app/sitemap.ts` and the home cards: slug, name, package, short and meta descriptions, and the URL helpers (Play URL, legal paths, image paths).
- **Google Play links carry a tag** (since 2026-12-29), so installs from the site can be counted: `playUrl(app, place)` adds a `referrer` with `utm_source=briarebrothers.com`, `utm_medium=website` and the button's place as `utm_campaign` (`landing_top`, `landing_bottom` or `home_list`). `playListingUrl(app)` is the plain address, for the JSON-LD only. `npm run build` ends with `scripts/check-play-links.mjs`, which fails the build if any exported page links to a Play listing without the tag. Don't rename the values: that would split an app's install history.
- `components/AppLanding.tsx` renders every landing page and builds its `metadata` (title, description, canonical, Open Graph, Twitter card) and its `SoftwareApplication` JSON-LD. Each `app/<slug>/page.tsx` passes only that app's copy (intro, features, what's included), taken from section 2 of `Work/<app>/Store Listing/2026/play-listing.md`. Keep "free", "best", "#1", third-party brands and film names out of it.
- Images live in `public/apps/<slug>/` under fixed names: `icon.png` (512), `screen-1.jpg` to `screen-4.jpg` (1080 × 1920, JPEG quality 82) and `og.jpg` (1200 × 630). Replace a file to change an image; no code change is needed. `scripts/app-images.py` rebuilds them: it converts the screenshots listed in its `SCREENSHOTS` map, writes a placeholder (dark gradient with the app name) for apps not listed where no file exists yet, and draws `og.jpg` from the icon.
- `app/sitemap.ts` and `app/robots.ts` use `dynamic = 'force-static'`, so the export writes `out/sitemap.xml` and `out/robots.txt`. The sitemap lists the home page and every app's three pages from `lib/apps.ts`.

**Redirects live in `next.config.mjs`.** Gangsters Paradise moved from `/gangstersparadise` to `/gangsters-paradise` on 2026-11-13, and app builds up to version code 5 link to the old privacy policy URL, so `/gangstersparadise/*` redirects to `/gangsters-paradise/*`. The `redirects()` rule in `next.config.mjs` is what runs in production: Vercel applies it as a 308 even though the build is a static export, and `next dev` applies it too. `next build` still warns that redirects don't work with `output: 'export'`; that holds for plain static hosts, not Vercel. `public/_redirects` repeats the rule in Netlify's format and has no effect on the live site (see Deployment). Keep it in step while the Netlify files remain.

**Scene3D must stay client-only.** `page.tsx` loads it through `next/dynamic` with `ssr: false` because React Three Fiber cannot server-render. `transpilePackages: ['three']` in `next.config.mjs` is part of the same requirement. Importing Scene3D directly breaks the build.

**Reveal pattern.** Every home-page component is `'use client'`. Hero and Navigation animate on mount. The below-the-fold sections (Products, Software, About, Contact) all use the same pattern: a `useRef` on the section container plus framer-motion `useInView(ref, { once: true, amount: ... })` driving `animate`. New home sections should copy this rather than invent another.

**Content is hardcoded data inside components, and some of it is duplicated.** When a product is added, removed, renamed, or changes status, update all of:
- the `products` array in `components/ProductsSection.tsx` (card content, status, accent hex, store links, and an optional `page` path that renders a "Learn more" link to an internal route). `link` renders an "App Store" button and `linkAndroid` a "Google Play" one. The wallpapers share one "Live Wallpapers" card: its `wallpapers` list comes from `appSlugs` in `lib/apps.ts`, and each row shows the app's icon, name and short description, links to its landing page and has its own Google Play button. A new wallpaper in `lib/apps.ts` appears in that card without a change here.
- the "Products Shipped" stat in `components/Hero.tsx`
- the "Products" row in the facts list in `components/AboutSection.tsx`
- `description` and `keywords` in the `metadata` export in `app/layout.tsx`
- for a live wallpaper, its entry in `lib/apps.ts`, its folder under `app/` and its images under `public/apps/`

"Products Shipped" counts the cards marked LIVE (8 on 2026-11-20: Aboyeur, the Live Wallpaper SDK, MTGDB and the five wallpapers; 9 with Tiltwater; 11 with Snow Globe Worlds and Parallax Cube on 2026-12-19; 12 with Angle on 2026-12-24; 14 with Pinpoint and Dunefield on 2026-12-28). The wallpapers still count one each, though they share a single card since 2026-12-09. Before then it counted every card, in development or not.

The Aboyeur order count is duplicated the same way: it appears in the Hero "Orders Processed" stat and twice in the Aboyeur entry in `ProductsSection.tsx` (the `description` text and `metric.value`). Update all three together.

The root `layout.tsx` sets `metadataBase` and the site-wide title, description and keywords. The home page's canonical and Open Graph tags are in `app/page.tsx`, so the legal pages, which set no Open Graph tags, don't inherit them.

**Styling.** Tailwind plus a small set of semantic classes in `app/globals.css`: `.card` (glass panel), `.gradient-text`, `.gradient-text-color`, `.grid-bg`, `.hero-orb`, `.stat-number`, and the status dots `.dot-live` / `.dot-beta` / `.dot-dev` / `.dot-early`. Product status badges pair a `dotClass` with a `statusClass` and an `accent` hex in the product data. Inter is loaded through a Google Fonts `@import` in globals.css. The `@/*` path alias resolves to the repo root.

## Deployment

Vercel serves the live site (checked 2026-11-13: responses carry `Server: Vercel`). The Vercel project is `briare-brothers` in the `tys-projects-d93371f8` team, configured by `vercel.json` (`framework: nextjs`). Its `outputDirectory` is `.next`, which doesn't match the `out/` export, but deploys work.

- Each push to a PR branch gets a preview deployment and a "Vercel" check on the PR. Previews are behind Vercel's login (Deployment Protection): `curl` gets a 302 to `vercel.com/sso-api`, so open them in a browser signed in to Vercel.
- Merging to `main` deploys production. PR #6's pages were live about a minute after the merge.
- `briarebrothers.com` redirects to `www.briarebrothers.com` (308), so every URL the site states about itself uses www: canonicals, `metadataBase`, Open Graph and JSON-LD URLs, the sitemap and robots.txt. The landing pages, sitemap and robots take it from `SITE_URL` in `lib/apps.ts`; the legal pages hardcode their canonicals. A canonical or sitemap entry on the bare domain would point at a redirect, which search engines may ignore or report.
- Unknown paths return a 404 page. Nothing falls back to the home page the way Netlify's `/* -> /index.html` rule would.

`netlify.toml` and `public/_redirects` are Netlify configuration and don't affect the live site. Whether a Netlify site still builds from this repo hasn't been checked.

## README is stale

`README.md` describes a crypto-investment site, lists a `CryptoSection.tsx` that no longer exists, and gives a different contact email than the site uses. Don't rely on it beyond the install, dev, and build commands.
