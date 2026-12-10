# EDVIQUE — Design Intelligence & Engineering Assessment Report

> **Scope:** Source-verified synthesis of all 11 local reference repositories in `E:\Edvique\ui_reference` paired with a full codebase audit of `E:\Edvique` prior to implementing the product transformation.
> **Status:** Complete (all 11 repositories inspected at source level; `ui_reference` kept strictly read-only).

---

## Executive Summary & Architectural Strategy

The baseline EDVIQUE application (`React 19.1.0`, `TypeScript 5.8.3`, `Tailwind CSS v4.1.7`, `React Router 7.6.0`, `Zustand 5.0.5`, `Lucide React 0.511.0`, `Vite 6.3.5`) already implements all **32 authoritative routes** and **6 passing domain unit tests**. However, visual and UX inspection of the baseline renders (`docs/previews/*.png`) reveals critical gaps:
1. **Wireframe Flatness:** Uniform `rounded-xl border-[#E2E7EF]` boxes everywhere with little surface hierarchy, static KPI numerals, uninteractive charts, and raw `<select>` controls.
2. **Duplicate Portal Navigation:** Authenticated portal screens render the same 7 navigation destinations in both the sticky `GlobalHeader` and the `WorkspaceShell` left sidebar, wasting horizontal space and competing for visual attention.
3. **Repetitive Marketing Kickers & Uniform Cards:** The landing page repeats kicker labels above nearly every heading (`01 · CREATE`, `Workflow Sequence`, `Proposed Launch Plans`) and uses uniform bordered boxes instead of product-led storytelling.
4. **Bundle & Motion Gaps:** Initial JS bundle (`555.14 kB`) triggers Vite's chunk-size warning due to eager loading of all 32 screens; zero purposeful motion choreography, command-palette navigation (`⌘K`), or interactive micro-feedback exists.

### Surface-Mode Architecture (Adopted from Impeccable + Taste Index)
- **Persuade Mode (`/`, `/pricing`, `/get-started`, `/explore`, `/@*`):** Editorial rhythm, expressive `Bricolage Grotesque` + `DM Sans` + `IBM Plex Mono` typography, Lenis smooth scroll, GSAP `ScrollTrigger` storytelling, Magic UI `AnimatedBeam` & `FlickeringGrid`, React Bits `BlurText` & `SpotlightCard`, and a lazy-loaded React Three Fiber 3D academic polyhedron hero centerpiece (`frameloop="demand"`).
- **Operate Mode (`/teacher/*`, `/student/*`, `/groups/*`, `/notifications`):** Tool-first precision where motion never delays work (`150–250ms` cubic-out transitions), fixed `rem` scale (`1.125–1.2` ratio), two-layer neutral elevation (`#F1F4F9` sidebar rail + `#FFFFFF` workspace panels), `⌘K` Command Palette, `⌘B` collapsible sidebar, interactive charts, and portal overlays that never clip inside `overflow: hidden`.
- **Focus Exam Mode (`/exam/attempt/123`):** Calm, distraction-free examination canvas with zero marketing flourish, tactile option cards, keyboard shortcuts (`ArrowLeft`/`ArrowRight`, `1-4`, `M`), live completion progress, and strict confirmation boundaries.

---

## Repository-by-Repository Intelligence Breakdown

### 1. `ui-main` — shadcn/ui (`E:\Edvique\ui_reference\ui-main`)
- **Important Discoveries:**
  - Supports 4 primitive bases (`radix-ui` unified package, `@base-ui/react`, `react-aria-components`, `@ui-sdk/react`) plus self-contained Tailwind v4 components in `apps/v4/registry/new-york-v4/ui/`.
  - `packages/shadcn/src/tailwind.css` introduces clean `@custom-variant` state selectors (`data-open`, `data-closed`, `data-checked`, `data-selected`, `data-disabled`) and pure-CSS utilities (`scroll-fade`, `shimmer` via `@property` and `oklch(from currentColor ...)`).
  - `card.tsx` uses `@container/card-header` with `CardAction` auto-alignment; `sidebar.tsx` supports `⌘B` keyboard toggle + mobile Sheet; `tabs.tsx` supports both `default` pill and `line` underline variants; `command.tsx` wraps `cmdk` inside an accessible dialog.
