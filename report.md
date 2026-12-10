# EDVIQUE — Complete Current UI Structure, Element Count, Flow Map & Improvement Report

> **Scope:** Generated strictly from the currently implemented React + TypeScript UI under `src/` (`src/App.tsx`, `src/data/screenRegistry.ts`, `src/components/layout/`, `src/components/ui/CommandMenu.tsx`, and `src/screens/`). No external reference files or prototypes were used.

---

## 1. Executive Summary & Total Counts

| Metric | Count | Notes |
|---|---:|---|
| **Total Defined Screens** | **32** | Registered in `src/data/screenRegistry.ts` and `src/App.tsx` |
| **Fallback / Error Routes** | **1** | `NotFoundPage` (`*` → 404 Screen not found) |
| **Total Route Entries** | **33** | 32 screens + 1 wildcard 404 route |
| **Portal / Screen Groups** | **4** | Public & Entry (7), Teacher Portal (13), Shared Discovery & Community (4), Student Portal (8) |
| **`WorkspaceShell` Screens** | **21** | 13 Teacher + 7 Student + 1 Shared (`NotificationsPage`) |
| **`<section>` Elements (Screen JSX)** | **54** | Explicit `<section>` blocks across all 13 screen files |
| **`<h1>` Headings (Screen JSX + Shell)** | **32** | Includes `BlurText as="h1"` on Landing and `WorkspaceShell` page `<h1>` |
| **`<h2>` Headings (Screen JSX)** | **61** | Major section headings across all screens |
| **`<h3>` Headings (Screen JSX)** | **15** | Sub-section / card / post headings |
| **`<p>` Paragraphs (Screen JSX + Shell)** | **236+** | Includes explicit `<p>` tags and `WorkspaceShell` subtitles |
| **`<button>` / `<Button>` Elements** | **122** | Interactive triggers, tabs, modal actions, and link-wrapped buttons |
| **`<Link>` Elements (Screen JSX)** | **92** | Internal React Router `<Link>` navigations inside screen bodies |

### Breakdown by Screen Group

| Group | Screens | Routes |
|---|---:|---|
| **1. Public & Entry** | 7 | `/`, `/pricing`, `/get-started`, `/teacher/login`, `/student/login`, `/teacher/signup`, `/student/signup` |
| **2. Teacher Portal** | 13 | `/teacher/create-institute`, `/teacher/home`, `/teacher/create-test`, `/teacher/create-test/review`, `/teacher/test/finalize`, `/teacher/host/create`, `/teacher/host/session/123`, `/teacher/community`, `/groups/class10-math`, `/teacher/students/requests`, `/teacher/reports`, `/teacher/reports/student-a`, `/teacher/institute` |
| **3. Shared Discovery & Community** | 4 | `/explore`, `/@northstarlearn`, `/@teachername`, `/notifications` |
| **4. Student Portal** | 8 | `/student/home`, `/student/community`, `/student/tests`, `/join/EDV-7K4P2`, `/exam/attempt/123`, `/student/reports/123`, `/student/leaderboard`, `/student/profile` |

---

## 2. Global Navigation Chrome (Always-On Architecture)

Before diving into individual screens, three global shells control navigation across the entire app:

### A. `GlobalHeader` (`src/components/layout/GlobalHeader.tsx`)
Rendered on **31 of 32 screens** (hidden only on `/exam/attempt/123` `ExamRoomPage` for distraction-free testing).
- **Left:** Brand logo `EDVIQUE` → routes to `/` (public), `/teacher/home` (teacher), or `/student/home` (student). On portal routes, shows breadcrumb: `Teacher Portal / <Screen Title>` or `Student Portal / <Screen Title>`.
- **Center (Public / Auth / Discovery):** 4 primary links: `Explore` (`/explore`), `Pricing` (`/pricing`), `For Teachers` (`/teacher/login`), `For Students` (`/student/login`).
- **Center (Portal Routes):** Search trigger button (`Search screens, institutes, or quick actions... ⌘K`) opening `CommandMenu`.
- **Right (Logged Out):** `Quick jump ⌘K` button, `Log in` (`/get-started`), `Get started` (`/get-started`).
- **Right (Logged In / Portal):** `Open Teacher/Student Workspace` (if on public route), `Notifications` bell (`/notifications` with unread badge), `Institute` (`/teacher/institute`) or `Profile` (`/student/profile`), and `Log out` button (clears demo session → `/`).
- **Mobile Drawer:** Collapsible menu with all public links + contextual workspace links.

### B. `WorkspaceShell` (`src/components/layout/WorkspaceShell.tsx`)
Wraps **21 portal screens** with a collapsible desktop sidebar (`⌘B`), page header (`<h1>` title, `<p>` subtitle, `actions` slot), and mobile bottom bar (4 primary tabs + `More` sheet).
- **Teacher Sidebar (9 links in 4 groups):**
  - *Overview:* `Home` (`/teacher/home`), `Explore` (`/explore`)
  - *Assessments:* `Create Test` (`/teacher/create-test`), `Host Exam` (`/teacher/host/create`)
  - *Community:* `Community` (`/teacher/community`), `Join Requests` (`/teacher/students/requests`)
  - *Insights & Setup:* `Reports` (`/teacher/reports`), `Notifications` (`/notifications`), `Institute` (`/teacher/institute`)
