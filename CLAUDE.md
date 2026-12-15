# Odysense.com — Project Context for Claude Code

Read this file fully before making changes. It records every decision, rule and fact established while
building this site. If the repo and this file disagree, the repo reflects what was actually deployed;
flag the discrepancy to the owner instead of silently "fixing" either one.

---

## 1. What this project is

The full rebuild of **odysense.com**, the website of Odysense, a Doha-based digital agency and software
company headquartered at the Innovation Centre, Qatar Science & Technology Park (QSTP).

**Primary goal: lead generation, mainly through organic SEO.**
- Primary markets: Qatar and Saudi Arabia. Secondary markets: the rest of the GCC and the US.
- Focus areas: design and development services, with e-commerce as the main specialty; gamification
  and brand activations for events; and selling the company's own products (WASL, QFlow, Store Portal
  and others).
- The owner is a solo founder. Claude Code replaces the old drag-and-drop builder: it creates and
  updates pages and features on request, always within the existing design system.

**Status:** live in production on odysense.com, deployed from this repo via Vercel. The previous
WordPress/WPBakery site on cPanel has been replaced.

---

## 2. Stack, hosting and deployment

| Area | Detail |
|---|---|
| Framework | Next.js 16 (App Router; 16.5.2 since 2026-12-15, security patch), React 19, TypeScript |
| Styling | Plain CSS design system in `app/globals.css` (no Tailwind) |
| Content | TypeScript data files in `lib/` (no CMS yet; see backlog); Arabic text in `lib/ar/` |
| Languages | English at the root, Arabic under `/ar/` with the same slugs (RTL, hreflang); see section 5 "Arabic site" |
| Hosting | Vercel, auto-deploying on every push to `main` |
| Repo | `github.com/odysense-technologies/odysense-website` (private; files at the repo root) |
| Domain | `odysense.com` is primary and non-www (Vercel → Domains: apex = Production, `www` = 308 → apex; fixed 2026-10-09) |
| DNS | Managed in **cPanel Zone Editor**. Only the apex A record and the `www` record point to Vercel |
| Owner's machine | Windows, **PowerShell 5.1**: no `&&` chaining, so give commands one per line |

### DNS warning: never change nameservers
The subdomains `ai.odysense.com`, `qflow.odysense.com` and `wasl.odysense.com`, plus the email MX records,
live on cPanel. Never move nameservers to Vercel and never touch those records. Only the apex and `www`
records belong to this site.

### Deployment rules
- Run `npm run build` and make sure it passes before every commit.
- `trailingSlash: true` is deliberate, to keep parity with the old WordPress URLs. Never turn it off.
- Keep Next.js patched; Vercel blocks vulnerable versions. Upgrade with
  `npm install next@latest react@latest react-dom@latest`.
- `.gitignore` covers `node_modules`, `.next`, `out`, `.env*` and `.vercel`. `.gitattributes` sets
  `* text=auto eol=lf`. Never commit `node_modules`: it holds a binary over 100 MB that GitHub rejects.

### Environment variables (Vercel → Settings → Environment Variables)
| Variable | Purpose | Status |
|---|---|---|
| `RESEND_API_KEY` | Sends lead emails (server-side only) | Set. **Rotate it**: it was once pasted into a chat |
| `CONTACT_TO` | Lead recipient (defaults to `contact@odysense.com`) | Optional |
| `CONTACT_FROM` | Sender, e.g. `Odysense Website <leads@odysense.com>` | Set (seen 2026-12-15 via `/api/contact/?status=1`: `testSender: false`). Delivery still depends on `odysense.com` being verified in Resend |
| `NEXT_PUBLIC_GA_ID` | GA4 Measurement ID (code falls back to `G-XXE190R73Z`) | Optional |
| `DATABASE_URL` / `POSTGRES_URL` | Neon Postgres: live-game rooms and, since 2026-12-15, every lead (`leads` table) | Connected |
| `LEADS_PASSWORD` | Password for the private leads page `/tools/leads/` (12+ characters; the page stays off until set) | Set by the owner 2026-12-15. Live check's leads step confirms it (`wrong-password` = active) |

| `GSC_SERVICE_ACCOUNT_B64` | Claude Code **cloud environment** variable (not Vercel): base64 of the Search Console service-account key | Set 2026-10-09 |
| `GSC_SITE_URL` | Claude Code cloud environment variable; should be `https://odysense.com/` (the script hardcodes this) | Set |

**Never commit secrets or put them in client code.**

### Google Search Console access (since 2026-10-09)
- Property: URL-prefix `https://odysense.com/`. Service account
  `seo-audit-agent@seo-audit-agent-511116.iam.gserviceaccount.com` is a **Full** user.
- Use `python3 scripts/search_console.py` (`perf`, `inspect URL…`, `sitemaps`, `submit-sitemap`).
  Never print or commit the key.
- The API can read performance and index status and manage sitemaps. It **cannot** request indexing;
  the owner clicks "Request indexing" in the Search Console UI.
- The old WordPress `sitemap_index.xml` was removed from Search Console on 2026-10-09; only
  `sitemap.xml` is submitted.

---

## 3. Repository map