- **Components & Techniques Selected:**
  - OKLCH semantic token architecture (`--background`, `--foreground`, `--surface`, `--muted`, `--border`, `--ring`, `--chart-1..5`) in `src/index.css`.
  - `cn()` utility (`clsx` + `tailwind-merge`) + `class-variance-authority` (`cva`) for `Button`, `Badge`/`StatusLabel`, `Card` (`CardHeader`, `CardAction`, `CardContent`, `CardFooter`), `Tabs` (`default` + `line`), `Skeleton`, `Table` container, accessible `Modal`/`Dialog`, and `CommandMenu` (`⌘K`).
- **Application Areas:** Foundation primitives across all 32 screens, workspace sidebar (`⌘B`), `⌘K` global quick-jump palette, data tables in `TeacherReportsPage`, `HostLivePage`, `LeaderboardPage`, and `JoinRequestsPage`.
- **Technical Compatibility:** Full parity with EDVIQUE's React 19.1.0 + Tailwind CSS v4.1.7. Using `clsx`, `tailwind-merge`, and `class-variance-authority` (and `cmdk` if React 19 peer-compatible, otherwise accessible custom `CommandMenu` with full arrow/Enter/Escape navigation) avoids heavy dependency bloat.
- **Performance Implications:** Pure CSS `shimmer`, `scroll-fade`, and `cva` class composition add near-zero runtime overhead.
- **Potential Limitations:** Default shadcn neutral themes can feel generic if uncustomized; we adapt every token and variant to EDVIQUE's Academic Cobalt & Slate identity.

### 2. `magicui-main` — Magic UI (`E:\Edvique\ui_reference\magicui-main`)
- **Important Discoveries:**
  - `apps/www/registry/magicui/` contains 80 components built on Tailwind v4 + `motion/react` (`v12`) sharing shadcn's OKLCH tokens.
  - `animated-beam.tsx` uses `ResizeObserver` + quadratic Bezier SVG paths with animated `motion.linearGradient` light pulses.
  - `border-beam.tsx` uses GPU-composited CSS `offsetPath: rect(...)` + `[mask-clip:padding-box,border-box]` (zero layout thrash).
  - `flickering-grid.tsx` renders an HTML5 2D `<canvas>` with `Float32Array` opacities gated by `ResizeObserver` and `IntersectionObserver`.
  - `bento-grid.tsx` builds asymmetric feature grids; `dotted-map.tsx` renders 5,000+ SVG circles (heavy if overused).
- **Components & Techniques Selected:**
  - **`AnimatedBeam`** adapted into an interactive *"Study Material → AI Extraction → Paper / Live Exam / Private Analytics"* ecosystem diagram on `/`.
  - **`BorderBeam`** adapted subtly onto the featured **Plus** plan card (`/pricing`, `/`) and active live examination session bar (`/teacher/host/session/123`).
  - **`FlickeringGrid`** adapted as a low-contrast, IntersectionObserver-paused atmospheric grid behind the Landing Hero.
  - **`BentoGrid`** adapted into a non-uniform 4-pillar capability showcase containing live interactive UI previews rather than cloned icon cards.
- **Technical Compatibility:** React 19 + Tailwind v4 + `motion/react`. Swap `@radix-ui/react-icons` imports to `lucide-react`.
- **Performance Implications:** `BorderBeam` is pure CSS Motion Path; `FlickeringGrid` pauses completely when scrolled out of view; `DottedMap` and `Globe` (`cobe`) are intentionally omitted/skipped to prevent unnecessary WebGL context competition and 5,000-node SVG DOM overhead.
- **Potential Limitations:** Excessive beams/confetti would feel gimmicky on an academic platform; restrained to key focal storytelling moments.