- **Student Sidebar (8 links in 5 groups):**
  - *Overview:* `Home` (`/student/home`), `Explore` (`/explore`)
  - *Assessments:* `My Tests` (`/student/tests`)
  - *Community:* `Community` (`/student/community`)
  - *Insights:* `Leaderboard` (`/student/leaderboard`), `My Reports` (`/student/reports/123`)
  - *Account:* `Notifications` (`/notifications`), `Profile` (`/student/profile`)

### C. `PublicFooter` (`src/components/layout/PublicFooter.tsx`)
Rendered on `LandingPage` (`/`) and `PricingPage` (`/pricing`).
- **Columns:** Brand summary (`Create · Connect · Conduct · Analyze`), `Platform` (`<h3>` + 4 links: `/explore`, `/pricing`, `/@northstarlearn`, `/@teachername`), `Portals` (`<h3>` + 4 links: `/get-started`, `/teacher/login`, `/student/login`, `/join/EDV-7K4P2`), plus 2 prototype disclaimer `<p>` tags.

### D. `CommandMenu` (`src/components/ui/CommandMenu.tsx`)
Global `⌘K` / `Ctrl+K` modal allowing instant jump to Quick Workflows, seeded Institutes, and all 32 screens in `SCREEN_REGISTRY`.

---

## 3. Complete Mind Map & End-to-End Flow Tree

```mermaid
flowchart TD
  Start(["/ Landing Page"]) -->|"Explore Institutes"| Explore["/explore Explore"]
  Start -->|"Compare all plans"| Pricing["/pricing Plans & Pricing"]
  Start -->|"Get started / Log in"| Role["/get-started Choose Role"]
  Start -->|"Continue as Teacher"| TLogin["/teacher/login Teacher Login"]
  Start -->|"Continue as Student"| SLogin["/student/login Student Login"]
  Start -->|"Create Teacher Account"| TSignup["/teacher/signup Teacher Signup"]
  Start -->|"Create Student Account"| SSignup["/student/signup Student Signup"]

  Pricing -->|"Start 5-day free trial"| TSignup
  Role -->|"Teacher"| TSignup
  Role -->|"Teacher Login"| TLogin
  Role -->|"Student"| SSignup
  Role -->|"Student Login"| SLogin
  Role -->|"Browse Explore"| Explore

  TSignup -->|"Step 2"| InstSetup["/teacher/create-institute Institute Setup"]
  InstSetup -->|"Save / Skip"| THome["/teacher/home Teacher Home"]
  TLogin -->|"Sign in"| THome

  SSignup -->|"Create Account"| SHome["/student/home Student Home"]
  SLogin -->|"Sign in"| SHome

  %% Teacher Core Flows
  THome -->|"Create Test"| CreateTest["/teacher/create-test Create Test"]
  CreateTest -->|"Generate / Open Draft"| TestReview["/teacher/create-test/review Test Review"]
  TestReview -->|"Proceed to Finalize"| TestExport["/teacher/test/finalize Personalize & Export"]
  TestExport -->|"Host as Live Test"| HostSetup["/teacher/host/create Host Setup"]
  TestExport -->|"Publish to Community"| TComm["/teacher/community Teacher Community"]

  THome -->|"Host Live Test"| HostSetup
  HostSetup -->|"Publish Session"| HostLive["/teacher/host/session/123 Live Session Monitor"]
  HostLive -->|"Preview student join"| JoinExam["/join/EDV-7K4P2 Join Exam"]
  HostLive -->|"View Reports"| TReports["/teacher/reports Teacher Reports"]

  THome -->|"Publish Update"| TComm
  TComm -->|"Open Group"| GroupDetail["/groups/class10-math Batch Group Space"]
  TComm -->|"Review Join Requests"| JoinReq["/teacher/students/requests Join Requests"]
  THome -->|"Pending Requests"| JoinReq
  THome -->|"View Reports"| TReports
  TReports -->|"View detail / Inspect"| TReportDetail["/teacher/reports/student-a Student Report Detail"]
  JoinReq -->|"Institute Overview"| InstManage["/teacher/institute Institute Manage"]
  InstManage -->|"View Public Page"| InstPublic["/@northstarlearn Public Institute"]

  %% Shared Discovery Flows
  Explore -->|"View Institute"| InstPublic
  Explore -->|"View Teacher"| TeacherPublic["/@teachername Public Teacher"]
  TeacherPublic -->|"View Institute"| InstPublic
  InstPublic -->|"View teacher"| TeacherPublic
  InstPublic -->|"Open Scheduled Session / Join"| JoinExam
  Notif["/notifications Notifications"] -->|"Open item.targetRoute"| THome
  Notif -->|"Open item.targetRoute"| SHome

  %% Student Core Flows
  SHome -->|"Join Live Test"| JoinExam
  SHome -->|"View all tests"| STests["/student/tests My Tests"]
  STests -->|"Join by Code / Open"| JoinExam
  JoinExam -->|"Enter Examination Room"| ExamRoom["/exam/attempt/123 Exam Room"]
  ExamRoom -->|"Confirm & Submit Test"| SReport["/student/reports/123 Private Student Report"]
  SHome -->|"Open Latest Report"| SReport
  SReport -->|"View Leaderboard"| Leaderboard["/student/leaderboard Leaderboard"]
  SHome -->|"Open Community Feed"| SComm["/student/community Student Community"]
  SComm -->|"Class 10 Group"| GroupDetail
  SHome -->|"Profile (Sidebar/Header)"| SProfile["/student/profile Student Profile"]
  SProfile -->|"Open History Report"| SReport
```

