# EDVIQUE — UI-First Front-End Application (32 Screens)

EDVIQUE is an education, testing, community, and digital institute platform designed for **Teachers** and **Students**. This repository delivers the complete, responsive **32-screen UI-first front-end application** governed by `/edvique-context.md` and `/EDVIQUE-Standalone-Website-Prototype-v2.html`.

## Architecture & Stack
- **Runtime**: React 19 + TypeScript 5.8 + Vite 6 (dev server on `http://localhost:3000`)
- **Routing**: React Router v7 mapping all 32 authoritative routes (`/`, `/pricing`, `/teacher/*`, `/student/*`, `/explore`, `/@northstarlearn`, `/@teachername`, `/groups/class10-math`, `/join/EDV-7K4P2`, `/exam/attempt/123`, `/notifications`)
- **Styling**: Tailwind CSS v4 with custom `--edv-*` design tokens ("Academic Clarity" light-first visual system)
- **State**: Zustand 5 with `localStorage` persistence for client-side demo workflows
- **Icons**: Lucide React (`1.75px` crisp uniform stroke)
- **Unit Testing**: Node.js built-in `node:test` via `tsx --test`

## Commands
```bash
npm install          # Install dependencies
npm run dev          # Start Vite dev server on http://localhost:3000
npm run build        # Production TypeScript check & Vite bundle
npm run lint         # ESLint static validation
npm test             # Run decoupled domain logic unit tests
```

## Documentation & Verification Artifacts
- `/docs/SOURCE-INVENTORY.md` — Audit of product spec, V2 prototype, 80 screenshots, and 10 DNA JSONs
- `/docs/REFERENCE-ANALYSIS.md` — Visual craft synthesis across all 10 reference websites
- `/docs/DESIGN-DNA-COMPARISON.md` — Token and typography comparison across DNA files
- `/docs/DESIGN-DIRECTION.md` — EDVIQUE "Academic Clarity" design system specification
- `/docs/SCREEN-REGISTRY.md` — Authoritative 32-screen route and role map
- `/docs/ARCHITECTURE-DECISIONS.md` — Runtime and workspace structure decisions
- `/docs/QA-REPORT.md` — Build, test, browser QA, and responsive audit results
- `/docs/EDVIQUE-32-SCREEN-PREVIEW.jpg` — Full 32-screen visual contact sheet captured from headless Chromium
- `/docs/previews/` — Selected full-size desktop and mobile previews

## Scope Boundaries (UI-First Prototype)
All authentication, AI test generation pipelines, live exam timers, PDF rendering, notifications, and analytics are realistic client-side demo simulations clearly labelled in the UI. Backend authentication, billing/Razorpay/Stripe payments, live AI extraction APIs, authoritative server-side exam timers, and database persistence are intentionally out of scope for this UI-first build.