```
Two root layouts (route groups; URLs are unaffected by the group folders):
  app/(en)/layout.tsx        English root layout: default metadata + GSC verification → RootShell locale="en".
                             Every English route below lives in app/(en)/.
  app/(ar)/layout.tsx        Arabic root layout (<html lang="ar" dir="rtl">) → RootShell locale="ar".
  app/(ar)/ar/…              Arabic routes: thin files rendering the same components with locale="ar"
  app/global-not-found.tsx   bilingual 404 for unmatched URLs (experimental.globalNotFound in next.config.ts)
components/root-shell.tsx    the shared <html>: fonts per language, ProfessionalService + WebSite JSON-LD,
                             Nav, Analytics, WhatsAppTracker, RouteLoader, ConsultPopup, Footer
components/pages/*.tsx       the bespoke pages (home, services, about, contact, products, work, blog,
                             ecommerce, gamification): one layout, English and Arabic copy side by side in COPY
app/
  globals.css                the whole design system (tokens + every component style; Arabic block at the end)
  page.tsx (in (en))         homepage: hero → carousel → web design & development feature (offers,
                             starting prices, real case-study stats) → services → Design/Engineering/
                             Growth photo band → compact product tiles → testimonial → CTA
  icon.png                   favicon (Odysense ring icon)
  sitemap.ts / robots.ts     generated from the lib/ data files; robots names the search, answer and
                             training bots (all allowed) and keeps /api/ out
  llms.txt/route.ts          /llms.txt for AI assistants, generated from lib/ at build time
  api/contact/route.ts       lead endpoint: Resend email + optional Postgres storage
  services/page.tsx          services hub
  ecommerce-development-company-qatar/page.tsx   flagship e-commerce page (bespoke)
  gamification-brand-activation-qatar/page.tsx   gamification & brand activations page (bespoke,
                                                 Service + FAQPage schema, playable demo arcade)
  website-design-company-in-qatar/               ┐
  website-development-company-qatar/             │
  software-development-company-qatar/            │ thin route files that render
  mobile-app-development-company-qatar/          │ ServicePageView with data from
  digital-marketing-agency-qatar/                │ lib/service-pages.ts
  digital-marketing-agency-qatar/seo-services-qatar/
  whatsapp-business-api-qatar/                   │
  branding-agency-qatar/                         ┘
  ecommerce/ + 8 GCC routes                      thin route files rendering GuidePageView with data
                                                 from lib/gcc-pages.ts (see section 5, GCC pages)
  products/page.tsx + products/[slug]/page.tsx   product hub + template
  work/page.tsx + work/[slug]/page.tsx           case-study hub + template
  blog/page.tsx + blog/[slug]/page.tsx           blog hub + article template (Article/Breadcrumb schema)
  about/  contact/
  tools/review-request/page.tsx                  internal Google-review message generator (noindex)
  tools/leads/page.tsx                           private leads inbox (noindex, unlinked): status, notes, sources, CSV
  api/leads/route.ts                             leads API for that page; password checked against LEADS_PASSWORD
  events/moph-medical-waste-challenge/page.tsx   client event kiosk (noindex, not in sitemap): see section 5
    live/ join/ screen/                          live multiplayer: host console, phone player (?room=), big screen
  api/mw-live/route.ts                           live rooms API (create/join/score/start/end/next/kick);
                                                 ?stats=1 = participation totals, counts only (Live check prints them)
components/
  ui.tsx            Reveal, Footer (sitewide links + NAP), SectionHead, CtaBox,
                    PageHero (emits BreadcrumbList JSON-LD from its crumbs)
  related-posts.tsx "Related reading" block: newest posts whose relatedService is the page
  post-card.tsx     article card with thumbnail (blog hub + Related reading)
  nav.tsx           pill nav + Services/Products mega menus + mobile burger menu
  carousel.tsx      ServiceCarousel: homepage auto-scroll, draggable, swipeable
  shot-carousel.tsx product screenshot carousel with click-to-open lightbox
  lottie.tsx        lazy-loaded Lottie player (lottie-web light build)
  lead-forms.tsx    ContactForm, ConsultPopup (exit intent), GCC phone codes
  analytics.tsx     GA4 loader, track(), WhatsAppTracker
  loader.tsx        RouteLoader: gradient top progress bar on navigation
  service-page.tsx  ServicePageView template (includes FAQPage schema)
  guide-page.tsx    GuidePageView for the GCC pages: short answer, question H2s, tables, gateway grid,
                    proof, FAQ, sources, CTA; Service + WebPage + FAQPage schema
  review-tool.tsx   review request tool UI
  leads-tool.tsx    leads inbox UI (password kept in memory only; nothing stored in the browser)
  site-chrome.tsx   hides the nav, footer and consultation popup on /events/ (kiosk pages)
  events/medical-waste/  MoPH Medical Waste Segregation Challenge: challenge.tsx (page, stage, leaderboard,
                    admin), bin-rush.tsx, code-breaker.tsx, symbol-match.tsx, data.ts (poster content),
                    store.ts (leaderboard/settings in localStorage, CSV export, hashed admin password),
                    symbols.tsx (SVG hazard symbols + uploaded replacements), sound.ts (Web Audio cues),
                    admin-editor.tsx (settings + content editors), auth.ts (admin password hash),
                    icons.tsx (Bin Rush / Code Breaker logos; item icons are an emoji or a /images/mw-*.webp picture),
                    live/ (host.tsx, player.tsx, screen.tsx, client.ts, qr.tsx)
  arcade/           playable demos for the gamification page (client-only, each lazy-loaded):
    arcade.tsx      tabbed "arcade" panel; keeps opened games mounted for session-only scores
    spin-wheel.tsx  prize wheel with optional name gate · quiz.tsx  live quiz with timer + leaderboard
    memory.tsx      product-icon memory match · tap.tsx  10-second tap challenge
    poll.tsx        live poll with a simulated audience · shared.tsx  reduced-motion hook, Leaderboard
lib/
  i18n.ts           Locale, lp() (localised links), altPath(), fmtDateL(), UI strings (nav, footer, forms, templates)
  content.ts        localised site data (merges lib/ar/site.ts over lib/site.ts); navData() for nav/footer
  localized.ts      localised posts, service pages, GCC pages and case studies (merges lib/ar/* over lib/*);
                    a missing Arabic entry stops the build with a message naming the file and slug
  ar/               Arabic text only: site.ts, service-pages.ts, gcc-pages.ts, case-studies.ts, blog.ts
  site.ts           site info, serviceLinks (nav + footer), services, products, productDetails,
                    productShowcase, carouselTiles, clientLogos
  seo.ts            seoMeta(): title, description, canonical, Open Graph and Twitter for a page
  schema.ts         ORG_ID / WEBSITE_ID, webPageSchema() (dateModified), fmtDate()
  service-pages.ts  the 8 Qatar service pages (copy, long-form `sections`, FAQs, related links, images)
  gcc-pages.ts      the 9 GCC hub pages (Phase 3); gccLinks in site.ts feeds the mega menu, mobile menu, footer
  case-studies.ts   Eleganza, Rafea Line, QSeat, MoPH Medical Waste Challenge
  mw-live.ts        live-room store: Neon Postgres (DATABASE_URL or POSTGRES_URL), in-memory fallback locally
  leads.ts          lead store (add, list, update status/note, delete); used by api/contact and api/leads
  blog.ts           all blog articles (optional per post: metaTitle, updated, image (hero + OG),
                    sources, relatedPosts); postsNewestFirst() for listings
public/
  images/  logos/  brands/  og.png
next.config.ts      trailingSlash + every legacy 301 redirect
scripts/
  search_console.py Search Console API helper for Claude sessions (sites, perf, inspect, sitemaps)
  indexnow.py       IndexNow ping (--all, --changed STATE, or URLs; --dry-run)
.github/workflows/indexnow.yml   on push to main: waits for the Vercel Production deploy, then pings IndexNow with changed pages
.github/workflows/live-check.yml manual (Actions → Live check): reports whether the live-game database answers
                                 (/api/mw-live/?status=1 → dbOk) and the event pages' HTTP status, from GitHub's servers
                                 optional `urls` input: audits any pages with scripts/page_audit.py (product About
                                 pages, client sites with the footer credit)
docs/indexing.md  crawler policy, llms.txt, IndexNow, and the owner's search-engine checklist
docs/offsite/     off-site kit (Phase 7): product-site-prompts.md (an "About / Built by Odysense" page for WASL,
                  QFlow, ProSeek and Rehabitt), client-site-credit.md + odysense-credit.php (footer credit for
                  client sites: HTML, WordPress mu-plugin, Shopify, React)
docs/outreach/sellbird/  research-only Sellbird setup (2026-12-15): sellbird.local.yaml (Odysense offer, Doha ICP,
                  do-not-contact list, email and LinkedIn OFF), email_rules.md (opener rules), README.md (Windows guide)
```

