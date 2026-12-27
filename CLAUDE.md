# CLAUDE.md — StayPookie Landing Site

Persistent guidance for Claude Code and contributors. Keep this file short; details live in `specs/`. Last updated 2026-12-27.

## Project identity

- **Name:** StayPookie (final; renamed from the working name "Meraki" before this site's current build). Brand identity stays configurable from one place (`src/config/brand.ts`).
- **Purpose:** the public marketing website for StayPookie, hostel & PG management SaaS for owners and operators in India.
- **Problem it sells against:** operators track occupancy, tenants, rent and operations across notebooks, spreadsheets, chat messages and memory — scattered records, manual rent tracking, unclear occupancy, repeated follow-ups.
- **Stage:** the real product is live. StayPookie's actual application (owner/manager/student dashboards, database, API, auth, billing) is a separate, fully-built codebase — not this repo. **This repo is the marketing site only**: it describes the real product and lets a visitor request setup by email. No payment is taken here. It has no dashboard and no product data of its own.
- **Positioning:** "Run your hostel. Not your paperwork."
- **Legal entity: there is no registered private limited company.** StayPookie is not incorporated and has no GST registration. Never write or imply otherwise anywhere on the site (footer, legal pages, copyright line, checkout, an "Entity" field, etc.) — no "Pvt. Ltd." / "Private Limited" suffix on the name, no GST charge or GST tax invoice promise. `brand.ts` has no `companyName` field for this reason; use `brand.name` ("StayPookie") everywhere a legal name might otherwise go. If this status changes, update it here and search the repo for "Pvt. Ltd." and "GST" before re-adding either.

## Product boundaries

- StayPookie is real operator software — not a marketplace or listing site, not for accommodation seekers, no tenant-facing app from this site. (The real product does have a student-facing portal, but that's part of the actual application, not this marketing site.)
- **This site has no signup, login form or checkout.** A visitor emails a setup request, the team confirms the price, takes payment off this site, sets up the account and emails the login. The header and footer carry a plain "Log in" **link** to https://app.staypookie.com for existing customers. Never add a login or signup form here.
- Copy is confident and present-tense — StayPookie is a live, working product, not something "being built" or "designed to." Never hedge a real capability.
- The real, currently-live feature set (confirm against the real backend before adding anything not on this list, and update this list the day a new feature ships): rooms, beds and occupancy across single/double/triple/quad rooms; tenant admission, profiles and move-out; automatic monthly rent generation with pro-rating, configurable due dates and optional late fees; **online rent payment is not live** — say only "Online rent payment is coming soon. Today, managers record payments and residents get PDF receipts." and never mention payment links; manual payment recording, PDF receipts, deposits and refunds; complaints, leave requests and visitor management with status history; maintenance tickets and inventory tracking; staff management across roles; notices targeted by floor or room; hostel events; resident feedback with 1–5 star ratings, named or anonymous; student documents that staff verify or reject; automatic in-app rent reminders 2 days before the due date and 3 and 10 days after; resident SOS alerts to managers and the owner, acknowledged and resolved by staff (no broadcasts or audible alarms); owner analytics across a whole portfolio; **multi-property management under one organization is live today**, not "unknown" or "planned."
- Never invent customer counts, testimonials, stats, logos, or claims not on the list above. Never claim a free trial, discount code, or annual-billing option unless one actually exists.

## Pricing & setup requests

- **One plan, every feature included, "Contact us for pricing".** There are no tiers, limits or ₹ amounts on this site. The new price must not be published until the owner says so. `/pricing` builds its feature list from the homepage feature cards, so update those.
- **`/request-setup` replaced checkout.** It opens the visitor's email app with the details to fill in, addressed to hello@staypookie.com. Old `/checkout` links redirect there (`next.config.ts`, 307).
- **Two promises, worded the same everywhere:** we reply within 24 hours, and setup and login are emailed within 24 hours of payment.
- The contact form stays off until there is a delivery address **and** the privacy policy is reviewed.
- No GST is charged or claimed (see "Project identity").

**Do not advertise yet:** Android or iOS apps, WhatsApp reminders, parent approval, Excel import, "export everything", or rent paid straight to the owner's bank.

## Current state (2026-12-27)

- Copy-accuracy pass (2026-12-27): homepage, FAQ, pricing, checkout and about copy checked line by line against the real product; claims it does not support removed (listed in `specs/06` §3.3 and blocked by `content-guards.test.ts`). Setup time is 24 hours everywhere.
- Go-live work (2026-12-27): online rent reworded to "coming soon"; phone, WhatsApp and 24/7 support promises removed; legal pages updated but still marked as needing review; three tiers and checkout replaced by one plan and `/request-setup`; "Log in" link added; missing real features added; hero shows real app screens with resident names masked (`appScreens` in `images.ts`); Next.js upgraded to 16.5.3.

- Launch-hygiene pass (2026-11-11): per-page title/description/canonical/OG/Twitter via `src/lib/metadata.ts` (`pageMetadata()`); `metadataBase` always set (falls back to `https://staypookie.com`); sitemap + robots always emitted; full favicon set (`favicon.ico`, `icon.png`, `apple-icon.png`, `manifest.ts`); `/thank-you` (noindex, contact-form only — never claims payment); `loading.tsx` / `error.tsx`; mobile-only sticky CTA (`StickyMobileCta`, home + about); consent-gated GA4 + cookie banner (`ConsentManager`; renders nothing unless `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set); `/refund` now 308-redirects to `/refund-policy`; source images compressed.
- Phases shipped (see git log): design system/brand setup → homepage rebuild (hero, problem, features, roles, how-it-works) → `/pricing` and `/checkout` (both since replaced, see above) → `/about`, `/contact`, `/terms`, `/privacy`, `/refund-policy`. The site is live at staypookie.com.
- Known open issues from the latest QA pass, not yet fixed in code:
  - **No phone number is shown anywhere until a real one exists** — the fake +91 98765 43210 was removed; set `NEXT_PUBLIC_CONTACT_PHONE` and every phone link/row appears. There is also no postal/registered address anywhere (the business isn't incorporated); add one only if a real one exists.
  - `/api/contact` and `/api/lead` stay at 503 `not_configured` until `LEAD_WEBHOOK_URL` is set **and** `legal.privacy.reviewStatus` is `"reviewed"` — the contact form renders disabled with an email fallback until then.
  - **The homepage's own design has unaddressed problems independent of any copy/content bug**, found by a first-party audit of the real shipped components (not a Clarion comparison) — see `specs/02` §22 and `specs/04` F11: every section (Problem/Features/Roles/HowItWorks/PricingTeaser/FAQ) uses one identical centred-header-plus-card-grid template with no visual hierarchy between sections; real product photos exist in `src/assets/photos/` but are entirely unused; several sections repeat decorative "status" footer copy that carries no real information; status-tag colours (moss/amber/slate-ink/brick) are used decoratively on non-status cards, diluting their meaning where they're genuine (the hero ledger); several CTAs share the same "Request setup" framing; two-thirds of Features content is hidden behind tabs; scroll-reveal motion exists only on Hero and Problem, not the rest of the page; the Roles grid gives the Owner (the actual buyer) the same visual weight as Student (who can't buy anything).
  - `/terms`, `/privacy` and `/refund-policy` are explicitly marked "placeholder — needs legal review before launch" — they need real legal review before this is launch-ready.
- `/api/lead` and the `earlyAccess` block in `site-content.ts` are leftover from an earlier lead-capture-only version of this site, superseded by `/request-setup`. Confirm whether anything still links to them; if nothing does, remove them rather than keeping dead code.

## Technical architecture

| Area | Choice |
| --- | --- |
| Framework | Next.js 16.5.3 (App Router, `src/`, Turbopack default), React 19.3.x |
| Language | TypeScript ^5 (5.9.3), strict, alias `@/*` → `./src/*` |
| Styling | Tailwind CSS 4.3.3, CSS-first: tokens in `@theme` in `src/app/globals.css` — the warm ivory/clay/espresso palette shared with the real product's frontend (`staypookie-frontend/src/styles/index.css`), not a separate scheme |
| Lint/format | ESLint flat config + `eslint-config-next` 16.5.3, Prettier 3.9.10 |
| Runtime deps | `zod` only. No UI kit, animation library, form library or icon CDN — icons are inline SVG components |
| Tests | Vitest + @vitejs/plugin-react + jsdom + Testing Library |
| Types | `@types/node` ^22 |
| Hosting | Server-capable (Vercel, or Netlify + `@netlify/plugin-nextjs`) — `/api/contact` and `/api/lead` need a server runtime; the rest prerenders static |

**Structure:**

- `src/app/`: `layout.tsx`, `page.tsx` (homepage sections), `pricing/`, `request-setup/`, `about/`, `contact/`, `privacy/`, `terms/`, `refund-policy/` (`/refund` redirects here), `thank-you/`, `api/contact/route.ts` (contact form delivery), `api/lead/route.ts` (legacy, confirm still in use).
- `src/config/`: `brand.ts` (name, nav, CTAs, contact placeholders — already correctly says "StayPookie"), `site-content.ts` (section copy, FAQ, sample/demo data flagged `illustrative: true`), `legal.ts` (draft legal text + review status).
- `src/components/`: `layout/` (SiteHeader, SiteFooter), `ui/`, `preview/` (illustrative product previews), `sections/` (Hero … FinalCta).
- `src/lib/`: schema/validation (`lead-schema`, `contact-schema`), env reads, `metadata.ts`, `site-url.ts`, `consent.ts`, lead/rate-limit helpers. Every new page must export `pageMetadata({ title, description, path })` — never rely on layout defaults, and never put `alternates.canonical` in the layout (children inherit it).
- `cacheComponents` is on: anything time- or request-dependent in a server component must be cached (`'use cache'` + `cacheLife`, see `CopyrightYear.tsx`) or the page stops prerendering. `server-only` resolves without a package in Next; Vitest aliases it to a stub.
- Product images are either real app screens or labelled mockups. Real screens must use test data, hide names, phone numbers, emails and addresses in the image file itself, and carry the caption in `SCREENSHOT_CAPTION`. A mockup carries "Illustrative preview · sample data" and obviously fictional names.

## Coding conventions

- Follow established project conventions; reuse existing UI components and design tokens. Prefer small, reusable, maintainable components.
- Avoid unnecessary dependencies; justify any new one in `specs/03`.
- **Server Components by default.** Client components only where state/interaction requires it (SiteHeader menu, contact form, FAQ if `<details>` isn't accessible enough).
- **Tokens:** colours, type, spacing and radii live only in `@theme` in `globals.css`. No hard-coded hex values or one-off sizes in components.
- **Brand & content:** name, tagline, nav, CTA labels and contact live in `src/config/brand.ts`; section copy, FAQ and sample data live in `src/config/site-content.ts`. Don't hard-code brand strings or copy in components.
- **Accessibility:** semantic HTML and landmarks, one `h1`, skip link, visible `:focus-visible` rings, ≥44px touch targets, AA contrast, labelled form fields, `prefers-reduced-motion` respected.
- **States:** implement loading, error, empty and success states wherever data or submission is involved — especially the contact form.

## UI/UX rules

- Visual identity: warm ivory/sand/cream backgrounds, espresso/bark/dust text, clay accent for CTAs/links, slate-ink/moss/amber/brick as sparing secondary accents for icons/tags only — the same palette as the real product's frontend. Square cards, pill buttons/nav, soft layered shadows (never hard drop-shadows), hard section cuts.
- Motion: ease `cubic-bezier(0.2, 0.8, 0.2, 1)`, 180–240ms for UI-scale transitions, up to 500ms for scroll reveals, nothing slower. Respect `prefers-reduced-motion`. No infinite-loop animation anywhere.
- Copy voice: confident, present-tense, specific over buzzwordy, written to "you" the owner/manager. Never fabricate testimonials, logos, review scores, customer counts, or urgency/scarcity.

## Security & privacy

- Never put secrets or credentials in docs, code, logs or commits. Reference env vars by name only; `.env*` stays git-ignored.
- Never log PII (name, phone, email) on the server or client beyond what's needed to process a purchase or lead.
- **Never fake a successful submission, payment, or integration** — in dev/demo included. If payment ever returns to this site, show success only after the server has verified it. Show the contact form as disabled with an honest notice if its destination isn't configured, rather than pretending it submitted.
- DPDP Act 2023: notice at collection, unticked consent checkbox linking `/privacy`, data minimisation on the contact form and setup request. This is not legal advice — the real legal pages need real review before launch (see "Current state").

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint flat config |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest |
| `npm run format` | Prettier |

## Git & commits

- **Never commit or push on your own initiative.** Make and leave changes uncommitted in the working tree until the user explicitly asks for a commit and/or a push. Finishing a task is not, by itself, a request to commit it.
- **Commit messages are written as the human teammate's own work, not as AI output.** Do not add a "Co-Authored-By" line (or any other credit/signature) naming Claude, an AI, a model, or any assistant. The person running the commit is the sole author and is accountable for it — the message should read exactly as if they wrote and typed it themselves.

## Workflow rules

- **Docs first:** check or update the relevant spec before changing scope or design. When reality changes (a feature ships, a price changes, a bug gets fixed), update this file and the affected spec in the same change.
- Keep the "Current state" open-issues list accurate — remove an item the day it's actually fixed in code, don't let it go stale again.
- Before claiming a product capability in copy, check it against the real backend (or ask) — this file's feature list is the fast check; `specs/06` has the fuller register.

## Documentation index

1. [specs/01-product-requirements.md](specs/01-product-requirements.md): product, audience, goals, conversion, content requirements
2. [specs/02-ui-ux-reference.md](specs/02-ui-ux-reference.md): section map and design reference — **two references, not one**: §§1–21 are a structural comparison against the third-party Clarion Health site; §22 is an independent, first-party design audit of StayPookie's own shipped homepage, equally authoritative and the one to read for homepage-specific design issues
3. [specs/03-technical-architecture.md](specs/03-technical-architecture.md): stack, structure, checkout/lead APIs, env vars, hosting
4. [specs/04-implementation-plan.md](specs/04-implementation-plan.md): shipped phases, remaining tasks, testing, acceptance
5. [specs/05-design-system.md](specs/05-design-system.md): tokens, type, layout, components, motion
6. [specs/06-feature-status.md](specs/06-feature-status.md): real feature register, sourced from the actual backend