### 3. `react-bits-main` — React Bits (`E:\Edvique\ui_reference\react-bits-main`)
- **Important Discoveries:**
  - Ships 223 components across `TextAnimations`, `Animations`, `Components`, `Micro`, and `Backgrounds`, plus creative tools (`Background Studio`, `Center Stage`, `Shape Magic`, `Texture Lab`, `Sound Lab`).
  - **License:** MIT + Commons Clause v1.0 (free to adapt inside end-user products like EDVIQUE; prohibited from redistributing as a standalone UI library).
  - `BlurText.tsx` (`motion/react` + `IntersectionObserver`) includes an `sr-only` accessible text span and deterministic stagger; `SplitText.tsx` uses GSAP `SplitText` after `document.fonts.ready`.
  - `SpotlightCard.tsx` uses pure DOM + `rAF` + CSS `color-mix` + XOR border masking + keyboard `:focus-visible` tracking + `IntersectionObserver` sleep when idle.
  - `Aurora.tsx` / `Silk.tsx` use zero-dependency WebGL2 shaders with DPR cap, `document.hidden` pause, and `WEBGL_lose_context` cleanup.
- **Components & Techniques Selected:**
  - **`BlurText`** (word-by-word, `sr-only` accessible, reduced-motion safe) for hero/section display headings on `/` and `/pricing`.
  - **`SpotlightCard`** (light-mode calibrated Academic Cobalt subtle radial border/surface glow with `IntersectionObserver` idle sleep) for `/get-started` role cards, `/explore` institute cards, and feature showcase cards.
  - **`ClickSpark`** (lightweight Canvas 2D burst) optionally on milestone completion moments (e.g., test draft finalized) respecting `prefers-reduced-motion`.
- **Technical Compatibility:** `TS-TW` components drop cleanly into React 19 + Tailwind v4 + Vite 6.
- **Performance Implications:** Using `BlurText` with `animateBy="words"` (not per-character) avoids GPU blur bottlenecks on mobile. Skipping heavy `Aurora`/`Particles` WebGL backgrounds on routes that already host R3F ensures <=1 WebGL context per page.
- **Potential Limitations:** Must respect `Commons Clause` (product integration only, no library redistribution) and light-mode contrast calibration (`SpotlightCard` defaults are dark-oriented unless tuned for `#FFFFFF`).

### 4. `motion-primitives-main` — Motion-Primitives (`E:\Edvique\ui_reference\motion-primitives-main`)
- **Important Discoveries:**
  - Copy-paste `motion/react` micro-interaction primitives (`morphing-dialog`, `morphing-popover`, `text-effect`, `text-scramble`, `text-shimmer`, `sliding-number`, `animated-number`, `border-trail`, `progressive-blur`, `image-comparison`, `magnetic`, `spotlight`, `infinite-slider`, `dock`, `tilt`).
  - **Source Gotchas Identified:** `morphing-dialog.tsx` nests a redundant `<MotionConfig>` and has mismatched `aria-labelledby` IDs; `text-scramble.tsx` leaks `setInterval` on unmount and calls `motion.create()` during render; `progressive-blur.tsx` stacks 8 `backdrop-filter` layers (expensive on mobile).
- **Components & Techniques Selected:**
  - **`SlidingNumber` / `AnimatedNumber`** (spring-interpolated `tabular-nums`) for pricing Monthly/Yearly toggles (`₹699` ↔ `₹6,999`), dashboard KPIs, and live test mark totals.
  - **`TextShimmer`** (GPU `background-clip: text` shimmer, rewritten cleanly without calling `motion.create` inside render) for active AI extraction steps in `/teacher/create-test`.
  - **`Morphing` Dialog / Tab Pill (`layoutId`)** patterns (fixing `aria-labelledby` and focus management) for workspace preview tabs, filter segues, and test preview modals.
  - **`Tilt`** (subtle 2.5deg perspective tilt, disabled on coarse pointers and `prefers-reduced-motion`) on the Landing Interactive Product Stage.
- **Technical Compatibility:** MIT license, fully compatible with `motion` (`motion/react`) + React 19 + Tailwind v4.
- **Performance Implications:** Avoided `progressive-blur` (8 stacked `backdrop-filter` passes) and `spotlight` `left/top` layout animation; selected transform/background-position/spring `MotionValue` primitives instead.
- **Potential Limitations:** All `MotionValue` listeners must respect `useReducedMotion()`.

