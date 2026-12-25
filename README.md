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

## News administration

Sign in at `/admin`. The News module at `/admin/news` manages announcements for either hospital. Set the status to **Draft** to keep an announcement private or to take a published announcement offline. The two original announcements are available to edit when storage is first connected.

- Set `CMS_OWNER_EMAIL` and `CMS_OWNER_PASSWORD` (at least 12 characters) for the first owner sign-in. The first successful sign-in creates the owner account in SQL and stores a salted password hash. Remove both bootstrap variables after the owner has signed in. The previous shared access key and cookies are retired.
- The owner can create administrators, publishers, and editors under **Team access**. Administrators manage editors and publishers. Publishers can publish, unpublish, and edit live announcements. Editors can create and edit drafts. Changing roles, resetting passwords, and disabling accounts revoke their active sessions.
- For Vercel, create a private Azure Blob Storage container (default name `hospital-cms`). Set `AZURE_STORAGE_CONNECTION_STRING` in Production and set `AZURE_CMS_CONTAINER` if the container has a different name. The app needs read, create, write, and delete access to the container. A container-scoped SAS connection string limits access to that container. Keep the secret server-side.
- Apply [scripts/cms-mysql-schema.sql](scripts/cms-mysql-schema.sql) once to your Azure Database for MySQL database. Set `MYSQL_DATABASE_URL` in Vercel Production as `mysql://USER:PASSWORD@SERVER.mysql.database.azure.com:3306/DATABASE`. Percent-encode special characters in credentials. Apply the schema again on existing installations to add the user and session tables. The app uses verified TLS and needs SELECT, INSERT, and UPDATE on `ssst_cms_news` and `ssst_cms_users`, plus SELECT, INSERT, and DELETE on `ssst_cms_sessions`. Set `MYSQL_CA_PEM` if your MySQL server requires a CA outside Node’s trusted roots. The database network must allow connections from your deployment.
- Uploaded images stay in Azure Blob Storage under `hospital-news/media/` and are served only while the corresponding announcement is published. Existing bundled photos are included as before.
- When the MySQL table has no saved record, the app loads the existing `hospital-news/cms.json` from the configured Azure container if present. The first CMS save copies those records into MySQL, which then becomes the source of truth. With no legacy blob, the CMS starts with the bundled announcements. To migrate local SQLite records, import the JSON `content` from its `news` row with `id = 1` into the MySQL table and upload any referenced local cover images to the Azure media path.
- For local development, set `CMS_LOCAL_DB` to a writable SQLite file path, for example `.cms/news.sqlite`, and create its parent directory first. Local SQLite is disabled on Vercel.

Enter translated titles, summaries, and article text in the optional Hindi and Marathi sections. Visitors get the supplied translation when they switch languages. Without a translation, new announcements show the English copy.

Keep the credential and storage settings in Vercel environment variables or your local `.env.local`.

New CMS modules can reuse the shared workspace in `app/admin/workspace.tsx`, the admin-scoped session, and the role helpers. Enforce the permissions for each new module in its server-side data access and mutation handlers.