---

## 4. Design system: "Aurora × Editorial" (approved, keep it)

- **Feel:** light, modern-corporate, with luxury editorial accents. References: Vercel, Mollie, Adobe.
- **Colours:** `--bg #FAF9F6` (warm ivory), `--surface #F1EFEA`, `--card #FFF`, `--ink #16151A`,
  `--slate #5C5A63`, `--border #E6E3DB`. Aurora gradient: `--purple #6C4DF6`, `--pink #F55FA0`,
  `--orange #FF7A45`, `--sky #7CCBF6`.
- **Type:** Instrument Sans for UI and body, Instrument Serif *italic* for accent words in headlines
  (`<span className="serif">`), Geist Mono for small labels. **Self-hosted since 2026-12-15:** woff2 files in
  `public/fonts/` (from @fontsource, SIL OFL), `@font-face` rules at the top of `globals.css` (unicode-range subsets,
  `font-display: swap`), the first-screen files preloaded in `root-shell.tsx`, and `/fonts/*` cached for a year
  (`headers()` in `next.config.ts`). Never go back to a Google Fonts `<link>`: it was render-blocking. A changed
  font file needs a new file name.
- **Signatures:**
  - the blurred aurora orb (hero and CTA box)
  - the floating pill nav
  - rounded cards with a gradient border on hover
  - the dark CTA box
  - Roman-numeral markers (i., ii., iii.)
  - scroll reveals (`Reveal` in `components/ui.tsx`: content starts at opacity 0 and appears when any part
    of it scrolls into view. Never switch it back to a ratio threshold: a section taller than the screen,
    like the blog grid, would never appear. Screenshot new pages **without** reduced motion, because the
    reduced-motion style shows everything and hides this kind of bug)
- **New pages reuse existing components and classes.** Never introduce a new visual language, and
  never use `localStorage` for site data.
- **Pictures come from the owner.** Whenever a page or article needs new photos, ask the owner for them
  (with the subject and size you need) before building it; don't generate or source stock images
  yourself (owner request, 2026-10-10). Convert uploads to WebP (max 1200px) in `public/images/`, and use
  a new file name when replacing an image, because the image optimizer caches by URL.
- **Arabic (RTL):** layout mirrors through logical CSS properties (`margin-inline`, `inset-inline`,
  `text-align: start`); never add new `left`/`right`/`margin-left` rules for layout. The Arabic block at the
  end of `globals.css` sets every Arabic page in **Tajawal** (owner choice, 2026-10-30): headlines 700, the
  `.serif` accent words in the same family at weight 300 (upright, never italic), removes letter-spacing (it breaks Arabic joins) and raises line heights. Arrows flip: `→` in
  English is `←` in Arabic. Carousels scroll LTR internally (their loop maths uses scrollLeft) with RTL tiles.
- Every blog post has a hero `image` (also its OG image and card thumbnail). Some posts reuse service or
  product images until the owner supplies dedicated ones.

---

## 5. Content and business rules (owner-confirmed; follow exactly)

### Company facts
- **Company:** Odysense, Innovation Centre, Qatar Science & Technology Park, Doha.
  Never write "Office 317-04" anywhere.
- **Contact:**
  - Email: `contact@odysense.com`
  - Phone/WhatsApp: `+974 3066 6516`
  - WhatsApp link: `https://wa.link/odysense`
- **Never mention CBQ** (Commercial Bank of Qatar) anywhere on the site.
- **Never mention the founding year or years in market** anywhere on the site or in materials (no
  "since 2013", "12+ years" and the like). Use QSTP, "20+ clients every year" or "7 in-house products"
  as proof points instead. The schema has no `foundingDate`.
- **Client logos:** "Ninth" was removed from the client logo list and its file deleted. Logos are in `public/brands/`.
  MoPH (`moph.png`, added 2026-11-13) leads the row; stacked logos set `tall: true` to render 52px high.

### Pricing (published starting figures)

| Service | Starting price |
|---|---|
| Website design | QAR 2,000–10,000 |
| Custom software MVP | from QAR 10,000 |
| Mobile apps | QAR 15,000–20,000 |
| Branding | QAR 5,000–10,000 |
| E-commerce | QAR 8,000–10,000, including 1 year of domain and 1 year of hosting; advanced stores cost more |