### 5. `GSAP-master` — GSAP (`E:\Edvique\ui_reference\GSAP-master`)
- **Important Discoveries:**
  - Version **3.15.1** under GreenSock Standard "no charge" license. **All bonus plugins** (`ScrollTrigger`, `SplitText`, `Flip`, `Observer`, `Draggable`, `MorphSVGPlugin`, `DrawSVGPlugin`) are now included free for commercial apps.
  - Because `package.json` marks `"sideEffects": false`, Vite/Rollup tree-shakes plugins unless explicitly registered via `gsap.registerPlugin(...)`.
  - React StrictMode double-invocation requires wrapping timelines and `ScrollTrigger` instances in `gsap.context(() => { ... }, ref)` and returning `() => ctx.revert()`. `gsap.matchMedia()` integrates directly with `Context` for `(prefers-reduced-motion: reduce)` and responsive breakpoints.
- **Components & Techniques Selected:**
  - **GSAP + `ScrollTrigger`** with `gsap.context()` and `gsap.matchMedia()` for coordinated **Landing Page scroll choreography** (Workflow Sequence 4-step reveal & connecting progress track, plus entrance sequencing).
  - Never hide elements permanently at `opacity: 0` if scroll triggers haven't fired—use safe `from()` animations inside `gsap.matchMedia()` when reduced-motion is `no-preference`.
- **Technical Compatibility:** Zero runtime dependencies; works cleanly in React 19 + Vite 6 with explicit `gsap.registerPlugin(ScrollTrigger)`.
- **Performance Implications:** Strictly animate `transform` (`x`, `y`, `scale`) and `opacity`; clean up all triggers on route unmount.
- **Potential Limitations:** Must NOT conflict with `motion/react` on the same DOM node—keep GSAP scoped to scroll-driven Landing sections and `motion/react` scoped to UI state/micro-interactions.

### 6. `lenis-main` — Lenis (`E:\Edvique\ui_reference\lenis-main`)
- **Important Discoveries:**
  - Version **1.3.30**, MIT license, zero runtime dependencies, wraps native scroll (`wrapper.scrollTo({ behavior: 'instant' })`) so `position: sticky`, native scrollbars, and `scroll-margin-top` anchor navigation remain intact.
  - `packages/react` exposes `<ReactLenis>` and `useLenis()`. Memoizing `options` prevents effect teardown on re-renders.
  - Syncs cleanly with GSAP via `autoRaf: false`, `lenis.on('scroll', ScrollTrigger.update)`, and `gsap.ticker.add((time) => lenis.raf(time * 1000))`.
  - `respectReducedMotion: true` defaults to native 1:1 scroll under reduced-motion; `[data-lenis-prevent]` preserves nested scrollable modals/tables/drawers.
- **Components & Techniques Selected:**
  - **Scoped Lenis wrapper** enabled **exclusively on long-form Persuade / Discovery pages** (`/`, `/pricing`, `/explore`, `/@northstarlearn`, `/@teachername`), synced with GSAP `ScrollTrigger` and calling `lenis.reset()` on route transitions.
  - **Intentionally excluded** from Operate portal screens (`/teacher/*`, `/student/*`) and `/exam/attempt/123` so rapid table/form scrolling and exam navigation never experience artificial inertia.
- **Technical Compatibility:** React 19 + Vite 6 compatible; client-only instantiation inside `useEffect`.
- **Performance Implications:** Minimal CPU cost; `stopInertiaOnNavigate: true` prevents scroll bleed across SPA route changes.
- **Potential Limitations:** Nested scrollable containers inside public modals must carry `data-lenis-prevent`.

### 7. `react-three-fiber-master` — React Three Fiber (`E:\Edvique\ui_reference\react-three-fiber-master`)
- **Important Discoveries:**
  - `@react-three/fiber` **v9.8.1** (MIT) specifically requires **`react >=19 <19.4`** and **`zustand ^5`**, matching EDVIQUE's exact versions (`react@19.1.0`, `zustand@5.0.5`).
  - Supports `frameloop="demand"` + `invalidate()` (loop cancels `requestAnimationFrame` when idle), `dpr` clamping, `ErrorBoundary` + `Suspense`, and automatic recursive `dispose()` on unmount (unless `dispose={null}`).
  - Never call `setState` inside `useFrame`; mutate Three.js refs directly.
