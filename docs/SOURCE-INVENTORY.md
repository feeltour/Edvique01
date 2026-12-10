# EDVIQUE — Source Asset Inventory

> Phase 1.1 & 1.2 Verification Audit · All source assets verified read-only and unmodified.

## 1. Root Workspace Discovery

Actual workspace contents verified prior to implementation:

- `/edvique-context.md` (40,700 bytes, 1,174 lines) — Consolidated product brief, 2 roles (Teacher, Student) + Public visitor state, 4 pillars (CREATE, CONNECT, CONDUCT, ANALYZE), 11 functional modules, privacy boundaries, and 17 unresolved implementation decisions.
- `/EDVIQUE-Standalone-Website-Prototype-v2.html` (98,470 bytes, 350 lines) — Interactive standalone prototype defining the exact 32-screen `screens` registry, `pricingPlans` data (`₹299/₹2,999`, `₹699/₹6,999`, `₹1,999/₹19,999`), global navigation states (`public`, `teacher`, `student`), logo/logout session rules, and prototype demo actions.
- `/Reference/deep_website_screenshots/` — 10 reference website directories containing **80 original PNG screenshots** (8 per website), including **10 mandatory Hero Section screenshots**.
- `/design_dna_10_websites/` — **10 independent JSON design-DNA files** (`01_Mobbin_dna.json` through `10_EZ_Agent_hireEZ_dna.json`). Note: the actual files live directly inside `/design_dna_10_websites/` rather than in nested per-site subfolders.
- Previous 32-screen JPG contact sheet: **Not present** in workspace; per Phase 1.5, the clean light interface benchmark described in the prompt and the 80 reference screenshots + 10 DNA JSONs serve as the visual basis.

## 2. Visual Reference Library Verification (80 / 80 Verified)

| # | Directory | Count | Mandatory Hero Screenshot | Other 7 Screenshots |
|---|---|---:|---|---|
| 01 | `Reference/deep_website_screenshots/01_Mobbin/` | 8 | `Mobbin Hero Section.png` | `Mobbin Landing Page.png`, `Mobbin Features - Explore Finance+.png`, `Mobbin Features - Open Mobbin.png`, `Mobbin Pricing.png`, `Mobbin Resources - Customers.png`, `Mobbin Resources.png`, `Mobbin Support - Help center.png` |
| 02 | `Reference/deep_website_screenshots/02_Discord/` | 8 | `Discord Hero Section.png` | `Discord Landing Page.png`, `Discord Features - Featured1 of 7.png`, `Discord Resources.png`, `Discord Solutions - Community2 of 7.png`, `Discord Support - Quests FAQ 3 of 3.png`, `Discord Support.png`, `Discord Templates - Safety Library 2 of 10.png` |
| 03 | `Reference/deep_website_screenshots/03_Apple/` | 8 | `Apple Hero Section.png` | `Apple Landing Page.png`, `Apple Features - eligible product.png`, `Apple Features.png`, `Apple Resources - Learn more.png`, `Apple Solutions.png`, `Apple Support - Shopping Help.png`, `Apple Support.png` |
| 04 | `Reference/deep_website_screenshots/04_Presentations_AI/` | 8 | `Presentations AI Hero Section.png` | `Presentations AI Landing Page.png`, `Presentations AI Features - Why Us.png`, `Presentations AI Pricing.png`, `Presentations AI Resources - Our Story.png`, `Presentations AI Solutions - How it works.png`, `Presentations AI Support - FAQs.png`, `Presentations AI Templates - Presentation Templates.png` |
| 05 | `Reference/deep_website_screenshots/05_Spline/` | 8 | `Spline Hero Section.png` | `Spline Landing Page.png`, `Spline Pricing.png`, `Spline Resources - Customers.png`, `Spline Resources - Read the setup guide.png`, `Spline Solutions - Enterprise.png`, `Spline Support - Docs.png`, `Spline Templates - See the showcase.png` |
| 06 | `Reference/deep_website_screenshots/06_Notion/` | 8 | `Notion Hero Section.png` | `Notion Landing Page.png`, `Notion Features - Product.png`, `Notion Pricing.png`, `Notion Resources - Customer stories.png`, `Notion Solutions - Enterprise.png`, `Notion Support - Help Center.png`, `Notion Templates.png` |
| 07 | `Reference/deep_website_screenshots/07_Stripe/` | 8 | `Stripe Hero Section.png` | `Stripe Landing Page.png`, `Stripe Features.png`, `Stripe Pricing.png`, `Stripe Resources - Read the story.png`, `Stripe Resources.png`, `Stripe Solutions - Stripe for enterprises.png`, `Stripe Support - View developer docs.png` |
| 08 | `Reference/deep_website_screenshots/08_Circle/` | 8 | `Circle Hero Section.png` | `Circle Landing Page.png`, `Circle Features - Discover.png`, `Circle Pricing.png`, `Circle Resources - Circle Academy.png`, `Circle Solutions - Start free trial.png`, `Circle Support - Comprehensive support.png`, `Circle Templates - AI prompt library.png` |
| 09 | `Reference/deep_website_screenshots/09_Pitch/` | 8 | `Pitch Hero Section.png` | `Pitch Landing Page.png`, `Pitch Features - Product.png`, `Pitch Pricing.png`, `Pitch Resources.png`, `Pitch Solutions - Agentic workflows.png`, `Pitch Support - Help center.png`, `Pitch Templates.png` |
| 10 | `Reference/deep_website_screenshots/10_EZ_Agent/` | 8 | `EZ Agent Hero Section.png` | `EZ Agent Landing Page.png`, `EZ Agent Features - Book a demo.png`, `EZ Agent Features - See the platform.png`, `EZ Agent Pricing.png`, `EZ Agent Resources.png`, `EZ Agent Solutions.png`, `EZ Agent Support - Help center.png` |

