# AIMS Guard

**Operationalising Human Oversight through Accountability Triggers.**

AIMS Guard is the flagship AI Governance initiative of [Luxyn Ethics & Governance (LEG)](https://www.linkedin.com/in/japmandeep-ahluwalia-a834ab24/), focused on translating Responsible AI principles into practical, auditable governance controls. This repository contains the public-facing knowledge hub — a static web application presenting the core frameworks, publications and practitioner review programme.

---

## What is AIMS Guard?

AIMS Guard operationalises Human Oversight through **Accountability Triggers** — defined conditions or thresholds that, when met, automatically invoke human review within AI systems. These are the mechanism by which governance frameworks become operational rather than aspirational.

The initiative publishes four core frameworks:

| Framework | Status |
|-----------|--------|
| **ATF** — Accountability Trigger Framework | Active |
| **ATE** — Accountability Trigger Engine | Active |
| **HORF** — Human Oversight Review Framework | In Development |
| **AGVF** — AI Governance Visibility Framework | In Development |

---

## Tech Stack

| Concern | Technology |
|---------|------------|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS v4 |
| Routing | Wouter |
| Animation | Framer Motion |
| UI primitives | Radix UI / shadcn-style components |
| SEO | react-helmet-async |

This is a **fully static site** — no backend, no database, no authentication.

---

## Project Structure

```
src/
├── components/
│   ├── ui/          # shadcn-style primitive components (do not edit directly)
│   ├── Layout.tsx   # Site-wide header, nav, and footer
│   └── SEO.tsx      # Per-page <head> management via react-helmet-async
├── data/
│   ├── frameworks.ts    # All framework content (ATF, ATE, HORF, AGVF)
│   ├── publications.ts  # Publication list and upcoming publications
│   └── reviews.ts       # Reviewer profiles and review principles
├── hooks/           # Shared React hooks
├── lib/
│   ├── constants.ts # Site URL, nav links, social links — single source of truth
│   └── utils.ts     # Tailwind class utilities (cn helper)
├── pages/           # One file per route
├── types/
│   └── index.ts     # Shared TypeScript types
├── App.tsx          # Router setup
├── index.css        # Tailwind base + global styles
└── main.tsx         # React entry point
public/
├── favicon.svg      # Brand favicon (gold "A" on dark navy)
├── opengraph.jpg    # 1200×630 OG share image
├── robots.txt       # Crawler directives + sitemap reference
├── sitemap.xml      # All six page URLs with priority and change frequency
└── sunny-ahluwalia.jpeg  # Founder headshot (About page)
```

---

## Getting Started

### Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io/) (this repo uses pnpm workspaces)

### Install

```bash
pnpm install
```

### Develop

```bash
pnpm --filter @workspace/aims-guard run dev
```

The dev server requires `PORT` and `BASE_PATH` environment variables (handled automatically by the Replit workflow configuration).

### Typecheck

```bash
pnpm --filter @workspace/aims-guard run typecheck
```

### Build

```bash
pnpm --filter @workspace/aims-guard run build
```

---

## Configuration

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_SITE_URL` | Canonical production URL — used for OG tags, Twitter cards, sitemap, and Schema.org | `https://aims-guard.replit.app` |

Set this in `.env.local` for local development or as a build-time environment variable in your deployment environment.

---

## Adding a New Framework

1. Add a new entry to `src/data/frameworks.ts` following the existing `Framework` type.
2. Import the icon from `lucide-react` and reference it in the entry.
3. Set `status` to `"Active"` or `"In Development"`.
4. The Frameworks page and tab bar update automatically — no other files need to change.

## Adding a New Publication

1. Add an entry to the `PUBLICATIONS` array in `src/data/publications.ts`.
2. Set `status` to `"Published"`, `"Pre-Publication"`, or `"Under Review"`.
3. The Publications page and its category filters update automatically.

---

## Contributing

AIMS Guard welcomes constructive professional engagement. Practitioners interested in reviewing the frameworks or contributing to the open-source codebase are invited to:

- Submit a practitioner review via the [Practitioner Feedback Form](https://docs.google.com/forms/d/1qz_xbPN6q-hwge4Ukx_74Z23u9BiSkTgUczMERG6NV8/viewform)
- Open an issue or pull request on the [ATE GitHub repository](https://github.com/frozenheart7771-ship-it/aims-guard-accountability-trigger-engine)
- Connect via [LinkedIn](https://www.linkedin.com/in/japmandeep-ahluwalia-a834ab24/)

---

## Licence

Content and frameworks © 2026 Japmandeep (Sunny) Ahluwalia / Luxyn Ethics & Governance. All rights reserved.

AIMS Guard publications may be cited with appropriate attribution. For reuse, adaptation or translation for non-commercial governance purposes, contact AIMS Guard through the [Get Involved](https://aims-guard.replit.app/get-involved) page.