---

## 4. Detailed Screen-by-Screen Structural Audit (All 32 Screens)

### Group 1: Public & Entry (7 Screens)

#### 1. `/` — Public Landing Page (`LandingPage.tsx`)
- **Sections (8 `<section>` blocks):**
  1. **Hero Section:**
     - `<h1>` (`BlurText`): *"Build better exams. Understand every student."*
     - `<p>`: Platform value proposition for teachers, coaching institutes, and students.
     - **CTAs (3 `<Link>`):** `Continue as Teacher` (`/teacher/login`), `Continue as Student` (`/student/login`), `Explore Institutes` (`/explore`).
     - **3D Centerpiece:** `HeroScene3D` + caption (`Create · Connect · Conduct · Analyze` | `4 Pillars`).
     - **Sub-section — Interactive Workspace Preview (`TiltStage`):** 3 `SegmentedTabs` (`Test Creator`, `Live Session`, `Analytics`) switching 3 `<h2>` sub-views:
       - *Test Creator:* `<h2>` *"Turn chapter notes into topic-mapped exams"*, sample MCQ with 2 interactive option buttons (`A. A fixed constant`, `B. A symbol representing a varying value`), `<Link>` `Open creator workspace →` (`/teacher/create-test`).
       - *Live Session:* `<h2>` *"Schedule and monitor examinations with clear rules"*, 2 KPI cards (`Joined: 86`, `Submitted: 32`), 3-row participant table.
       - *Analytics:* `<h2>` *"Topic clarity for students, full class visibility for teachers"*, 3 topic bars (`Statistics 95%`, `Geometry 68%`, `Algebra 44%`).
  2. **Connected Ecosystem Flow (`AnimatedBeam`):**
     - `<h2>`: *"One source paper powers papers, live sessions, and diagnostics"*
     - 5 visual nodes: `Study Material Input` → `EDVIQUE Engine` → `Branded HTML / PDF Paper`, `Live Exam Room (EDV-7K4P2)`, `Private Student Reports`.
  3. **Four Integrated Pillars (Bento Grid):**
     - `<h2>`: *"Four integrated pillars for connected assessments"*
     - 4 `SpotlightCard` sub-sections (`<h3>` each):
       - `CREATE`: *"AI-assisted test creation with explicit teacher control"* → `<Link>` `Try Test Creator →` (`/teacher/create-test`)
       - `CONNECT`: *"Digital institute pages and focused batches"* → `<Link>` `Sample Institute →` (`/@northstarlearn`)
       - `CONDUCT`: *"Scheduled and live examination hosting"* → `<Link>` `Test Exam Gate →` (`/join/EDV-7K4P2`)
       - `ANALYZE`: *"Private student diagnostics & authorized class insights"* → `<Link>` `Inspect Sample Report →` (`/student/reports/123`)
  4. **Workflow Sequence (GSAP ScrollTrigger):**
     - `<h2>`: *"From study material to actionable academic insight"* + `<Link>` `Choose your role →` (`/get-started`)
     - 4 ordered step cards (`<h3>`): `Step 1 · Create` (*Extract & structure*), `Step 2 · Publish` (*Export or schedule*), `Step 3 · Attempt` (*Distraction-free exam*), `Step 4 · Analyze` (*Private clarity*).
  5. **Role Value Split (Teachers vs Students):**
     - 2 `SpotlightCard` panels (`<h2>` each):
       - *For Teachers & Coaching Institutes* → `<Link>` `Create Teacher Account` (`/teacher/signup`), `Teacher Login` (`/teacher/login`)
       - *For Students* → `<Link>` `Create Student Account` (`/student/signup`), `Student Login` (`/student/login`)
  6. **Pricing Preview:**
     - `<h2>`: *"Plans that scale with your teaching"* + `<Link>` `Compare all plans` (`/pricing`)
     - 3 plan `<article>` cards (`<h3>`: `Starter`, `Plus`, `Pro`) → each has `<Link>` `Start 5-day free trial` (`/teacher/signup`).
  7. **Featured Institutes Discovery Preview:**
     - `<h2>`: *"Discover education communities"* + `<Link>` `Open Explore →` (`/explore`)
     - 3 institute cards (`<h3>` institute names) → `<Link>` `View profile →` (`/@northstarlearn`).
  8. **Final CTA Band:**
     - `<h2>`: *"Build better assessments. Learn from every attempt."*
     - `<Link>`s: `Create Teacher Account` (`/teacher/signup`), `Create Student Account` (`/student/signup`).
  - **Footer:** `PublicFooter`.