- **Components & Techniques Selected:**
  - **`HeroScene3D` (Lazy-loaded via `React.lazy` + `Suspense`):** An interactive, restrained **Academic Knowledge Polyhedron & Connected Syllabus Rings** rendered in Academic Cobalt (`#1D4ED8`), Slate (`#475569`), and subtle wireframes in the Landing Hero visual slot, running at `dpr={[1, 1.5]}` with pointer-reactive subtle tilt, `IntersectionObserver` offscreen pause, WebGL `ErrorBoundary`, and clean static SVG fallback when `prefers-reduced-motion: reduce` or WebGL is unavailable.
- **Technical Compatibility:** Direct version match with React 19.1.0 and Zustand 5.0.5. Code-split into its own async Vite chunk so initial FCP/LCP of `/` is never delayed by Three.js!
- **Performance Implications:** `three` + `@react-three/fiber` stay isolated in a lazy chunk loaded only after `/` hero mounts; `frameloop="demand"` (or paused when offscreen) preserves battery life.
- **Potential Limitations:** Heavy shader/post-processing pipelines are avoided to keep GPU usage minimal on student/teacher laptops and mobile devices.

### 8. `impeccable-main` — Impeccable (`E:\Edvique\ui_reference\impeccable-main`)
- **Important Discoveries:**
  - Full design-quality methodology built around `PRODUCT.md`, `DESIGN.md` (with Stitch YAML frontmatter + 8 sections), Surface Modes (`Persuade`, `Operate`, `Read`, `Experience`), 24 workflow commands (`init`, `shape`, `document`, `extract`, `critique`, `audit`, `polish`, `harden`, `adapt`, `optimize`), and a Rust/CDP detector with **62 built-in rules** (31 slop + 31 quality).
  - Explicitly flags overused fonts (including `Plus Jakarta Sans`, `Inter`, `Geist`, `Space Grotesk`), repetitive `kicker-above-heading`, `numbered-section-labels`, `nested-cards`, `icon-tile-stack`, `side-tab`, `gradient-text`, `content-hidden-at-rest`, `tiny-text` (<12px body / <11px UI), and modal-first-thought in `Operate` apps.
- **Principles & Practices Adopted:**
  - Author `PRODUCT.md` and `DESIGN.md` as durable EDVIQUE truth files.
  - Replace `Plus Jakarta Sans` (flagged by Impeccable) with **`Bricolage Grotesque`** paired with **`DM Sans`** + **`IBM Plex Mono`**.
  - Strip repetitive kickers/01-04 eyebrow labels from sections; remove nested bordered cards; enforce `16px` mobile input font floor (prevents iOS Safari zoom), `min-w-0` flex/grid truncation safety, `44px` touch targets, and two-layer neutral Operate chrome (`#F1F4F9` sidebar + `#FFFFFF` panels).
  - Run structured `audit` (5 dimensions /20) + `critique` (10 Nielsen heuristics /40) + `harden`/`polish` passes in Phase 6.
- **Potential Limitations:** Running the Rust binary directly requires compiling Cargo/downloading release binaries; we apply all 62 rules and rubrics deterministically via code inspection, ESLint/TS checks, and live headless browser checks.

### 9. `magic-mcp-main` — 21st.dev MCP (`E:\Edvique\ui_reference\magic-mcp-main`)
- **Important Discoveries:**
  - `@21st-dev/magic` v0.2.3 is a 217-line stdio-to-Streamable-HTTP proxy to `https://21st.dev/api/mcp`, requiring either OAuth or a `21st_sk_...` API key (`TWENTY_FIRST_API_KEY`). External network/API keys are not assumed or forced.
  - Contains 9 comprehensive workflow skills (`skills/21st-ui-reference`, `21st-ui-explore`, `21st-ui-build`, `21st-ui-review`, `21st-registry`, `21st-design-sync`, etc.).
- **Patterns & Workflow Practices Adopted:**
  - **`21st-ui-build` & `21st-design-sync`:** Use portable semantic Tailwind v4 tokens (`bg-brand/10`, `color-mix()`) rather than wrapping raw CSS vars in `hsl(var(...))`. Reuse existing primitives before introducing new wrappers.
  - **`21st-ui-explore`:** Structural exploration across layout density and navigation hierarchy (eliminating duplicate top+side nav in portals; replacing flat KPI grids with contextual live action strips).
  - **`21st-ui-review`:** Separate deterministic defects, design-system drift, a11y/interaction defects, and responsive risks during QA.
