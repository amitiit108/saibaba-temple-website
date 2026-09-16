# Shree Sainath Hospital Website

A production-ready responsive website for Shree Saibaba Sansthan Trust hospital services in Shirdi.

## Pages

- `/` — Hospital selection page
- `/hospital` — Shree Sainath Hospital home
- `/about` — History, mission, vision and management
- `/departments` — Department and patient-care information
- `/contact` — Contact, appointments, directory and emergency details

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy to Vercel

This project is ready for Vercel's zero-configuration Next.js deployment.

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

- The supplied visual references define the desktop design system and page proportions.
- The public hospital homepage uses the supplied static map artwork; the Contact page contains the interactive Shirdi location map.
- Every route includes responsive desktop, tablet and mobile behavior.
- Route-specific metadata, accessible focus states, reduced-motion support and a custom 404 page are included.
- The contact form opens the visitor's configured email application; no server-side form provider or environment variables are required.
