# Shree Sainath Hospital Website

A responsive Next.js website for Shree Sainath Hospital in Shirdi, updated from the supplied October 2026 static design package and DESIGN.md.

## Pages

- `/` — Hospital home: hero, PMJAY, statistics, departments, camps, impact, motto and emergency contacts
- `/hospital` — Compatibility redirect to the hospital home
- `/about` — Campus, history, facilities, management and gallery
- `/departments` — All ten departments
- `/departments/[slug]` — Statically generated department pages with services, doctors and related departments
- `/contact` — Reception, directions, email, patient information and donation enquiries
- `/patient-information`, `/blood-centre`, `/donation`, `/tele-medicine` — Dedicated information and enquiry pages
- `/resources`, `/camps` — Resource directory and camp enquiries

The original `index.html`, `about.html` and `department.html?d=…` links redirect to the corresponding Next.js routes.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel

The build supports Vercel's standard Next.js deployment. Complete the content checklist below before publishing the site publicly.

1. Push this project directory to a Git repository.
2. Import the repository in Vercel.
3. If the repository contains multiple projects, set the Vercel Root Directory to `sai-hospital-nextjs`.
4. Keep the detected framework as **Next.js** and deploy.

Vercel will install from `package-lock.json` and run `npm run build`. No environment variables are currently required.

Before deployment, the same checks can be run locally:

```bash
npm ci
npm run typecheck
npm run build
```

## Notes

- `app/globals.css` retains the supplied design CSS. `app/design-enhancements.css` adds Next.js integration, mobile navigation, focus states, local fonts and contact-page styling.
- The supplied logo, icons, photographs and ornaments are in `public/assets`. Optimized WebP copies are served; the originals are retained.
- Fonts are self-hosted in `public/fonts`, so deployment does not need Google Fonts access.
- The EN / मराठी preference is remembered; `?lang=mr` selects Marathi. Translations are in `lib/i18n-mr.ts`; untranslated source text deliberately remains in English.
- Mobile navigation, click/keyboard dropdowns, reduced-motion statistics, route metadata and a custom 404 are included.
- Phone and email actions use `tel:` and `mailto:`. No payments or appointment records are collected by this website.

## Before public launch

### Donation-in-kind email setup

`/donation` offers an in-kind enquiry form and a link to the official SSST donation page. The server endpoint uses Resend without storing enquiries locally or logging personal details. Configure `RESEND_API_KEY`, `DONATIONS_FROM_EMAIL` (a verified sender) and `DONATIONS_TO_EMAIL` (the SSST-approved recipient) as server-only deployment environment variables, then rebuild/redeploy. Never commit these values. Missing configuration disables submission and the endpoint returns 503; it does not pretend an email was sent. Provider acceptance is not a guarantee of inbox delivery.

Before enabling public submissions, confirm the recipient and privacy wording with SSST, configure deployment-level rate limiting/bot protection for `/api/donations`, and perform an authorised email delivery test. No live email test has been performed. Addresses published for bank-transfer notifications have not been assumed to be the correct in-kind enquiry recipient.

- Replace the supplied placeholder doctor names, qualifications, OPD timings and management profiles.
- Replace repeated sample camp/impact entries with approved, current hospital information.
- Supply a verified hospital WhatsApp number. The real WhatsApp icon currently links to an explanatory contact section, not an invented chat number.
- Confirm tele-medicine and donation workflows with the hospital; current links are enquiries only.
- Obtain hospital approval for department/service descriptions, image usage and identifiable patient consent.
- Have the English-to-Marathi translations and all medical copy reviewed by a native speaker and the hospital.

## Design audit

`DESIGN-AUDIT.md` records the design-guide checks, source-package limitations and deliberate accessibility/responsive adjustments.
Validate original assets, imported CSS/content, source section order, local fonts and optimized image references with:

```bash
node scripts/audit-design.mjs /path/to/supplied-design-directory
```

The one-time importer in `scripts/import-design.mjs` is a migration utility, not part of the build. Running it overwrites imported components/CSS; do not run it on an edited site without reviewing those changes.