#### 2. `/pricing` — Plans & Pricing (`PricingPage.tsx`)
- **Sections (1 `<section>` + 4 sub-sections):**
  - `<h1>`: *"Plans that grow with your teaching"*
  - Billing toggle (`SegmentedTabs`): `Monthly` / `Yearly · Save up to 17%`.
  - **Sub-section 1 (Plan Cards):** 3 cards (`<h2>` `Starter`, `Plus`, `Pro`) with `SlidingNumber` INR pricing and `<Link>` `Start 5-day free trial` (`/teacher/signup`).
  - **Sub-section 2 (Free Trial Callout):** `<h2>` *"5-day free trial"* + `<Link>` `Try Teacher Portal` (`/teacher/signup`).
  - **Sub-section 3 (Comparison Table):** `<h2>` *"Complete feature comparison"* (`PRICING_COMPARISON_ROWS` table across Starter, Plus, Pro).
  - **Sub-section 4 (Disclaimers & Bottom CTAs):** Provisional capacity note + `<Link>` `Start your free trial` (`/teacher/signup`), `Back to home` (`/`).
  - **Footer:** `PublicFooter`.

#### 3. `/get-started` — Choose Your Role (`AuthScreens.tsx` → `ChooseRolePage`)
- **Structure:** Centered card layout (0 `<section>` tags).
- `<h1>`: *"How will you use EDVIQUE?"*
- 2 role cards (`<h2>`):
  - `I’m a Teacher` → `<Link>` `Continue as Teacher` (`/teacher/signup`), `Teacher Log in` (`/teacher/login`).
  - `I’m a Student` → `<Link>` `Continue as Student` (`/student/signup`), `Student Log in` (`/student/login`).
- Bottom `<Link>`: `Browse public Explore without signing in` (`/explore`).

#### 4. `/teacher/login` — Teacher Login (`AuthScreens.tsx` → `TeacherLoginPage`)
- `<h1>`: *"Welcome back, Teacher"*
- Form inputs: `Email or Username`, `Password` (with Show/Hide toggle button), `Remember me` checkbox, `Forgot password?` button (toggles inline `NoticeBanner`), Submit `<Button>` `Sign in as Teacher` (navigates to `/teacher/home`).
- `<Link>`s: `Create Teacher account` (`/teacher/signup`), `Switch to Student Login` (`/student/login`).

#### 5. `/student/login` — Student Login (`AuthScreens.tsx` → `StudentLoginPage`)
- `<h1>`: *"Welcome back, Student"*
- Form inputs: `Email or Username`, `Password` (Show/Hide toggle), `Remember me`, `Forgot password?` (toggles `NoticeBanner`), Submit `<Button>` `Sign in as Student` (navigates to `/student/home`).
- `<Link>`s: `Create Student account` (`/student/signup`), `Switch to Teacher Login` (`/teacher/login`).

#### 6. `/teacher/signup` — Teacher Sign Up (`AuthScreens.tsx` → `TeacherSignupPage`)
- `<h1>`: *"Create your Teacher account"* (`Teacher Registration · Step 1 of 2`)
- Form inputs: `Full name`, `Email address`, `Password` (with Show/Hide toggle + 3-bar strength meter).
- Submit `<Button>`: `Continue to Institute Setup` (navigates to `/teacher/create-institute`).
- `<Link>`: `Log in` (`/teacher/login`).

#### 7. `/student/signup` — Student Sign Up (`AuthScreens.tsx` → `StudentSignupPage`)
- `<h1>`: *"Create your Student account"*
- Form inputs: `Full name`, `Email address`, `Username (if enabled)`, `Password` (Show/Hide + strength meter).
- Submit `<Button>`: `Create Student Account` (navigates to `/student/home`).
- `<Link>`: `Log in` (`/student/login`).

---

### Group 2: Teacher Portal (13 Screens)

#### 8. `/teacher/create-institute` — Create Institute Profile (`InstituteScreens.tsx` → `InstituteSetupPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Set up your Institute"*, action `<Link>`: `Skip to Teacher Home` → `/teacher/home`).
- **2-Column Layout:**
  - Left (`<h2>` *"Institute details"*): Inputs for Institute Name, Handle, Tagline, Location, Banner picker (`Change` button), Logo picker (`Change` button), Subjects, Bio, Submit `<Button>` `Save & Continue to Teacher Home` (navigates to `/teacher/home`).
  - Right: Live Public Profile Preview card (`<h3>` `{name}`).