- **Never publish SEO pricing.** It depends on the project, so always point to requesting a callback.
- **Never publish ad-spend figures; route budget questions to a callback.**

### E-commerce capabilities (owner-confirmed 2026-10-10)
- **Payment gateways** integrated on live stores, by country, are in `lib/site.ts` → `paymentGateways`
  (use `gatewayList(country)` in copy). Never name a gateway that isn't there; we can integrate others
  on request, so say that instead. QPay and PayPal are **not** on the confirmed list.
  - Qatar: MyFatoorah, Tap Payments, PayTabs, Amazon Payment Services, SADAD, QNB
  - Saudi Arabia: HyperPay, Moyasar, Tap Payments, PayTabs, Amazon Payment Services, Geidea
  - UAE: Stripe, Checkout.com, Network International, Telr, Amazon Payment Services, PayTabs, Tap Payments
  - Kuwait: MyFatoorah, Tap, PayTabs, Amazon Payment Services, UPayments
  - Bahrain: MyFatoorah, Tap, PayTabs, Amazon Payment Services, EazyPay
  - Oman: MyFatoorah, Tap, PayTabs, Amazon Payment Services, Thawani
- **Shipping:** we integrate any courier that offers an API (don't list couriers as past integrations),
  and we set up cash on delivery.
- **Platforms:** WooCommerce, Shopify and custom builds. We build on Shopify but are **not** a Shopify
  Partner. We migrate stores from any platform to any platform, by scraping the storefront or with our
  own backend migration scripts.
- **Presence:** no offices outside Qatar. We serve KSA, the UAE and the rest of the GCC remotely from
  Doha, with many satisfied clients there. Never invent client counts or locations.
- **People:** don't name or describe the founder anywhere. Bylines and schema use the Odysense
  organisation.
- **Benchmark report:** the owner declined publishing aggregated client-store data (Phase 4 skipped).

### GCC pages (Phase 3, 2026-10-10)
- `/ecommerce/` (hub), `/ecommerce-development-saudi-arabia/`, `/ecommerce-development-uae/`,
  `/ecommerce-development-kuwait-bahrain-oman/`, `/woocommerce-development-gcc/`, `/shopify-development-gcc/`,
  `/ecommerce-platform-comparison-gcc/`, `/ecommerce-website-cost-gcc/`, `/web-design-company-saudi-arabia/`.
  The Qatar flagship stays at `/ecommerce-development-company-qatar/`.
- Answer first: each page opens with "The short answer"; H2s are buyer questions; every page links to
  Eleganza, Rafea Line, Store Portal and WASL, ends with a free-consultation CTA, and lists its sources.
- Prices are quoted in QAR; SAR/AED/USD figures are approximate conversions at the USD pegs, labelled as such.
- Laws and tax (ZATCA e-invoicing, Saudi E-Commerce Law and Business-platform registration, PDPL, UAE
  Decree-Law 14/2023, GCC VAT rates) are hedged and sourced; the pages say we build the store and aren't
  a law firm or tax adviser. Re-check these facts when updating the pages.
- No photos yet: ask the owner for pictures before adding any.
- Next candidates: website development and mobile apps for Saudi Arabia, web design UAE. Avoid
  name-swapped duplicates; each page needs genuinely market-specific content.

### Client event kiosks (`/events/`)
- `/events/moph-medical-waste-challenge/` (added 2026-10-28): three games (Bin Rush, Code Breaker, Symbol
  Match), leaderboard, full-screen leaderboard, quick-reference guide and an admin panel, for the Ministry
  of Public Health's medical waste management conference in Qatar on 12 November 2026.
- **Content comes only from the two MoPH posters** the owner supplied (colour coding/labeling/signing, and
  segregation/collection), recorded in `components/events/medical-waste/data.ts`. Don't add categories,
  colours, labels or rules that aren't on them.
- Event pages are `noindex`, not in the sitemap and not linked from the site; `SiteChrome` hides the
  Odysense nav, footer and popup. The footer credits "Interactive experience by Odysense".
- **Leaderboard storage exception:** scores and settings live in the kiosk device's `localStorage`
  (no database yet); the admin exports CSV. Scores don't sync between devices.
- Admin password is the owner-chosen one; only its SHA-256 hash is in the code (`auth.ts`). It's a light
  gate for a staffed booth, not real security. The live API checks it server-side for host actions.
- **Admin panel** (2026-10-28): Scores (export/reset/delete), Game settings (Bin Rush time, lives, item
  speed; quiz length, timer and question types; Symbol Match pairs and time limit; sound), and Content &
  symbols (edit Bin Rush items, true/false questions, categories/labels/colours/symbols, match pairs; upload
  replacement symbol images; export/import/reset content). Edits are saved on the device; the defaults stay
  the poster content in `data.ts`.
- **Owner updates (2026-11-10):** "Spilt" reads "Spilled"; the spilled syrup, tissue sample, lancet and scalpel
  items use owner-supplied pictures (`public/images/mw-*.webp`). `normalizeContent` upgrades content saved on a
  device before then. Symbol Match copy (MoPH wording, revised the same day): "Pair every hazard symbol and
  characteristic with its waste category" / "Match each clue (a hazard symbol or its characteristics) with its
  waste category card."
- **MoPH logo** (supplied by MoPH, 2026-11-10): `public/images/moph-logo.webp` via `MophLogo` in `icons.tsx`, on the
  kiosk hero and footer, the full-screen leaderboard, the big screen, every phone card and the host login/setup.
  Keep it off the game screens themselves.
- **Live multiplayer** (2026-10-28): `/events/moph-medical-waste-challenge/live/` (host, password) creates a
  room (game, number of attendees, settings, plus the host device's content) and shows a QR code to
  `/join/?room=1234`; phones play the same seeded round; `/screen/?room=1234` is the big-screen leaderboard.
  Phones and screens poll the API every ~2 s. Rounds end when everyone finishes, the host ends them, or the
  time is well past. **Needs a database**: connect Neon in Vercel (Storage → Neon → Production, then
  redeploy). Without one, the API refuses to create rooms in production. Rooms are kept 90 days (was 2) so the
  event report can be pulled afterwards with Actions → Live check (`?stats=1`, counts only, no names).

### Arabic site (Phase 6, live since 2026-10-29)
- Every public page exists in Arabic at `/ar/` + the same path (72 pages: core pages, 8 services, 9 GCC
  pages, 7 products, 3 case studies, 36 articles). Event kiosks and `/tools/` are English-only
  (`alternate: false` in `seoMeta`).
- `seoMeta()` emits canonical + hreflang en/ar/x-default from the path; the sitemap lists both languages with
  alternates; the nav "العربية / English" switch reads the page's own hreflang link.
- **Facts are single-sourced:** prices, gateways, dates, images and links come from the English `lib/` files;
  `lib/ar/*` holds words only. When English copy changes, update the Arabic text in the same PR.
- Brand and platform names stay in Latin script (Odysense, WASL, QFlow, Store Portal, WooCommerce…). Prices
  read "2,000 ريال قطري" with Western digits. Same rules as English: no founder, no invented claims, hedged law.
- The Arabic copy was written by Claude and **needs review by a native Arabic speaker** before or soon after
  launch; record reviewed pages here.
- Leads from Arabic pages arrive with "[Arabic site]" in the email subject (`lang: "ar"` on the form).

### Store Portal
- Free for the first year with every Odysense e-commerce build, then QAR 170/month, or QAR 150/month billed yearly.
- Add-ons (QAR per month, billed annually):

| Add-on | Price |
|---|---|
| WASL WhatsApp | 125 |
| SMS notifications | 170 |
| Live storefront POS | 150 |
| Automated backups | 80 |
| Order & website management | 1,000 |
| SEO & performance | 800 |
| Email marketing automation | 700 |
| Advanced analytics | 120 |
| Social media integration | 180 |
| Social media management | 2,500 |
| AI Virtual Try-On | 1,000 |

### Case-study figures (real)
- **Eleganza** (`https://officialeleganza.com`):
  - +60% conversion rate after launch, 2.1s mobile load time, 100% of orders completed on mobile
  - Quote attributed to "Fatima, E-commerce Business Owner"
- **Rafea Line** (`https://rafealine.com`): +70% checkout completion, 10 days kickoff to launch,
  4.9★ customer rating.
- Earlier builds used the wrong domains (`official-eleganza.com`, `refealine.com`); fixed in
  `lib/case-studies.ts` on 2026-10-06.
- **QSeat** is a client app, live on the App Store:
  `https://apps.apple.com/qa/app/qseat-restaurant-booking/id6804232100`. Case study at `/work/qseat/`
  (added 2026-10-09). It has no published metrics or quote yet: add them only when the owner supplies
  real figures. The launch year (2026) is unconfirmed.
- The e-commerce page lists only case studies whose `services` include "E-commerce".
- **MoPH Medical Waste Challenge** (`/work/moph-medical-waste-challenge/`, added 2026-11-13; also a "Case study"
  section on the gamification page, fed by the same record). Figures come from the live-game database
  (`/api/mw-live/?stats=1`, conference day 12 Nov 2026): 35 phone joins to live rooms, 10 live rooms. Kiosk scores
  live on the booth device and aren't included. Never link the case study to the event pages (they're unlinked, noindex).

### Gamification & Brand Activations (service, added 2026-10-06)
- URL: `/gamification-brand-activation-qatar/` (bespoke page; in the Services mega menu, mobile menu,
  services hub, sitemap, homepage carousel, and linked from the WASL and digital-marketing pages).
- Positioning: we design, build and run interactive games and digital activations for events,
  exhibitions, product launches, malls and corporate gatherings across Qatar and the GCC, plus live
  audience engagement (quizzes, polls, surveys, live forms, Q&A, interactive presentations). Every
  activation collects consented leads, follows up on WhatsApp through WASL, and ends with an engagement
  report.
- Rules:
  - Never publish prices. Cost depends on scope, and we give a fixed quote after a free consultation.
  - Timelines only in hedged wording: "depends on scope; we confirm the timeline in your proposal".
  - Capability claims stay within what we build on the web and mobile. No AR, VR or hardware claims.
  - No invented past events, client names, statistics or results. The one real activation is the MoPH case study
    (section 5, case studies); add others only with real, owner-supplied facts.
- The demos are simulated: no backend, no storage, no data collected, and they are labelled "Demo".
- The homepage carousel tile is `public/images/card-gamification-team.webp` (owner photo, 2026-10-10).

### Products (all in `lib/site.ts`)

| Product | URL | One-liner |
|---|---|---|
| WASL | wasl.odysense.com | Official WhatsApp Business (Cloud API) platform: AI inbox, templates, bots, broadcasts |
| QFlow | qflow.odysense.com | Restaurant OS: QR ordering, bill split, POS, kitchen display, Talabat/Snoonu/Rafeeq/Keeta |
| Store Portal | /products/store-portal | WooCommerce operations portal with AI Virtual Try-On |
| Odysense AI | ai.odysense.com | AI content platform: text, image, code, chatbots |
| ProSeek | pro-seek.com | AI matching of professionals to clients; free profile, no commission |
| Social Bakery | social-bakery.com | Content-as-a-subscription |
| Rehabitt | rehabitt.com | Gamified paediatric physiotherapy (on-device pose tracking) |

- **Product About pages** (Phase 7, linked from each product page via `aboutUrl`/`aboutUrlAr` in `products`):
  wasl.odysense.com/about (+ /ar/about), qflow.odysense.com/about (+ /ar/about), pro-seek.com/about,
  rehabitt.com/about (+ /ar/about). Audit them with Actions → Live check → `urls` (`scripts/page_audit.py`).
  Re-audit 2026-10-29: all four are server-rendered with their own title, canonical, Odysense JSON-LD and
  links to odysense.com. Open item: QFlow's About page also prints the homepage's hreflang set (remove it).
- WASL and QFlow are the two most important products. Prioritise content about them.
- **WASL screenshot mapping** (the uploads were mislabelled originally):
  - `Whatsapp-Cloud-API.png` = chat preview
  - `wasl1` = console
  - `wasl2` = bot rules
  - `wasl4` = template builder
- Verify that `public/images/shot-wasl-*.webp` show the right images under the right captions.
- The WASL and QFlow pages use Lottie animations for their three step cards:
  - QFlow:
    - `lottie.host/ff0686b3-…/SbGo29JWyT.json`
    - `…/6de32d1c-…/oFNFQpmSDL.json`
    - `…/1e484114-…/JCplekjHdD.json`
  - WASL:
    - `…/37c6f68e-…/7RXcvCSDXi.json`
    - `…/cb53fc78-…/llLyJc2tvd.json`
    - `…/21793b85-…/dQKEpvbvgx.json`
  - The full URLs are in `lib/site.ts` → `productShowcase`.

### Writing voice
- **Answer first** (Phase 5, 2026-10-18): the first sentence of every page hero and article answers the
  question the page targets, using facts already on the page (price, what's included, the steps); the
  context and story come second. Product pages set `intro` in `productDetails` for this.
- Confident, specific and honest. No unverifiable claims; the old site's "8k users / 4.9★ 2k reviews"
  type claims were deliberately removed.
- Every article ends by tying back to an Odysense service or product, with a CTA. Where useful, it
  offers a free technical consultation.
- Legal and regulatory articles must say Odysense builds the store, not the licence, and that it is
  not a law firm.

---

## 6. Lead generation

- **Contact form** (`/contact`): name, email, GCC phone selector (🇶🇦 default; also 🇸🇦 🇦🇪 🇰🇼 🇧🇭 🇴🇲 and
  Other), company, service, message, plus a honeypot field.
- **Exit-intent popup** (site-wide): offers a free technical consultation and asks for name and GCC
  mobile for a callback. It arms after 6 seconds and shows once per session.
- **Lead delivery:** both forms POST to `/api/contact`, which emails the lead through Resend and
  stores it in Neon (`DATABASE_URL` or `POSTGRES_URL`; the `leads` table auto-creates), even if the email fails.
  `GET /api/contact/?status=1` (printed by Live check) reports emailKey, testSender, toDomain and storage: booleans only.
- **Leads inbox** (`/tools/leads/`, 2026-12-15): every stored lead with status (new, contacted, won, closed), a note,
  the page it came from and CSV export. Password = `LEADS_PASSWORD` in Vercel, checked server-side on every request.
  The consultation popup and WhatsApp click tracking are off on `/tools/` so working leads doesn't create fake ones.
- **CTAs:** CTA boxes link to `/contact`. Every page should end with a form or WhatsApp route.
- **GA4** (`G-XXE190R73Z`) events:
  - `generate_lead` (contact form)
  - `callback_request` (popup)
  - `whatsapp_click` (any `wa.link`, `wa.me` or `api.whatsapp.com` link)
  - These should be marked as key events in GA4.

---

## 7. SEO: rules that protect rankings

1. **Never change an existing URL** without adding a 301 in `next.config.ts`.
2. Legacy WordPress URLs are preserved or redirected. The redirects currently cover:
   - `/about-us/` → `/about/`
   - `/portfolio/` → `/work/`
   - `/blogs/` → `/blog/`
   - `/branding-company-qatar/` → `/branding-agency-qatar/`
   - `/services/ecommerce-services-qatar/` → `/ecommerce-development-company-qatar/`
   - `/services/whatsapp-business-api-integration-qatar/` → `/whatsapp-business-api-qatar/`
   - `/products/qflow-restaurant-management-system/` → `/products/qflow/`
   - `/products/wasl-whatsapp-cloud-messaging-api/` → `/products/wasl/`
   - the Android and iOS child pages → `/mobile-app-development-company-qatar/`
   - 26 generic legacy blog slugs → their most relevant live page
3. **Seven legacy blog slugs are live articles** (do not redirect them):
   - `whatsapp-automation-for-website`
   - `whatsapp-new-features`
   - `how-software-streamlines-business-operations`
   - `exploring-the-evolution-of-design-trends`
   - `showcasing-beautiful-and-functional-designs`
   - `qatar-performance-marketing-strategies`
   - `unlocking-brand-potential-the-power-of-neuro-marketing-in-qatars-digital-landscape`
4. **Keep the Qatar keyword URL pattern** (`/website-design-company-in-qatar/` and similar).
5. **Every new page needs:**
   - `metadata` built with `seoMeta()` from `lib/seo.ts` (title, description, path). Never set
     `alternates.canonical` or `openGraph` in `app/layout.tsx`: Next.js inherits them into every page
     that doesn't override them, which previously gave 26 pages the homepage's og:title and og:url
   - an entry in the sitemap; data-driven pages are added automatically
   - JSON-LD where relevant: FAQPage on service pages, Article and Breadcrumb on posts,
     SoftwareApplication on products
   - a real "Last updated" date: `updated` on a ServiceDef, `updated` on a post, or `pageUpdated` in
     `lib/site.ts` for bespoke pages. It drives the visible byline ("By the Odysense team · Last
     updated …"), `dateModified` and the sitemap `lastmod`. Bump it only when the content materially
     changes; never use the build date
6. **Sitewide schema:** `ProfessionalService` (`@id` `https://odysense.com/#organization`) with Doha geo
   coordinates, the ten services (including Gamification & Brand Activations), the six GCC countries as
   `areaServed`, `knowsAbout` (incl. WooCommerce, Shopify, headless commerce, payment gateway
   integration, Arabic RTL e-commerce), a sales `contactPoint` and `sameAs`, plus a `WebSite` node.
   Articles and WebPage nodes point to the organisation by `@id` (no person/founder entities).
   `sameAs` (found by web search 2026-10-10): Facebook and Instagram `odysense.qa`, QSTP directory,
   Clutch, DesignRush, Crunchbase. Add LinkedIn and the Google Business Profile once the owner confirms
   the URLs. Google Search Console is verified through the `verification.google`
   meta tag in `layout.tsx`.
7. **Blog:** the article count was 48 on 2026-12-15 (42 on 2026-11-13); verify against `lib/blog.ts`. The target cadence
   is two new articles a month, each targeting a real Qatar/GCC query and linking to its service page.
   Current topic clusters:
   - website and e-commerce cost
   - payment gateways
   - WhatsApp and WASL
   - QR ordering and QFlow
   - delivery aggregators
   - SEO in Qatar
   - QSTP and startups
   - Qatar's 2026 e-commerce licence (MoCI Decision No. 25): five articles. Facts as announced in
     Sept 2026: QAR 500 issuance fee, 194 approved activities, applications via the Single Window,
     `.qa`/`.com.qa` domain through one of eight CRA-approved providers, one licence per platform.
     Keep every licence article hedged, sourced, and clear that Odysense builds the store, not the licence.
   - Store Portal
   - event gamification and live audience engagement
   - cost guides (website, e-commerce, mobile app, custom software, branding) and agency selection
   - local SEO (Google Business Profile) and bilingual Arabic/English websites
   - website maintenance, site speed, app vs web app, cash on delivery (2026-11-13)
   - .qa domain rules from 22 Oct 2026 (hedged, registrar-sourced; the registry's full guidelines were not yet
     published, so re-check against domains.qa when updating) and the MoPH booth article
   - buying-intent articles (2026-12-15), each aimed at a query already showing impressions at positions 9–30:
     restaurant websites, Arabic SEO, choosing a software company, iOS apps, payment gateway approval, Magento migration
8. **AI search and indexing** (`docs/indexing.md`): all search, answer and training crawlers are allowed;
   `/llms.txt` is generated from `lib/`; IndexNow runs after every production deploy. Never delete
   `public/fef5c264e59917ec1437b4d43bce08f0.txt` (the IndexNow key file).
9. **Titles:** keep the full `<title>` (with " | Odysense") at 60 characters or less. Blog posts with
   long headlines set a shorter `metaTitle`; the H1 keeps the full headline.
10. **Service pages** carry 250–350 words of long-form `sections` (who it's for, how it runs, pricing)
   plus FAQs and a "Related reading" block fed by posts whose `relatedService` points at the page. The
   mobile app page carries more (~550 words, 2026-10-29) to compete for "mobile app development company qatar".
11. **Search Console snapshot (2026-12-13, 90 days):** ~40k impressions, ~380 clicks; every key page and article indexed.
   ~85% of clicks come from `whatsapp-new-features` (global, informational, few leads). Buying queries are ~3k impressions
   and mostly rank 20–30: mobile app company (22–26), custom software company (23), web design qatar (24), payment
   gateway qatar (26), restaurant website design doha (29). Closest to page 1: ecommerce development company qatar (12),
   ios app development company qatar (8.8), shopify development company in qatar (8.8, on the homepage).
   Earlier snapshot (2026-10-29, 90 days): ~8k impressions, ~60 clicks; every key page indexed.
   The WhatsApp new-features article drives most impressions ("whatsapp new features 2026", "latest update
   <month> 2026"): refresh `whatsapp-new-features` in `lib/blog.ts` monthly with Meta-sourced updates and bump
   `updated`. Mobile app (pos ~26–45) and software (pos ~26) pages are the main ranking gaps; Arabic queries
   (e.g. "تكلفة إنشاء تطبيق", "مطور ووردبريس في قطر") already appear.

---

## 8. Backlog and open items (as of last handoff)

**Verify first:** these were sent as patches and may not have been applied yet.
- [x] Update 15: the corrected WASL screenshots in `public/images/shot-wasl-*.webp`. Verified on
      2026-10-06; the declared sizes in `productShowcase.wasl.gallery` and `nav.tsx` now match the files.
- [x] The case-study domains in `lib/case-studies.ts` (see section 5). Fixed on 2026-10-06.
- [x] `www.odysense.com` redirects to `odysense.com`. Until 2026-10-09 Vercel redirected the apex to `www`,
      the opposite of every canonical tag. Now the apex serves Production and `www` returns 308 → apex.
      Never add a host redirect in `next.config.ts`; Vercel handles it.

**Infrastructure**
- [ ] Verify `odysense.com` in Resend. The DNS records go in cPanel Zone Editor and are additive only.
      Then set `CONTACT_FROM`.
- [x] Neon connected: MoPH live rooms (2026-11) and lead storage (2026-12-15), viewed at `/tools/leads/`.
- [x] Self-host fonts (done 2026-12-15 with `@font-face` + preload; FCP 2.5–2.9 s → 1.5–1.8 s in lab tests).
- [ ] Rotate the Resend API key.

**Content and SEO**
- [x] Add a QSeat case study to `lib/case-studies.ts`. Done on 2026-10-09; it still needs real
      screenshots, metrics and a client quote when available.
- [x] Remove "since 2013" / "12+ years" from the website to match the company profile. Done on
      2026-10-06, including `og.png` and the schema `foundingDate`.
- [x] Publish Store Portal pricing and add-ons on `/products/store-portal/`. Done on 2026-10-06.
- [ ] Weekly: check the Search Console Pages report for 404s and extend the redirects.
- [x] First KSA pages: `/web-design-company-saudi-arabia/` and `/ecommerce-development-saudi-arabia/` (Phase 3).
- [x] Arabic version: `/ar/`, RTL with logical CSS properties, hreflang (built 2026-10-29 without next-intl; see section 5).
- [ ] Optional: host the company profile PDF at `/company-profile.pdf` as a lead magnet. The owner
      hasn't decided.

**Product decisions**
- [x] Leads admin UI: `/tools/leads/` (2026-12-15). A headless CMS for content is still not built.
- [ ] Check that each Lottie animation sits beside the right step on the WASL and QFlow pages.
- [ ] Confirm whether "Live POS for Storefront" is an add-on or a core Store Portal feature. The
      materials list it as both.

**SEO plan (from the 2026-10-09 audit; technical fixes shipped in PRs #8 and #9)**
- [x] Owner: fix `www` → apex in Vercel → Domains. Done on 2026-10-09 (308).
- [x] `odysense.vercel.app` redirects (308) to the same path on `odysense.com` (verified 2026-12-15).
- Search Console HTML verification file: `public/googled6e8611648213367.html` (added 2026-10-09).
  **Never delete or edit it**; removing it un-verifies the property. The `verification.google` meta tag
  in `layout.tsx` stays too.
- [ ] Owner: in Search Console, resubmit the sitemap, request indexing for the service pages and new
      articles, and review Pages → "Discovered/Crawled – currently not indexed".
- [ ] Owner: Google Business Profile: primary category, services, photos, weekly posts, and a steady
      flow of reviews via `/tools/review-request`. Add the profile URL to `sameAs` in `layout.tsx`.
- [ ] Owner: add LinkedIn/Instagram profile URLs so they can go in `sameAs`.
- [ ] Backlinks: QSTP directory, client footer credits, Clutch/GoodFirms/DesignRush, local press
      for the e-commerce licence and gamification content.
- [ ] Expand thin product pages (Social Bakery, Rehabitt, ProSeek, Odysense AI: about 150–180 words).
- [ ] Next articles: Shopify in Qatar, WooCommerce payment gateways in Qatar, KSA market entry for Qatari
      stores (hedged, sourced). Maintenance cost and app vs web app shipped 2026-11-13.
- [ ] Owner: dedicated photos for the 2026-11-13 articles (they reuse existing images) and MoPH event photos.
- [x] Arabic `/ar/` versions of every page (2026-10-29).

**SEO + AI-search initiative (started 2026-10-10; one approval-gated PR per phase)**
- [x] Phase 1: AI-crawler and index readiness (robots, llms.txt, IndexNow, SSR audit, mega menus in
      server HTML, confirmed gateways on the e-commerce page). Owner checklist in `docs/indexing.md`.
- [x] Phase 2: entity signals (Organization `sameAs`, `knowsAbout`, WebSite node, organisation bylines,
      visible "Last updated" + `dateModified` + sitemap lastmod on service, bespoke and blog pages). No
      founder page: the owner doesn't want the founder named. Shipped with the homepage refresh and
      blog images.
- [ ] Owner: Clutch and DesignRush still show "founded 2014" / "12+ years" and an Al Markhiya Street
      address. Update them to match the site (Innovation Centre, QSTP; no founding year).
- [ ] Owner: send the LinkedIn company page URL and the Google Business Profile link for `sameAs`.
- [x] Phase 3: GCC e-commerce hub, 9 pages (see section 5 "GCC pages"), in the Services mega menu
      ("E-commerce across the GCC" row), mobile menu, footer ("GCC e-commerce" column), services hub,
      sitemap and llms.txt. Owner to supply photos for these pages.
- [-] Phase 4: benchmark report. Skipped (owner declined publishing client data).
- [x] Phase 5: answer-first intros on the e-commerce, WhatsApp API, WASL and Store Portal pages and
      10 posts (before/after table in the PR). GCC pages were already answer-first.
- [x] Phase 6: full Arabic site under `/ar/`, live 2026-10-29 (PR #22; every public page and article; sitemap
      resubmitted, all 144 URLs sent to IndexNow). Native-speaker review of the Arabic copy still pending.
- [~] Phase 7: off-site kit in `docs/offsite/` (2026-10-30): product-site prompts and the client footer credit.
      Owner to run the prompts on each product site and add the credit to client sites (with their consent).
      Credit rules: only "Odysense" is linked, one visible footer link, matching service page, no UTM.
- [ ] Phase 8: measurement (`docs/ai-visibility.md`, GA4 "AI Search" channel group).

**Outbound prospecting** (2026-12-15)
- Sellbird (open source, AGPL) runs on the owner's PC in research-only mode: it finds Doha businesses with buying
  signals and drafts openers; it never sends. Qatar's PDPPL (Law 13/2016, Art. 22) requires prior consent for electronic
  direct marketing to individuals, so contact is by phone, visit, introduction or events. Never send cold email from
  odysense.com, and never copy Sellbird's AGPL code into this repo. Setup and routine in `docs/outreach/sellbird/`.

**Off-site** (owner tasks; Claude can help draft)
- [ ] Complete the Google Business Profile and ask for reviews with `/tools/review-request`.
- [ ] Get directory listings: Clutch, GoodFirms, DesignRush, G2 and Capterra (for WASL and QFlow).
- [ ] On e-commerce client sites, add the footer credit "E-commerce development by Odysense" (only "Odysense"
      linked) to `/ecommerce-development-company-qatar/`; snippets in `docs/offsite/client-site-credit.md`.

---

## 9. How to work in this repo

1. Read the relevant `lib/` data file before touching any page. Most content changes are data edits, not code.
   Every content change has an Arabic twin in `lib/ar/` or the page's `COPY.ar`: update both.
2. Reuse the existing components and CSS classes.
3. When giving the owner terminal commands, write them for PowerShell 5.1, one per line.

### Standing release workflow (owner-approved 2026-10-06)
Never commit directly to `main`. Every change goes through a branch and a pull request.

**Routine changes** (content, blog posts, bug fixes, design tweaks, new pages built from existing components):
1. Work on a branch and run `npm run build`. It must pass.
2. Open a PR into `main` and wait for the Vercel preview to build successfully.
3. Merge into `main` yourself, then wait for the Vercel production deployment to succeed.
4. Verify the affected production pages afterwards.

**Approval-gated changes:** pricing, published claims or figures, client names, legal or regulatory
statements, URLs or redirects, and DNS or environment settings.
1. Open the PR and stop.
2. Show the owner the Vercel preview URL and wait for explicit approval before merging.

**Failed production deploy:** if the production deploy fails after a merge, revert the merge commit on
`main` immediately and tell the owner.

**Claude Code cloud sandbox** (network updated 2026-12-15):
- The owner's cloud environment ("Odyssey") has **unrestricted** network access since 2026-12-15 (owner's
  choice, kept open after the Sellbird test), so production pages can be fetched directly: after a deploy,
  `curl` the affected `https://odysense.com/...` pages as well as checking the Vercel commit status on `main`.
  Outbound requests still go through the sandbox's HTTPS proxy, so tools that ignore proxy settings (such
  as Sellbird's website reader) can't reach the internet from here.
- The git proxy refuses branch deletion (HTTP 403), so the owner deletes merged branches on GitHub.
