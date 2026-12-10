# EDVIQUE — Unified Design Direction ("Academic Clarity")

One coherent visual system designed specifically for an education, examination, community, and analytics platform—never ten themes stitched together.

## 1. Color Token System (60-30-10 Discipline)

| Token | HEX | Role | Budget |
|---|---|---|---|
| `--edv-canvas` | `#FFFFFF` | Primary page canvas, cards, examination paper, modals | 60% Neutral |
| `--edv-canvas-subtle` | `#F7F8FA` | Workspace backdrop, exam-room calm surface, alternate editorial bands | 60% Neutral |
| `--edv-surface-muted` | `#F1F4F8` | Table headers, segmented filter tracks, subtle hover surfaces | 30% Structural |
| `--edv-border` | `#E2E7EF` | Primary 1px hairline border for cards, sidebars, and tables | 30% Structural |
| `--edv-border-strong` | `#CBD5E1` | Input borders, interactive outlines, divider emphasis | 30% Structural |
| `--edv-ink-primary` | `#0F172A` | Primary headings, body emphasis, wordmark, table values (17.9:1 on white) | 30% Structural |
| `--edv-ink-secondary` | `#475569` | Body paragraphs, subtitles, secondary labels (7.6:1 on white) | 30% Structural |
| `--edv-ink-muted` | `#64748B` | Quiet metadata, timestamps, helper text, axis labels (4.8:1 on white) | 30% Structural |
| `--edv-brand` | `#1D4ED8` | Academic Cobalt — primary CTAs, active nav accent, selected exam answers (6.7:1 with white) | 10% Accent |
| `--edv-brand-hover` | `#1E40AF` | Primary CTA hover / active press state | 10% Accent |
| `--edv-brand-soft` | `#EFF6FF` | Active navigation tint, selected option backdrop, featured plan tint | 10% Accent |
| `--edv-brand-border` | `#BFDBFE` | Selected state outline and focus halo | 10% Accent |

### Semantic Status Tokens (Always paired with explicit Icon + Text Label)
- **Success (Correct / Submitted / Accepted)**: Ink `#15803D`, Surface `#F0FDF4`, Border `#BBF7D0`
- **Warning (Pending / Marked for Review / Late Entry)**: Ink `#B45309`, Surface `#FFFBEB`, Border `#FDE68A`
- **Danger (Incorrect / Rejected / Access Denied)**: Ink `#B91C1C`, Surface `#FEF2F2`, Border `#FECACA`
- **Info (Scheduled / In Progress / Provisional)**: Ink `#0369A1`, Surface `#F0F9FF`, Border `#BAE6FD`

- **Reference:** `07_Stripe_dna.json` (`surface_light_tinted: #F6F9FC`, `dark_band_primary: #0A2540`, `border_light_hairline: #E2E8F0`) + `04_Presentations_AI_dna.json` (`brand_primary: #2546F6`).
- **Observed lesson:** Pairing crisp white cards with a cool ice-gray workspace field, deep slate-navy ink, and one restrained cobalt blue creates immediate institutional trust and examination clarity.
- **EDVIQUE adaptation:** Applied uniformly across all 32 screens (`landing`, Teacher Portal, Shared Discovery, Student Portal, `exam-room`).
- **Do not copy:** Stripe's blurple (`#635BFF`) or glowing mesh ribbons; Presentations.AI's dark fluted curtain bands.

## 2. Typography System (2 + 1 Font Rule)

- **Display & Headings:** `Plus Jakarta Sans` (Weights 600, 700; tight tracking `-0.025em`; `text-wrap: balance`)
- **UI & Body Prose:** `DM Sans` (Weights 400, 500, 600; 15px–16px body, line-height 1.55–1.6)
- **Data, Timers, Marks & Session IDs:** `IBM Plex Mono` (`font-variant-numeric: tabular-nums`)

