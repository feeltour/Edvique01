# EDVIQUE — Architecture Decisions

## 1. Framework & Workspace Location Decision (Environment Evidence)

The master prompt recommended Next.js App Router inside a `frontend/` subfolder unless the runtime environment presents a concrete blocker. Inspection of this AI Studio container environment revealed two concrete platform constraints:

1. **Workspace Root Execution**: The platform's live preview server (port 3000), build verification (`npm run build`), and lint verification (`npm run lint`) run directly from the workspace root (`/app/applet`) rather than a nested subfolder.
2. **React + Vite Runtime Standard**: This container environment is configured for React + Vite SPAs (`vite --port=3000 --host=0.0.0.0`, HMR disabled, static `dist/` output, `index.html` + `metadata.json` entry).

**Selected Stack (Smallest Safe Alternative):**
- **Vite 6 + React 19 + TypeScript 5 (strict)** at the workspace root while keeping all four read-only source assets (`/edvique-context.md`, `/EDVIQUE-Standalone-Website-Prototype-v2.html`, `/Reference/`, `/design_dna_10_websites/`) **100% untouched**.
- **React Router v7 (`react-router-dom`)**: Single client-side routing system serving all **32 exact normalized URLs** (including `/@northstarlearn`, `/@teachername`, `/join/EDV-7K4P2`, `/exam/attempt/123`, and all Teacher/Student/Public routes) directly by URL and via SPA navigation.
- **Tailwind CSS v4 (`@tailwindcss/vite`)**: Tokenized via custom `--edv-*` CSS variables in `src/index.css`.
- **Lucide React**: Consistent 1.75px-stroke vector iconography across all 32 screens.
- **Zustand**: Focused client-side demo store (`src/stores/useEdviqueStore.ts`) persisting harmless demo state (active demo role, follows, join requests, draft test questions, live session participants, community posts, notifications, exam attempt answers, and local student history) to `localStorage` under a versioned key.
- **Node built-in test runner (`node:test`) + `tsx`**: Fast deterministic unit tests covering pure domain logic (`src/lib/domain.ts`: screen registry integrity, pricing calculations, exam scoring & topic analytics, validation rules, and explore filtering).

## 2. Folder Organization

```text
/
├── docs/                           # Phase 1–3 audit, architecture, QA report & 32-screen preview
├── src/
│   ├── components/
│   │   ├── layout/                 # GlobalHeader, WorkspaceShell, MobileBottomNav, Footer
│   │   ├── ui/                     # Accessible Button, Modal, Toast, StatusBadge, FormField
│   │   └── data-display/           # Charts, KPI strips, Empty states
│   ├── data/
│   │   ├── screenRegistry.ts       # Authoritative typed 32-screen registry
│   │   └── mockSeed.ts             # Seeded educational institutes, tests, sessions, reports
│   ├── lib/
│   │   ├── domain.ts               # Pure domain rules (pricing, scoring, filters, validation)
│   │   └── domain.test.ts          # Unit tests (node:test)
│   ├── stores/
│   │   └── useEdviqueStore.ts      # Zustand demo state store (explicitly non-authoritative)
│   ├── screens/
│   │   ├── public/                 # 7 Public & Entry screens
│   │   ├── shared/                 # 4 Shared Discovery & Community screens
│   │   ├── teacher/                # 13 Teacher Portal screens
│   │   └── student/                # 8 Student Portal screens
│   ├── App.tsx                     # 32-route Router + Shell + Toast Host
│   ├── main.tsx
│   └── index.css                   # Tailwind v4 + EDVIQUE design tokens
├── EDVIQUE-Standalone-Website-Prototype-v2.html  (read-only source)
├── edvique-context.md                            (read-only source)
├── Reference/                                    (read-only source)
└── design_dna_10_websites/                       (read-only source)
```

## 3. Future Backend Integration Seam

All demo state mutations are isolated inside `src/stores/useEdviqueStore.ts` and pure helpers in `src/lib/domain.ts`, so a production backend can later replace the store actions with API calls without rewriting screen layouts:
- **Auth & RBAC**: Replace `loginDemoRole` / `logoutDemo` with server-verified sessions and API-enforced Teacher/Student/Institute authorization.
- **AI Test Creator**: Replace simulated extraction/generation steps with backend document parsing and model orchestration endpoints.
- **Live Hosting & Exam Room**: Replace browser prototype countdown and local attempt submission with server-authoritative timers, session eligibility checks, duplicate-submit guards, and server-evaluated reports.
- **Privacy Boundaries**: Enforce private student attempt/weak-topic isolation in backend queries and database rules; preserve the explicit separation between authoritative server exam records and the student's deletable browser-local history.