#### 9. `/teacher/home` — Teacher Dashboard — Home (`TeacherHomeAndRequests.tsx` → `TeacherHomePage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Teacher Home"*, actions: `Create Test` → `/teacher/create-test`, `Host Live Test` → `/teacher/host/create`).
- **Sections (4 `<section>` blocks):**
  1. **KPI Row:** 4 metric tiles (Students, Tests, Live Sessions, Pending Join Requests).
  2. **Quick Actions Grid (4 `<Link>` cards):** `Create Test` (`/teacher/create-test`), `Host Live Test` (`/teacher/host/create`), `Publish Update` (`/teacher/community`), `View Reports` (`/teacher/reports`).
  3. **Upcoming Examinations (`<h2>`):** `<Link>` `New session` (`/teacher/host/create`), `<Link>` `Open Live Dashboard` (`/teacher/host/session/123`), `Copy Code` button, plus `<Link>` `{pendingCount} pending requests` (`/teacher/students/requests`).
  4. **Recent Authorized Student Activity (`<h2>`):** Table of students with `<Link>` `Inspect` (`/teacher/reports/student-a`).

#### 10. `/teacher/create-test` — Create Test — AI Test Creator (`TestCreatorScreens.tsx` → `CreateTestPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Create Test"*, action `<Link>`: `Open Current Draft ({N} Qs)` → `/teacher/create-test/review`).
- **Sections (2 `<section>` blocks):**
  1. `<h2>` *"1. Source material"*: Source tabs (PDF/Image/Markdown/Text/YouTube), `+ Add sample file` button, file list with Remove buttons, text/URL inputs, error simulation toggle + `Retry Generation` button.
  2. `<h2>` *"2. Question configuration"*: Format checkboxes (MCQ, Short, Long, Match, Puzzle, True/False), difficulty/marks config, `Generate Draft Questions (Demo)` button, `Continue to Structure & Review` button (navigates to `/teacher/create-test/review`).

#### 11. `/teacher/create-test/review` — Test Structure & Review (`TestCreatorScreens.tsx` → `TestReviewPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Review & Edit Test"*, actions: `Add Question` button opening modal, `Continue to Personalize & Export` button → `/teacher/test/finalize`).
- **Sections (3 `<section>` blocks):**
  1. Summary KPIs & filter controls.
  2. `<h2>` *"Question distribution by format"*.
  3. `<h2>` *"Question bank ({visible} of {total})"*: Question cards with `Edit`, `Duplicate`, `Delete` buttons; inline edit mode (`Save Question`, `Cancel`); bottom `Proceed to Finalize` button (`/teacher/test/finalize`); `Add Question` modal (`Cancel`, `Add to Test`).

#### 12. `/teacher/test/finalize` — Personalize, Finalize & Export (`TestCreatorScreens.tsx` → `TestExportPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Personalize & Export"*, action `<Link>`: `Back to Review` → `/teacher/create-test/review`).
- **Sections (2 `<section>` blocks):**
  1. `<h2>` *"Paper settings"*: Paper title, subtitle, instructions, branding toggles; export buttons (`Print / PDF`, `Export HTML`, `Copy Share Link`); transition buttons (`Host as Live Test` → `/teacher/host/create`, `Publish to Community` → `/teacher/community`).
  2. Live Paper Preview (`<h2>` `{title}`).

#### 13. `/teacher/host/create` — Host Live Test — Session Setup (`LiveHostingScreens.tsx` → `HostSetupPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Host Live Test"*, action `<Link>`: `Open Current Session` → `/teacher/host/session/123`).
- **3 Form Sub-sections + Summary Sidebar:**
  - `<h2>` *"1. Select test & session identity"*
  - `<h2>` *"2. Schedule & timing"* (time mode buttons)
  - `<h2>` *"3. Entry & late-joining rules"* (access mode buttons: Public / Private)
  - `<h3>` *"Session configuration summary"* + `Publish Session & Open Live Dashboard` button (navigates to `/teacher/host/session/123`).

#### 14. `/teacher/host/session/123` — Live Session Monitoring (`LiveHostingScreens.tsx` → `HostLivePage`)
- **Shell:** `WorkspaceShell` (`<h1>` dynamic session name, actions: `Refresh Status`, `End / Close Session` modal trigger).
- **Sections (3 `<section>` blocks):**
  1. Session code, status banner, `Copy Join Link` button, `<Link>` `Preview student join page →` (`/join/EDV-7K4P2`), `<Link>` `View Reports` (`/teacher/reports`).
  2. Live KPI counters (Joined, In Progress, Submitted).
  3. `<h2>` *"Live participant status (simulated demo data)"* table + Close Session confirmation modal (`Cancel`, `Confirm Close Session`).

