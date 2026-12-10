<!-- impeccable:product-schema 1 -->
# EDVIQUE — Product Truth

## Platform
Web application (React 19 + TypeScript + Vite + Tailwind CSS v4) with responsive desktop (`1280px–1440px`), tablet (`768px`), and mobile (`360px–390px`) layouts. UI-first interactive client prototype with local Zustand persistence (`edvique-ui-demo-v1`) and clearly labelled simulated workflows.

## Users
- **Teachers & Coaching Institutes:** Independent educators, tutors, and coaching academy administrators who author assessments, manage an institute identity, approve student membership, host live examinations, and inspect authorized class/student reports.
- **Students:** School and competitive-exam learners who discover institutes, follow updates, join batches, attempt calm distraction-free exams, and review strictly private question-level diagnostics.
- **Public Visitors:** Prospective teachers, students, and parents exploring public Institute/Teacher profiles, sample test previews, and launch pricing without signing in.

## Product Purpose
Unify assessment authoring (**Create**), educational community discovery (**Connect**), live examination hosting (**Conduct**), and privacy-respecting performance diagnostics (**Analyze**) inside one coherent academic workspace.

## Positioning
An all-in-one AI examination, live testing, and education community platform built for clarity, assessment integrity, and student privacy—distinct from generic quiz makers and noisy social chat apps.

## Operating Context
- Public marketing and discovery pages operate in **Persuade** mode (clear value within 10 seconds, product-led interactive showcase, calm academic authority).
- Authenticated Teacher and Student portals operate in **Operate** mode (fast task execution, zero decorative delay, keyboard efficiency, clear empty/loading/error states).
- The Examination Room (`/exam/attempt/123`) operates in **Distraction-Free Focus** mode (no portal sidebar, no social noise, steady timer visibility, explicit submit confirmation).

## Capabilities and Constraints
- **All 32 routes preserved:** 7 Public & Entry, 13 Teacher Portal (`group-detail` in Teacher Portal group with `shared` role), 4 Shared Discovery & Community, 8 Student Portal.
- **Strict Role & Privacy Boundaries:** Only Teachers create/manage Institutes and access class/student drill-down reports; Students cannot create Institutes or view peer answers/mistakes; Following and Institute membership (`Request to Join`) remain visually and functionally separate; 1-to-1 private messaging and invasive webcam/mic proctoring are intentionally excluded.
- **Honest Prototype Boundaries:** No fake backend processing, fabricated metrics, or unverified badges. Simulation toggles (extraction retry, join eligibility rules, prototype timer, demo CSV/HTML export) remain transparent.

## Accessibility & Inclusion
- WCAG AA contrast (`>= 4.5:1` body, `>= 3:1` large text), semantic landmarks, full keyboard navigation (`Tab`, `Escape`, `ArrowLeft`/`ArrowRight`, `⌘K`, `⌘B`), `tabular-nums` for timers/scores/INR currency, `>= 44px` mobile touch targets, `16px` mobile input floor, and full `prefers-reduced-motion` support.
