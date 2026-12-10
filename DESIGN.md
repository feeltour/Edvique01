---
name: EDVIQUE Academic Clarity 2.0
version: "2.0"
colors:
  canvas: "#FFFFFF"
  subtle: "#F6F8FB"
  rail: "#F1F4F9"
  ink: "#0B1324"
  secondary: "#42526B"
  muted: "#64748B"
  brand: "#1D4ED8"
  brandHover: "#1E40AF"
typography:
  display: "Bricolage Grotesque"
  sans: "DM Sans"
  mono: "IBM Plex Mono"
rounded:
  control: "8px"
  card: "12px"
  stage: "16px"
spacing:
  base: "4px"
  sectionDesktop: "96px"
  panelPadding: "20px"
components:
  - Button
  - Card
  - StatTile
  - StatusLabel
  - Tabs
  - Modal
  - CommandMenu
  - NoticeBanner
---

# EDVIQUE Design System ("Academic Clarity 2.0")

## 1. Overview & Creative North Star
**Academic Precision meets Editorial Calm.** EDVIQUE looks like a finely printed scholarly workbench paired with modern institutional software—crisp hairline geometry, deep ink-navy typography, restrained Academic Cobalt accents, and purposeful motion that clarifies state transitions without ever slowing down teachers or distracting students during exams.

## 2. Colors (60-30-10 Discipline)
- **60% Neutral Canvas:** `#FFFFFF` primary cards, paper surfaces, and modals; `#F6F8FB` cool workspace backdrop; `#F1F4F9` second-layer rail for sidebars and segmented tracks.
- **30% Structural Ink & Borders:** `#0B1324` primary ink, `#42526B` secondary prose, `#64748B` quiet metadata (>=4.7:1 contrast on white), `#E3E8F0` primary 1px hairlines, `#CBD5E1` interactive input outlines.
- **10% Brand & Semantic Accents:** `#1D4ED8` Academic Cobalt primary action & active indicator (`#1E40AF` hover, `#EFF6FF` soft tint, `#BFDBFE` active border). Status tokens (Emerald `#15803D`, Amber `#B45309`, Crimson `#B91C1C`, Sky `#0369A1`) always pair color with an icon and explicit text label.

## 3. Typography
- **Display (`Bricolage Grotesque`):** Weights 600–800, tight tracking (`-0.025em` to `-0.03em`), `text-wrap: balance`. Fluid `clamp()` strictly on Persuade hero/marketing titles; fixed `rem` scale (`1.125–1.2` ratio) inside Operate workspaces.
- **UI & Prose (`DM Sans`):** 14px–16px (`16px` minimum on mobile inputs to prevent iOS Safari zoom), `text-wrap: pretty`, comfortable `1.55` leading.
- **Data & Codes (`IBM Plex Mono`):** `font-variant-numeric: tabular-nums` on all timers, scores, ranks, INR prices, and session codes (`EDV-7K4P2`).

## 4. Layout, Elevation & Shapes
- **Single-Elevation Rule:** Declare elevation once per surface—either background contrast (`#FFFFFF` panel on `#F6F8FB`), a crisp `1px` hairline border, or a directional soft shadow on popovers/stage frames. Never nest bordered cards inside bordered cards.
- **Navigation Architecture:** Public pages use the top navigation bar; authenticated portals (`Teacher` & `Student`) move primary destinations exclusively to the collapsible left rail (`⌘B`) and convert the top bar into a clean contextual utility strip (`⌘K` Command Palette, quick action, notifications, account).

## 5. Motion Principles
- **Operate (`150–220ms` cubic-out `cubic-bezier(0.16, 1, 0.3, 1)`):** Immediate tab indicator slides (`layoutId`), spring `SlidingNumber` counters, modal scale/fade, and shimmer feedback on active AI pipeline steps.
- **Persuade:** Smooth Lenis scroll + GSAP `ScrollTrigger` workflow orchestration + Magic UI `AnimatedBeam` & `BorderBeam` + lazy-loaded R3F 3D academic polyhedron (`frameloop="demand"`).
- **Reduced Motion:** Global CSS + `MotionConfig reducedMotion="user"` + GSAP `matchMedia()` + Lenis `respectReducedMotion: true` + static SVG 3D fallback.

## 6. Do's and Don'ts
- **Do:** Keep all content visible at rest, pair every status color with text + icon, keep mobile tap targets >= 44px, and test all 32 routes at desktop and 390px mobile.
- **Don't:** Repeat kicker eyebrows above every section heading, stack 3 identical icon-blurb cards, use purple-blue AI gradients, add `border-l-4` side tabs, or introduce Lenis inertia inside the Exam Room or Operate dashboards.