#### 15. `/teacher/community` — Teacher Community Feed (`TeacherCommunityAndReports.tsx` → `TeacherCommunityPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Teacher Community"*, action `<Link>`: `Open Class 10 Group` → `/groups/class10-math`).
- **2-Column Feed & Sidebar:**
  - `<h2>` *"Publish educational update"* composer + `Publish Post` button.
  - Feed posts (`<h3>` `{post.title}`) with `Like`, `Helpful`, `Share` buttons and `<Link>` `{post.linkedLabel}`.
  - Sidebar: `<h2>` *"Your Groups"* (2 `<Link>`s to `/groups/class10-math`), `<h2>` *"Membership requests"* (`<Link>` `Review Join Requests` → `/teacher/students/requests`).

#### 16. `/groups/class10-math` — Group / Batch Space (`TeacherCommunityAndReports.tsx` → `GroupDetailPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Class 10 Mathematics"*, actions: `Share Test to Group` button, `Group Info` modal button).
- **Content:** Group post composer (`Post to Group` button), group feed (`<h3>` `{post.title}` + Like/Helpful buttons), `<h2>` *"Upcoming Group Test"* with role-aware `<Link>` (`Manage Live Session` → `/teacher/host/session/123` or `Open Exam Entry` → `/join/EDV-7K4P2`), and Group Info modal.

#### 17. `/teacher/students/requests` — Institute Join Requests (`TeacherHomeAndRequests.tsx` → `JoinRequestsPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Student Join Requests"*, action `<Link>`: `Institute Overview` → `/teacher/institute`).
- **Sections (2 `<section>` blocks):**
  1. `<h2>` *"Pending Requests ({N})"* with `Accept` and `Reject` buttons per student.
  2. `<h2>` *"Recently Reviewed ({N})"*.

#### 18. `/teacher/reports` — Teacher Reports & Class Analytics (`TeacherCommunityAndReports.tsx` → `TeacherReportsPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Teacher Reports & Class Analytics"*, action: `Export Report (CSV)` button).
- **Sections (3 `<section>` blocks):**
  1. Class KPI tiles.
  2. `<h2>` *"Score Distribution"* bar chart.
  3. `<h2>` *"Student Examination Records ({N})"* with search input, `Clear filter` button, and `<Link>` `View detail` (`/teacher/reports/student-a`).

#### 19. `/teacher/reports/student-a` — Individual Student Report (`TeacherCommunityAndReports.tsx` → `TeacherReportDetailPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Individual Student Report — Aarav Mehta"*, action `<Link>`: `Back to Class Reports` → `/teacher/reports`).
- **Sections (3 `<section>` blocks):**
  1. Student score & accuracy summary.
  2. `<h2>` *"Topic Performance Breakdown"*.
  3. `<h2>` *"Question-wise Evaluation"*.

#### 20. `/teacher/institute` — Institute Profile & Settings (`InstituteScreens.tsx` → `InstituteManagePage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Institute Management"*, action `<Link>`: `View Public Page` → `/@northstarlearn`).
- **Sections (1 `<section>` + sidebar card):**
  - `<h2>` *"Institute profile & branding"* form + `Save Institute Changes` button.
  - `<h3>` *"Governance & Metrics"* + `<Link>`s: `Re-open initial Institute setup wizard` (`/teacher/create-institute`), `Manage Student Join Requests` (`/teacher/students/requests`), `Open Batch Group Space` (`/groups/class10-math`).

---

### Group 3: Shared Discovery & Community (4 Screens)

#### 21. `/explore` — Explore — Institute Discovery (`ExploreAndProfiles.tsx` → `ExplorePage`)
- `<h1>`: *"Explore Institutes & Teachers"*
- Search input, category/subject filters, `Clear filters` / `Reset all filters` buttons.
- Directory grid of Institutes & Teachers: `<Link>` `{item.name}` & `View profile` (dynamic `/@northstarlearn` or `/@teachername`), `Follow`/`Following` button, `Request to Join`/`Join requested` button.

#### 22. `/@northstarlearn` — Public Institute Profile (`ExploreAndProfiles.tsx` → `InstitutePublicPage`)
- `<Link>` `Back to Explore` (`/explore`), `<h1>` `{myInstitute.name}`, `Follow` & `Request to Join` buttons.
- **Sections (4 `<section>` blocks):**
  1. `<h2>` *"Published Tests & Public Previews"* (`Preview` button opens modal with `Close` button).
  2. `<h2>` *"Upcoming Examinations"* (`<Link>` `View access rules & join →` `/join/EDV-7K4P2`).
  3. `<h2>` *"Educator on EDVIQUE"* (`<Link>` `View teacher` `/@teachername`).
  4. `<h2>` *"Public Educational Updates"* (`<h3>` `{post.title}`, `<Link>` `Open Scheduled Session` `/join/EDV-7K4P2`).

