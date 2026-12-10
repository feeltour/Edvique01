# EDVIQUE — Complete Product Experience Transformation Report

> **Date:** December 10, 2026
> **Scope:** Full-product design system, interaction architecture, motion orchestration, 3D integration, performance code-splitting, accessibility hardening, and cross-route UI transformation across all **32 authoritative EDVIQUE screens**.
> **Repository Boundary:** `E:\Edvique\ui_reference` remained 100% read-only and unmodified; no code was pushed to GitHub.

---

## 1. Discoveries Across All 11 Reference Repositories

| # | Repository | Key Discoveries from Source Inspection | Contribution Classification |
|---|---|---|---|
| 1 | `ui-main` (shadcn/ui) | Tailwind v4 `@custom-variant` state primitives, `@container/card-header` (`CardAction`), `cva` button matrix, `cmdk`-backed Command Dialog, `SidebarProvider` (`⌘B`), `Tabs` (`default`/`line`), `Skeleton`, pure-CSS `shimmer`. | **Direct Pattern & Dependency Integration** (`clsx`, `tailwind-merge`, `class-variance-authority`, `cmdk`) |
| 2 | `magicui-main` (Magic UI) | 80 Tailwind v4 + `motion/react` components; GPU `BorderBeam` (`offsetPath`), `AnimatedBeam` (`ResizeObserver` + Bezier SVG + `linearGradient`), `FlickeringGrid` (`IntersectionObserver`-gated 2D canvas), `BentoGrid`. Avoided `DottedMap` (5,000+ SVG nodes). | **Adapted Source Implementations** (`AnimatedBeam`, `BorderBeam`, `FlickeringGrid`, `BentoGrid` layout) |
| 3 | `react-bits-main` (React Bits) | 223 `TS-TW` components (MIT + Commons Clause); `BlurText` (`motion/react` + `sr-only` accessibility), `SpotlightCard` (light-calibrated CSS radial illumination + `IntersectionObserver`), `SplitText`, `Aurora`/`Silk` WebGL2 patterns. | **Adapted Source Implementations** (`BlurText`, `SpotlightCard`) |
| 4 | `motion-primitives-main` (Motion-Primitives) | `motion/react` micro-interactions (`SlidingNumber`, `TextShimmer`, `MorphingDialog` `layoutId`, `Tilt`). Identified & avoided source bugs (`TextScramble` interval leak, nested `MotionConfig`, 8-pass `ProgressiveBlur` mobile GPU cost). | **Adapted Source Implementations** (`SlidingNumber`, `TextShimmer`, `TiltStage`, `layoutId` tabs/sidebar) |
| 5 | `GSAP-master` (GSAP v3.15.1) | Free commercial inclusion of all plugins (`ScrollTrigger`, `SplitText`, `Flip`, `Observer`, `Draggable`); `"sideEffects": false` requiring explicit `gsap.registerPlugin()`; React StrictMode cleanup via `gsap.context()` + `gsap.matchMedia()`. | **Direct Library Integration** (`gsap` + `ScrollTrigger` workflow choreography on `/`) |
| 6 | `lenis-main` (Lenis v1.3.30) | Wraps native scroll (`wrapper.scrollTo`), preserves `position: sticky` & anchor nav, syncs with `ScrollTrigger` via `gsap.ticker`, natively supports `respectReducedMotion: true` and `data-lenis-prevent` for nested modals/drawers. | **Direct Library Integration** (scoped strictly to Persuade/Discovery pages; excluded from Operate portals & Exam Room) |
| 7 | `react-three-fiber-master` (`@react-three/fiber` v9.8.1) | Requires `react >=19 <19.4` and `zustand ^5` (exact match with EDVIQUE's `react@19.1.0` & `zustand@5.0.5`), supports `frameloop="demand"` offscreen throttling, `dpr` clamping, `ErrorBoundary`, and recursive unmount disposal. | **Direct Library Integration** (lazy-loaded `HeroScene3D` academic polyhedron + static SVG fallback) |
| 8 | `impeccable-main` (Impeccable) | `PRODUCT.md` & `DESIGN.md` schemas, Surface Modes (`Persuade` vs `Operate`), `craft-floor.md` & `harden.md`, and 62 deterministic slop/quality rules (banning overused fonts like `Plus Jakarta Sans`, repetitive kickers above headings, nested bordered cards, and unlayered base styles overriding utilities). | **Design Governance & Quality Audit** (`PRODUCT.md`, `DESIGN.md`, font choice, mode separation, CSS cascade & tap-target fixes) |
| 9 | `magic-mcp-main` (21st.dev MCP) | Thin stdio-to-HTTP proxy requiring external `21st_sk_` key / OAuth; 9 workflow skills (`21st-ui-build`, `21st-ui-explore`, `21st-ui-review`, `21st-design-sync`) defining multi-axis structural exploration and semantic token portability. | **Workflow & Token Principles Only** (external MCP server not configured; zero external config changes made) |
| 10 | `taste-index-main` (Taste Index) | `playbook.md`, `taste-checklist.md` (10-Second Test 3/3, 10 Generic AI Tells), `05-copy.md` (<=10-word headlines, zero buzzwords), `06-review-app-flow.md` (state-map & edge-case verification). | **Art Direction, Copy & Flow QA Standard** |
| 11 | `347-design-inspiration-sites-main` | 347 curated links in `design-inspiration-notion.csv`; filtered by domain keywords to SaaS command bars (`Saaspo`, `Refero`, `Nicely Done`), EdTech cognitive pacing (`Learn Place`, `Jenni`, `Tiimo`), micro-interactions (`Design Spells`, `60fps.design`), and 404/contrast tools (`404s.Design`, `Inclusive Colors`). | **Targeted Inspiration & Pattern Synthesis** |

---

## 2. Adopted Ideas, Components & Rationale

1. **Eliminated Duplicate Portal Navigation (`ui-main` + `347` SaaS patterns + `edvique-context.md` §16.6):**
   - Previously, `GlobalHeader` and `WorkspaceShell` rendered the exact same 7 links on Teacher and Student portal pages.
   - `GlobalHeader` now adapts contextually: public pages display top marketing navigation + `Quick jump ⌘K`; authenticated portals convert the top bar into a clean **Workspace Utility Header** (portal/screen breadcrumb, prominent `⌘K` Command Palette search trigger, unread Notifications indicator, Institute/Profile, Log out) while the collapsible left rail (`#F1F4F9`, toggleable via `⌘B`) owns primary portal navigation.
2. **Surface-Mode Discipline (`impeccable-main` + `taste-index-main`):**
   - **Persuade (`/`, `/pricing`, `/explore`, `/@*`)**: Editorial `Bricolage Grotesque` display headings, `BlurText`, `FlickeringGrid`, lazy-loaded 3D `HeroScene3D`, `AnimatedBeam` ecosystem diagram, `BorderBeam` on the featured Plus tier, GSAP `ScrollTrigger` workflow reveal, and Lenis smooth scroll.
   - **Operate (`/teacher/*`, `/student/*`, `/groups/*`, `/notifications`)**: Instantaneous native scroll (no Lenis inertia), two-layer neutral rail (`#F1F4F9` sidebar + `#FFFFFF` panels), `SegmentedTabs` with `layoutId` spring indicators, `SlidingNumber` counters, interactive SVG chart hover inspection, drag-and-drop upload queue with `TextShimmer` active pipeline feedback, and accessible portal dialogs (`data-lenis-prevent`).
   - **Focus Exam Mode (`/exam/attempt/123`)**: Calm distraction-free exam paper with completion progress strip, keyboard shortcuts (`ArrowLeft`/`ArrowRight`, `1-4` option selection, `M` review toggle), smooth `AnimatePresence` question transition, and explicit Submit confirmation modal.
3. **Typography & Brand Identity Evolution:**
   - Replaced `Plus Jakarta Sans` (flagged under Impeccable's `overused-font` rule) with **`Bricolage Grotesque`** paired with **`DM Sans`** and **`IBM Plex Mono`** (`tabular-nums`).
   - Stripped repetitive `01 · CREATE` / eyebrow kickers above section headings across the landing page; tightened hero headline to 6 words (*"Build better exams. Understand every student."*).

---

## 3. Major Design, Architecture & File Changes

### New Files Created
- [EDVIQUE_DESIGN_INTELLIGENCE_REPORT.md](file:///e:/Edvique/EDVIQUE_DESIGN_INTELLIGENCE_REPORT.md) — Source-level assessment of all 11 repositories.
- [PRODUCT.md](file:///e:/Edvique/PRODUCT.md) — Durable EDVIQUE product truth schema (roles, privacy invariants, accessibility commitments).
- [DESIGN.md](file:///e:/Edvique/DESIGN.md) — EDVIQUE "Academic Clarity 2.0" design system specification.
- [src/lib/utils.ts](file:///e:/Edvique/src/lib/utils.ts) — `cn()` class utility (`clsx` + `tailwind-merge`).
- [src/components/motion/MotionPrimitives.tsx](file:///e:/Edvique/src/components/motion/MotionPrimitives.tsx) — `BlurText`, `SlidingNumber`, `TextShimmer`, `SpotlightCard`, `BorderBeam`, `TiltStage`, `FlickeringGrid`, `AnimatedBeam`, and motion tokens (`EDV_EASE_OUT`, `EDV_SPRING_SNAPPY`).
- [src/components/ui/CommandMenu.tsx](file:///e:/Edvique/src/components/ui/CommandMenu.tsx) — Global `⌘K` Command Palette (`cmdk`) indexing all 32 screens, Institutes/Teachers, and quick portal/demo actions.
- [src/components/layout/LenisProvider.tsx](file:///e:/Edvique/src/components/layout/LenisProvider.tsx) — Route-scoped Lenis smooth scroll controller synced with GSAP `ScrollTrigger`.
- [src/components/three/HeroSceneFallback.tsx](file:///e:/Edvique/src/components/three/HeroSceneFallback.tsx) — Zero-dependency static SVG geometric fallback for Suspense, `prefers-reduced-motion`, and WebGL error boundaries.
- [src/components/three/HeroScene3D.tsx](file:///e:/Edvique/src/components/three/HeroScene3D.tsx) — Lazy-loaded React Three Fiber v9 academic polyhedron & orbital rings (`dpr={[1, 1.5]}`, offscreen `IntersectionObserver` + `document.hidden` throttling).

### Modified Core & Screen Files
- [index.html](file:///e:/Edvique/index.html) — Loaded `Bricolage Grotesque`, `DM Sans`, and `IBM Plex Mono` (`display=swap`) and updated body ink (`#0B1324`).
- [src/index.css](file:///e:/Edvique/src/index.css) — Expanded `@theme` + `:root` semantic tokens (`--edv-surface-rail`, `--edv-brand-deep`, shadows, easing), wrapped element base rules in `@layer base` (preventing unlayered `text-wrap: pretty` from overriding Tailwind `@layer utilities`), added mobile `16px` input zoom prevention, GPU `edv-border-beam` & `edv-text-shimmer` keyframes, `prefers-reduced-motion` rules, and `@media print` exam paper styles.
- [vite.config.ts](file:///e:/Edvique/vite.config.ts) & [src/App.tsx](file:///e:/Edvique/src/App.tsx) — Added `manualChunks` (`vendor-react`, `vendor-motion`, `vendor-three`), `MotionConfig reducedMotion="user"`, `LenisController`, route-level `React.lazy()` code-splitting across 31 secondary screens with `RouteSkeletonFallback`, and an upgraded 404 screen.
- [src/components/ui/Primitives.tsx](file:///e:/Edvique/src/components/ui/Primitives.tsx) — `cva`-powered `Button` (`primary`, `secondary`, `subtle`, `ghost`, `danger`), `Card` subcomponents, animated `SegmentedTabs` (`pill` & `line`), `Modal` with `AnimatePresence` + focus restoration + `data-lenis-prevent`, `StatTile` with `SlidingNumber`, `Skeleton`, `EmptyState`, and animated `ToastHost`.
- [src/components/layout/GlobalHeader.tsx](file:///e:/Edvique/src/components/layout/GlobalHeader.tsx), [src/components/layout/WorkspaceShell.tsx](file:///e:/Edvique/src/components/layout/WorkspaceShell.tsx), [src/components/layout/PublicFooter.tsx](file:///e:/Edvique/src/components/layout/PublicFooter.tsx) — Geometric `EdviqueMark`, unified `⌘K` Command Menu trigger, portal breadcrumb header, collapsible `⌘B` grouped sidebar rail (`#F1F4F9`), mobile bottom bar, and slide-up More sheet.
- [src/lib/domain.ts](file:///e:/Edvique/src/lib/domain.ts) — Preserved all business rules and fixed `formatQuestionTime` modular seconds arithmetic (eliminating invalid `2m 61s` output).
- **All 32 Screens Transformed Across:**
  - Public & Entry: [LandingPage.tsx](file:///e:/Edvique/src/screens/public/LandingPage.tsx), [PricingPage.tsx](file:///e:/Edvique/src/screens/public/PricingPage.tsx), [AuthScreens.tsx](file:///e:/Edvique/src/screens/public/AuthScreens.tsx)
  - Shared Discovery & Notifications: [ExploreAndProfiles.tsx](file:///e:/Edvique/src/screens/shared/ExploreAndProfiles.tsx), [NotificationsPage.tsx](file:///e:/Edvique/src/screens/shared/NotificationsPage.tsx)
  - Teacher Portal: [TeacherHomeAndRequests.tsx](file:///e:/Edvique/src/screens/teacher/TeacherHomeAndRequests.tsx), [TestCreatorScreens.tsx](file:///e:/Edvique/src/screens/teacher/TestCreatorScreens.tsx), [LiveHostingScreens.tsx](file:///e:/Edvique/src/screens/teacher/LiveHostingScreens.tsx), [InstituteScreens.tsx](file:///e:/Edvique/src/screens/teacher/InstituteScreens.tsx), [TeacherCommunityAndReports.tsx](file:///e:/Edvique/src/screens/teacher/TeacherCommunityAndReports.tsx)
  - Student Portal: [StudentHomeAndCommunity.tsx](file:///e:/Edvique/src/screens/student/StudentHomeAndCommunity.tsx), [StudentTestsAndExam.tsx](file:///e:/Edvique/src/screens/student/StudentTestsAndExam.tsx), [StudentAnalyticsAndProfile.tsx](file:///e:/Edvique/src/screens/student/StudentAnalyticsAndProfile.tsx)

---

## 4. Performance, Accessibility & Dependencies

### Dependencies Added
- **Runtime:** `clsx`, `tailwind-merge`, `class-variance-authority`, `cmdk`, `motion`, `gsap`, `lenis`, `three`, `@react-three/fiber`
- **Dev:** `@types/three`
- **Retained:** `react@^19.1.0`, `react-dom@^19.1.0`, `react-router-dom@^7.6.0`, `zustand@^5.0.5`, `lucide-react@^0.511.0`, `tailwindcss@^4.1.7`, `vite@^6.3.5`
- **Removed:** None

### Performance Improvements
- **Route & 3D Code-Splitting:** Reduced main entry chunk (`index-*.js`) from `555.14 kB` (`145.35 kB` gzip) down to `490.26 kB` (`153.97 kB` gzip total entry incl. command/layout runtime), isolated `three` + `@react-three/fiber` into an async-only `vendor-three` chunk (`HeroScene3D` dynamic import `3.38 kB`), and split portal screen modules into `4.95 kB–31.71 kB` lazy chunks.
- **Offscreen & GPU Discipline:** `FlickeringGrid` and `HeroScene3D` pause via `IntersectionObserver` + `document.hidden`; `SpotlightCard` disables tracking on touch pointers; CSS Motion Path drives `BorderBeam` without JS layout thrashing.

### Accessibility Improvements
- `BlurText` exposes `aria-label={text}` directly on heading tags so screen-reader and accessibility snapshots read full headings cleanly.
- `MotionConfig reducedMotion="user"`, GSAP `matchMedia()`, Lenis `respectReducedMotion: true`, CSS `@media (prefers-reduced-motion: reduce)`, and static `HeroSceneFallback` preserve full functionality without motion.
- Modal dialogs auto-focus the close control, restore focus on dismiss, close on `Escape`, and carry `aria-labelledby`/`aria-describedby`.
- Mobile inputs enforce `16px` font size (`max-width: 639px`) to prevent iOS Safari zoom; mobile nav/bottom bar targets meet `>= 44px`.

---

## 5. Verification Results (Executed After Final Edit)

| Check | Command / Target | Result |
|---|---|---|
| Domain Unit Tests | `npm test` (`tsx --test src/lib/domain.test.ts`) | **PASS (6 / 6)** — Screen registry counts & `group-detail` nuance, pricing math, test totals, Explore filtering, exam evaluation & adaptive motivation, join-code eligibility |
| Static Type & Lint | `npm run lint` (`tsc --noEmit && eslint src`) | **PASS (0 errors, 0 warnings)** |
| Production Build | `npm run build` (`tsc --noEmit && vite build`) | **PASS** — Clean async `HeroScene3D` + lazy route chunks |
| Live Browser QA (Desktop `1440×900` & Mobile `390×844`) | Production preview (`http://localhost:3001/`) via headless Browser QA Inspector | **PASS (0 console/runtime/WebGL errors, 0 horizontal overflow)** — Verified Landing Hero + 3D + tabs + AnimatedBeam + Bento, `⌘K` Quick Jump, `/teacher/home` non-duplicated header, `/teacher/create-test` pipeline completion, `/teacher/reports` interactive SVG chart hover tooltip, `/pricing` Monthly→Yearly `SlidingNumber` (`₹699` → `₹6,999`), `/explore` search filtering, `/join/EDV-7K4P2` rule gate, `/exam/attempt/123` mobile single-line truncated header & submission flow → `/student/reports/123` accuracy ring & valid `mm:ss` question durations |

---

## 6. Known Scope Boundaries & Remaining Items
- Per the project specification, EDVIQUE remains a **UI-first client-side prototype**: authentication, live AI PDF/image extraction, authoritative server-side exam timers, payment gateways, and backend persistence are simulated in local Zustand state (`edvique-ui-demo-v1`) and transparently labelled in the UI.
- Several secondary card links in seeded preview lists (e.g., multiple Institute cards linking to `/@northstarlearn` and student drill-down links to `/teacher/reports/student-a`) intentionally map to the canonical 32 routes defined in `SCREEN_REGISTRY` rather than inventing routes outside the 32-screen specification.
- Production `vendor-three` (`936.40 kB` raw / `251.39 kB` gzip) triggers Vite's default `>500 kB` chunk size notice during build even though it is dynamically imported and never loaded until the `/` hero mounts.
