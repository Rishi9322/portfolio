# MADE BY RISHI

Personal portfolio, case-study site, and blog for Rishi Poddar.

Built with Next.js 16, React 19, Tailwind CSS 4, MDX content, and a small set of analytics/contact integrations.

## What this repo contains

- Marketing-style home page with featured work, writing, and contact CTA
- Case study pages from `content/work/*.mdx`
- Blog pages from `content/blog/*.mdx`
- Project index backed by structured data in `src/lib/projects.ts`
- Contact form with server-side validation plus browser delivery through Web3Forms
- Cookie-gated Google Analytics and Microsoft Clarity

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- `next-mdx-remote`
- Vercel Analytics
- Google Analytics
- Microsoft Clarity
- Sentry

## Local development

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

The app runs at `http://localhost:3000`.

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you need.

```bash
cp .env.example .env.local
```

Variables used by this app:

- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`: public browser-side key for contact form delivery
- `CONTACT_WEBHOOK_URL`: optional webhook to mirror contact leads into another workflow
- `NEXT_PUBLIC_SITE_URL`: canonical site URL for metadata, sitemap, and feed output
- `NEXT_PUBLIC_GA_ID`: Google Analytics 4 property ID
- `NEXT_PUBLIC_CLARITY_ID`: Microsoft Clarity project ID
- `NEXT_PUBLIC_SENTRY_DSN`: Sentry browser DSN

## Content model

### Case studies

Case studies live in `content/work/`.

Expected frontmatter:

```md
---
title: Example Project
outcome: One-line result for cards and listings
description: Metadata description
date: 2026-07-27
hero: /projects/example.webp
heroAlt: Screenshot description
tags:
  - Next.js
  - AI
featured: true
repo: https://github.com/...
live: https://...
---
```

### Blog posts

Blog posts live in `content/blog/`.

Expected frontmatter:

```md
---
title: Example Post
description: Metadata description
date: 2026-07-27
updated: 2026-07-30
keyword: example keyword
tags:
  - Engineering
  - Design
---
```

### Projects

Project cards are defined in `src/lib/projects.ts`.

Use this for:

- repos without a full case study
- grouped portfolio catalog data
- screenshots, stack tags, live links, and year metadata

## Notable implementation details

### Contact form

The form validates on the server in `src/app/actions/contact.ts`, then submits from the browser to Web3Forms because the free Web3Forms plan expects client-side submission.

If `CONTACT_WEBHOOK_URL` is present, submissions are also mirrored to that endpoint.

### Analytics consent

Google Analytics and Clarity are opt-in.

- the banner state is stored in `localStorage`
- GA starts in denied consent mode
- Clarity is only initialized after consent is granted
- Vercel Analytics is always on because it is cookieless in this setup

### MDX loading

Content is read from disk via `gray-matter` in `src/lib/content.ts`. Reading time is derived from word count and local posts are merged with external posts into one feed list.

## Project structure

```text
src/
  app/
    about/
    blog/
    contact/
    projects/
    work/
  components/
  lib/
content/
  blog/
  work/
public/
```

## Scripts

- `npm run dev`: start local development server
- `npm run build`: production build
- `npm run start`: run production build locally
- `npm run lint`: run ESLint

## Deployment

This app is set up like a normal Vercel-hosted Next.js project.

Before deploying, make sure:

- `NEXT_PUBLIC_SITE_URL` matches the production domain
- analytics IDs are set correctly
- contact form keys/webhooks are configured
- static assets referenced by content exist in `public/`

## Notes

- `public/resume.pdf` is the downloadable resume surfaced across the site.
- There is an `AGENTS.md` note in the repo requiring agents to read the local Next.js docs under `node_modules/next/dist/docs/` before making framework changes.