#### 23. `/@teachername` — Public Teacher Profile (`ExploreAndProfiles.tsx` → `TeacherPublicPage`)
- `<Link>` `Back to Explore` (`/explore`), `<h1>` `{teacher.name}`, `Follow Teacher` button.
- **Sections (3 `<section>` blocks):**
  1. Teacher bio & subjects.
  2. `<h2>` *"Linked Institute"* (`<Link>` `View Institute` `/@northstarlearn`).
  3. `<h2>` *"Recent Public Activity"*.

#### 24. `/notifications` — Notifications Center (`NotificationsPage.tsx`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Notifications Center"*, action: `Mark all as read` button).
- **Sections (1 `<section>` + list):**
  - Notification cards (`<h2>` `{item.title}`) with `Mark read` button and `<Link>` `Open` (`item.targetRoute`).
  - `<h2>` *"Delivery Channels (Provisional)"*.

---

### Group 4: Student Portal (8 Screens)

#### 25. `/student/home` — Student Dashboard — Home Feed (`StudentHomeAndCommunity.tsx` → `StudentHomePage`)
- **Shell:** `WorkspaceShell` (`<h1>` dynamic greeting, actions: `Join Live Test` → `/join/EDV-7K4P2`, `Explore Institutes` → `/explore`).
- **Sections (4 `<section>` blocks):**
  1. Student KPI cards.
  2. `<h2>` *"Upcoming Examinations"* (`<Link>` `View all` → `/student/tests`, `Join Test` → `/join/EDV-7K4P2`).
  3. `<h2>` *"Continue Learning"* (`<Link>` `Open Latest Report` → `/student/reports/123`, `View Leaderboard` → `/student/leaderboard`).
  4. `<h2>` *"Followed Institute Updates"* (`<Link>` `Open Community Feed` → `/student/community`, post cards `<h3>` with `Like`, `Helpful`, and `{post.linkedRoute}`).

#### 26. `/student/community` — Student Community (`StudentHomeAndCommunity.tsx` → `StudentCommunityPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Student Community"*, action `<Link>`: `Discover Institutes` → `/explore`).
- **Feed & Sidebar:**
  - Feed tabs (`Following`, `My Groups`, `Discover`), post cards (`<h3>` `{post.title}`) with `Like`, `Helpful`, `Share` buttons and `{post.linkedRoute}`.
  - `<h2>` *"Your Groups"* (`<Link>` `Class 10 Mathematics` → `/groups/class10-math`).
  - `<h2>` *"Upcoming in your community"* (`<Link>` `Open Session Entry` → `/join/EDV-7K4P2`).

#### 27. `/student/tests` — My Tests (`StudentTestsAndExam.tsx` → `StudentTestsPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"My Tests"*, action `<Link>`: `Join by Session Code` → `/join/EDV-7K4P2`).
- **Sections (2 `<section>` blocks):**
  1. Search & status filter tabs (`All`, `Available`, `Upcoming`, `Completed`) + `Show all tests` reset button.
  2. Test cards (`<h2>` `{item.title}`) with dynamic `<Link>` `{item.actionLabel}` (`item.route`).

#### 28. `/join/EDV-7K4P2` — Join Examination (`StudentTestsAndExam.tsx` → `JoinExamPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Join Live Examination"*, action `<Link>`: `Back to My Tests` → `/student/tests`).
- **Sections (1 `<section>`):**
  - `<h2>` `{liveSession.sessionName}`, session rules/eligibility check, `<Link>` `Sign in with Student account` (`/student/login`), `Enter Examination Room` button (navigates to `/exam/attempt/123`).

#### 29. `/exam/attempt/123` — Student Examination Room (`StudentTestsAndExam.tsx` → `ExamRoomPage`)
- **No `GlobalHeader` / No `WorkspaceShell`** (full-focus exam mode).
- **Top Bar:** Exam title (`<h1>`), countdown timer, `Submit Test` button (opens confirmation modal).
- **Main Area (`<section>`):** Question stem, option/answer inputs, `Mark for Review` button, `Save Answer` button, `Previous` / `Next` buttons.
- **Navigator (`<h2>` *"Question Navigator"*):** Numbered question palette buttons (desktop sidebar + mobile drawer).
- **Submit Modal:** `Continue Answering` / `Confirm & Submit Test` (navigates to `/student/reports/123`).

#### 30. `/student/reports/123` — My Report — Private Performance (`StudentAnalyticsAndProfile.tsx` → `StudentReportPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Private Examination Report"*, actions: `View Leaderboard` → `/student/leaderboard`, `Retake Demo Exam` → `/exam/attempt/123`).
- **Sections (3 `<section>` blocks):**
  1. Score, accuracy, rank, and encouragement banner.
  2. `<h2>` *"Topic Performance Breakdown"*.
  3. `<h2>` *"Question-wise Breakdown ({N})"* with filter tabs.