| Scale Token | Size | Weight | Line Height | Usage |
|---|---|---|---|---|
| Hero H1 | `clamp(2.25rem, 4vw, 3.5rem)` (36–56px) | 700 | 1.08 | `landing` hero |
| Page H1 | `28px–34px` | 700 | 1.15 | `pricing`, `explore`, `choose-role` |
| Workspace H1 | `22px–24px` | 700 | 1.25 | Portal top headers (`teacher-home`, `student-home`, etc.) |
| Section H2 | `18px–22px` | 600 | 1.3 | Major page sections, report cards |
| Card H3 | `15px–16px` | 600 | 1.35 | Panel titles, institute cards, questions |
| Body | `14px–15px` | 400 | 1.55 | Prose, instructions, feed posts |
| Quiet Metadata | `12px–13px` | 400–500 | 1.4 | Unboxed inline metadata separated by `·` |

- **Reference:** `01_Mobbin_dna.json` (`typography.scale.hero_h1`) + `06_Notion_dna.json` (`body_standard`).
- **Observed lesson:** Tight display tracking paired with generous body line-height and tabular figures keeps both marketing narratives and dense student/teacher tables calm and scannable.
- **EDVIQUE adaptation:** Replaces V2's flat Inter wireframe scale with an expressive academic sans hierarchy (`Plus Jakarta Sans` + `DM Sans` + `IBM Plex Mono`).
- **Do not copy:** Discord's all-caps heavy gaming headlines or Pitch's 180px watermark typography.

## 3. Layout, Density & Component Rules

- **Max widths:** Marketing & Pricing `1200px` centered; Auth cards `440px` (`choose-role` `760px`); Authenticated Workspaces full-width responsive shell with `240px` left sidebar on desktop (`>=1024px`), collapsible drawer on tablet (`768–1023px`), and compact top bar + accessible bottom navigation + More drawer on mobile (`<768px`).
- **Single-Elevation Depth:** Crisp `1px solid #E2E7EF` hairline borders on flat `#FFFFFF` cards over `#F7F8FA` workspace canvas. No nested cards-within-cards; separate internal groups with hairline dividers and whitespace (`16px–24px`).
- **Radii:** Buttons & inputs `8px`; cards & panels `12px`; featured hero frame `16px`; avatars `50%` (users) / `10px` (institutes).
- **Zero-Pill Metadata Discipline:** Static metadata (counts, dates, subjects, handles, read times) renders as clean unboxed typography separated by `·`. Interactive filters use clean segmented button bars. Status labels pair an explicit Lucide icon with text.
- **Iconography:** Strictly `lucide-react` at `1.75px` stroke width; zero emoji icons in UI chrome or leaderboards.
- **Charts & Analytics:** Custom accessible SVG bar/progress/distribution visualizations (plus structured tabular summaries) using Academic Cobalt `#1D4ED8`, Slate `#64748B`, Emerald `#15803D`, and Amber `#B45309`, with explicit axis values, legends, and tabular numerals.

- **Reference:** `07_Stripe_dna.json` (`borders_radii_shadows_and_blur`) + `08_Circle_dna.json` (`Circle Features - Discover.png`).
- **Observed lesson:** 1px borders with flat elevation and 8–12px radii feel composed and trustworthy without SaaS shadow bloat.
- **EDVIQUE adaptation:** Applied to all workspace panels, `explore` institute cards, `pricing` cards, and `teacher-reports` tables.
- **Do not copy:** Thick left accent bars (`border-l-4`), pulsing status dots, glassmorphic dark cards, or multi-gradient card backgrounds.

## 4. Interaction, Accessibility & Responsive Standards

- **States:** Every interactive element provides visible `hover`, `active`, `focus-visible` (2px `#1D4ED8` ring with 2px offset), `disabled`, `loading`, `empty`, `error`, and `success` states.
- **Forms:** Persistent `<label htmlFor>` on every control; inline validation messages with `aria-invalid` and `aria-describedby`; password visibility toggles on all auth forms.
- **Modals & Drawers:** Focusable close buttons, backdrop dismissal, and `Escape` key closing.
- **Motion:** `150ms–200ms` transitions on `opacity`/`transform`/`colors` only, honoring `@media (prefers-reduced-motion: reduce)`.
- **Touch targets:** Minimum `40px` desktop, `44px` mobile; zero horizontal page overflow across `1440px`, `1280px`, `768px`, `390px`, and `360px`.