- **Technical Compatibility / Limitations:** External MCP proxy requires credentials not configured locally; therefore we adopt its architectural workflows and token portability standards without modifying MCP client configs or depending on external API calls.

### 10. `taste-index-main` — Taste Index (`E:\Edvique\ui_reference\taste-index-main`)
- **Important Discoveries:**
  - `playbook.md`, `taste-checklist.md`, and `prompts/01`–`06` provide a strict editorial art-direction and QA protocol:
    - **10-Second Test (3/3):** Visitors must immediately understand (1) what EDVIQUE is, (2) who it's for, (3) what to do next at `1440×900` without scrolling.
    - **10 Generic AI Tells (−2 pts each):** Bans filler buzzwords (`supercharge`, `unlock`, `elevate`, `seamless`, `revolutionize`), 3-column identical icon-blurb cards, purple-dark gradients, fake testimonials, and abstract 3D blobs replacing real product UI.
    - **`05-copy.md`:** Concise <=10-word headlines, outcome-oriented copy, tightened sentences.
    - **`06-review-app-flow.md`:** State-map verification across initial, loading, success, error, empty, repeat-tap, cancel/reopen, and reduced-motion states.
- **Principles Adopted:**
  - Tightened Landing hero copy (`Build better exams. Understand every student.`), immediate product UI showcase + purposeful 3D accent visible within `1440×900`, varied section rhythm, and `06-review-app-flow` state-map verification across interactive flows (`Create Test`, `Exam Room`, `Join Gate`, `Join Requests`, `Pricing`).

### 11. `347-design-inspiration-sites-main` — 347 Design Inspiration Sites (`E:\Edvique\ui_reference\347-design-inspiration-sites-main`)
- **Important Discoveries:**
  - `design-inspiration-notion.csv` contains 347 curated links (rows #1–82 galleries/flow libraries; #83–347 SaaS/tools). Because `Category` and `Group` are uniform (`Design Inspiration` / `Design`), targeted filtering by `Resource` and `Description` keywords yielded domain-matched references for EDVIQUE:
    - **SaaS Navigation & Command Speed:** `Saaspo`, `Refero`, `Nicely Done`, `Navbar Gallery` → workspace `⌘K` command menu, contextual top bar + collapsible left rail.
    - **EdTech & Cognitive Clarity:** `Learn Place`, `Jenni`, `Tiimo` → chunked stepper clarity in `Create Test`, low-noise distraction-free `Exam Room`, encouraging mastery feedback in `Student Report`.
    - **Tactile Micro-Interactions & States:** `Design Spells`, `Detail`, `60fps.design`, `404s.Design`, `Inclusive Colors` → copy-code confirmation feedback, smooth tab pills, refined 404/empty states, WCAG AA contrast verification.

---

## Dependency & Performance Plan

| Package | Version / Role | License | Performance / Bundle Strategy |
|---|---|---|---|
| `clsx`, `tailwind-merge`, `class-variance-authority` | Primitive styling & variants (`ui-main`) | MIT | Tiny (~6 KB gzip); zero runtime animation cost |
| `motion` | `motion/react` micro-interactions, `SlidingNumber`, `AnimatePresence`, `layoutId` (`motion-primitives`, `magicui`, `react-bits`) | MIT | Tree-shaken `LazyMotion` / targeted imports |
| `gsap` | `ScrollTrigger` landing choreography (`GSAP-master`) | Standard "no charge" | Lazy/landing-scoped, strict `gsap.context()` + `matchMedia()` cleanup |
| `lenis` | Smooth scroll on Persuade pages (`lenis-main`) | MIT | Zero deps; excluded from Operate portals & Exam Room |
| `three`, `@types/three`, `@react-three/fiber` | Lazy-loaded hero 3D academic polyhedron (`react-three-fiber-master`) | MIT | Async `React.lazy()` chunk + `frameloop="demand"` + SVG fallback |
| Route-level `React.lazy()` | Code-split Public, Teacher, and Student screen bundles | Built-in | Eliminates baseline `555 kB` single-bundle Vite warning |