#### 31. `/student/leaderboard` — Leaderboard (`StudentAnalyticsAndProfile.tsx` → `LeaderboardPage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Leaderboard"*, action `<Link>`: `My Private Report` → `/student/reports/123`).
- **Sections (2 `<section>` blocks):**
  1. Top-3 podium cards.
  2. `<h2>` *"Full Standings"* table (privacy-filtered: scores & ranks only, no peer mistakes).

#### 32. `/student/profile` — Student Profile & Local History (`StudentAnalyticsAndProfile.tsx` → `StudentProfilePage`)
- **Shell:** `WorkspaceShell` (`<h1>` *"Student Profile & Local History"*).
- **Profile Form + 1 `<section>`:**
  - Profile form (`Save Profile` button) + `Delete Local History` button (opens confirmation modal: `Cancel`, `Confirm Delete Local History`).
  - `<h2>` *"Personal Previous Test History ({N})"* with `<Link>` `Browse Available Tests` (`/student/tests`) and `<Link>` `Open` (`item.reportPath`).

---

## 5. Dead / Stubbed Flows & Recommended Improvements

During the code scan, several UI elements were found to be static, hardcoded, or toast-only stubs. Below are concrete improvements to wire them into full multi-screen flows:

| # | Screen / Location | Current Behaviour (Gap) | Recommended Improvement |
|---|---|---|---|
| 1 | `LandingPage.tsx` — **Featured Institutes** (`L902-907`) | All 3 featured institute cards hardcode `to="/@northstarlearn"` regardless of which institute card is clicked. | Route dynamically by handle (`/${inst.handle}`) or support `/@:handle` in `App.tsx` so each institute opens its own profile. |
| 2 | `LandingPage.tsx` — **Connected Ecosystem Nodes** (`L453-480`) | The 3 output cards (`Branded HTML / PDF Paper`, `Live Exam Room`, `Private Student Reports`) are non-clickable `<div>`s. | Wrap them in `<Link>`s to `/teacher/test/finalize`, `/join/EDV-7K4P2`, and `/student/reports/123`. |
| 3 | `LandingPage.tsx` — **Workflow Step Cards** (`L651-682`) | `Step 1..4` cards are static `<li>` elements. | Make each step card link to its corresponding screen (`/teacher/create-test`, `/teacher/test/finalize`, `/exam/attempt/123`, `/student/reports/123`). |
| 4 | `LandingPage.tsx` — **Preview Tabs (`Conduct` & `Analyze`)** (`L282-393`) | `Create` tab has `Open creator workspace →`, but `Conduct` and `Analyze` tabs have no workspace links. | Add `Open live hosting →` (`/teacher/host/create`) to `Conduct` and `View sample report →` (`/student/reports/123`) to `Analyze`. |
| 5 | `LandingPage.tsx` & `PricingPage.tsx` — **Plan CTAs** | All 3 plan buttons (`Starter`, `Plus`, `Pro`) go to `/teacher/signup` without passing the selected plan. | Pass `?plan=starter\|plus\|pro` and display the selected plan in `TeacherSignupPage` / `InstituteSetupPage`. |
| 6 | `ExploreAndProfiles.tsx` — **Test Preview Modal** (`InstitutePublicPage`) | Clicking `Preview` opens a modal that only has a `Close` button. | Add a primary `<Link>` inside the modal: `Try Live Exam` (`/join/EDV-7K4P2`) so students can immediately enter the test. |
| 7 | `TeacherHomePage` & `TeacherReportsPage` | Every student row links to hardcoded `/teacher/reports/student-a` (Aarav Mehta). | Parameterize `/teacher/reports/:studentId` in `App.tsx` so each student row opens their own report. |
| 8 | `TeacherCommunityPage` — **Your Groups** | Both `Class 10 Mathematics` and `Weekly Mock Test Batch` link to `/groups/class10-math`. | Parameterize `/groups/:groupId` in `App.tsx` so each batch opens its own group space. |
| 9 | `GroupDetailPage` — **Share Test to Group** | Clicking `Share Test to Group` only fires a toast notification. | Open a test-picker modal or append a new test announcement post directly to the group feed. |
| 10 | `TestExportPage` — **Publish to Community** | Fires a toast and navigates to `/teacher/community` without creating a post. | Call `addCommunityPost()` in `useEdviqueStore` before navigating so the published test appears at the top of the feed. |
| 11 | `AuthScreens.tsx` — **Forgot Password & Student Username** | `Forgot password?` only shows an inline notice; `StudentSignupPage` username input is not saved to `studentProfile`. | Wire `username` into `loginDemo` / `studentProfile`, and optionally add a `/forgot-password` modal/route if auth is connected. |
| 12 | `App.tsx` — **Role Route Guards** | Any logged-in or logged-out user can directly visit `/teacher/*` or `/student/*` URLs. | Add a lightweight role-mismatch banner or redirect guard if `demoRole` conflicts with the portal route. |