**Observations during verification:**
- All 80 screenshots are readable PNG files (0 missing, 0 corrupted).
- `Circle Solutions - Start free trial.png` captures a Cloudflare human-verification interstitial screen (classified as Skip).
- `EZ Agent Solutions.png` captures a blank pale cream screen prior to lazy-load hydration (classified as Skip).

## 3. Design DNA JSON Verification (10 / 10 Verified)

1. `/design_dna_10_websites/01_Mobbin_dna.json` (150 lines)
2. `/design_dna_10_websites/02_Discord_dna.json` (67 lines)
3. `/design_dna_10_websites/03_Apple_dna.json` (63 lines)
4. `/design_dna_10_websites/04_Presentations_AI_dna.json` (353 lines)
5. `/design_dna_10_websites/05_Spline_dna.json` (270 lines)
6. `/design_dna_10_websites/06_Notion_dna.json` (243 lines)
7. `/design_dna_10_websites/07_Stripe_dna.json` (314 lines)
8. `/design_dna_10_websites/08_Circle_dna.json` (291 lines)
9. `/design_dna_10_websites/09_Pitch_dna.json` (299 lines)
10. `/design_dna_10_websites/10_EZ_Agent_hireEZ_dna.json` (76 lines)

## 4. V2 HTML Prototype Registry Verification

Verified exact match against the 32 registered screens in `EDVIQUE-Standalone-Website-Prototype-v2.html`:
- **Public & Entry**: 7 screens (`landing`, `pricing`, `choose-role`, `teacher-login`, `student-login`, `teacher-signup`, `student-signup`)
- **Teacher Portal**: 13 screens (`institute-setup`, `teacher-home`, `create-test`, `test-review`, `test-export`, `host-setup`, `host-live`, `teacher-community`, `group-detail` [`role: shared`], `join-requests`, `teacher-reports`, `teacher-report-detail`, `institute-manage`)
- **Shared Discovery & Community**: 4 screens (`explore`, `institute-public`, `teacher-public`, `notifications`)
- **Student Portal**: 8 screens (`student-home`, `student-community`, `student-tests`, `join-exam`, `exam-room`, `student-report`, `leaderboard`, `student-profile`)
- **Total**: **32 screens** (0 discrepancies with master prompt).
