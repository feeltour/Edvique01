# EDVIQUE — Complete Product Context & Functional Blueprint

> **Project name:** EDVIQUE  
> **Working tagline:** Education, Reimagined.  
> **Product promise:** Create. Connect. Conduct. Analyze.  
> **Document purpose:** This file is the consolidated source of truth for the product idea, user roles, modules, features, permissions, workflows, and open implementation decisions discussed so far.

---

## 1. Product Identity

### 1.1 What is EDVIQUE?

**EDVIQUE is an AI-powered examination and education community platform for teachers, coaching institutes, and students.** It brings together four major capabilities in one connected product:

1. **AI Test Maker** — create structured, personalized assessments from learning material.
2. **Live Exam Hosting** — publish, schedule, and conduct online examinations using shareable links or session IDs.
3. **Education Community** — help teachers, institutes, and students discover and follow one another, share tests, and participate in groups.
4. **Performance Analytics** — give students private, question-level reports and give authorized teachers a complete view of their students' examination performance.

EDVIQUE is intended to be more than a standalone quiz generator or a conventional LMS. It combines examination creation, examination delivery, institute discovery, community distribution, and result analysis in one ecosystem.

### 1.2 Brand meaning and story

- **ED** is the brand's association with **Education**.
- **VIQUE** is a coined brand element. Its brand story is inspired by the French word **civique**, which relates to citizens and community life. This is an inspiration for the brand story, not a literal dictionary translation of “VIQUE.”
- The combined brand idea is **connected education**: teachers, institutes, and students coming together to create, conduct, and learn from assessments.

### 1.3 Recommended public positioning

**An All-in-One AI Examination, Live Testing & Educational Community Platform for Teachers, Coaching Institutes and Students.**

Suggested concise description:

> EDVIQUE helps teachers and institutes create AI-assisted tests, build their digital presence, connect with students, host live examinations, and analyze academic performance — all in one platform.

### 1.4 Core product pillars

| Pillar | Purpose | Main capabilities |
|---|---|---|
| CREATE | Build assessments | Content input, AI question generation, test structure, personalization, export |
| CONNECT | Build the education network | Institute discovery, profiles, follows, community feed, groups, reactions |
| CONDUCT | Run examinations | Scheduling, access rules, joining, timers, attempts, submissions |
| ANALYZE | Understand performance | Student reports, topic performance, leaderboard, teacher analytics |

### 1.5 Target audiences

- Coaching institute owners and administrators.
- Independent teachers and tutors.
- Online educators.
- School or coaching students.
- Competitive-exam preparation communities.

---

## 2. User Roles and Account Types

EDVIQUE has two primary user roles: **Teacher** and **Student**. Public visitors may also browse publicly visible Explore content without first entering either dashboard, subject to the platform's public-access rules.

### 2.1 Teacher

A Teacher can:

- Create and manage a Teacher account.
- Create an Institute identity/profile associated with their teaching or coaching activity.
- Give the Institute a unique username/handle.
- Add an Institute banner, profile image or logo, name, bio/description, and location.
- Publish tests and educational updates.
- Create groups for batches or communities.
- Receive and manage Institute join requests.
- Create AI-assisted tests.
- Export tests or publish/share them.
- Host live examinations.
- View complete examination reports for students in their authorized institute/session scope.
- Review individual answers, marks, timing, and topic performance.

**Teacher-only capability:** Creating and managing an Institute profile. Students cannot create an Institute account.

### 2.2 Student

A Student can:

- Create and manage a personal Student account.
- Edit basic profile information, including display name, username if supported, profile picture, and bio.
- Explore Teachers and Institutes.
- Follow Teachers, Institutes, and other Students.
- Request to join an Institute.
- Join groups when invited or permitted.
- View followed accounts' public/community posts and published tests.
- Like or react to permitted posts.
- Join examinations through a link/session ID or a published test entry, according to the session rules.
- View their own complete report and personal examination history.
- View public or shared leaderboard information and permitted friends' performance summaries.
- Delete locally saved personal test-history data.

**Student restrictions:** Students cannot create Institute accounts, use the AI Test Creator as a teacher, access Teacher Analytics, or view another student's private question-level examination data.

### 2.3 Public visitor

A public visitor may be able to:

- Open the public landing page.
- Choose Teacher or Student sign-up/login.
- Browse public Institute and Teacher profiles through Explore, where enabled.
- View public profile details and public test previews.

Joining, following, reacting, attempting tests, and other personalized actions require the appropriate authenticated account unless a specific test is configured for guest/name-based entry.

---

## 3. Public Website and Entry Flow

### 3.1 Initial landing page

The initial website should communicate EDVIQUE's purpose and provide clear entry paths:

- **Login / Sign Up as Teacher**
- **Login / Sign Up as Student**
- **Explore / Discover** — public discovery of visible Teachers and Institutes.

The landing page should communicate the four product pillars: Create, Connect, Conduct, and Analyze.

### 3.2 Authentication flow

```text
EDVIQUE Website
      |
      +--> Login / Sign Up as Teacher
      |         |
      |         +--> Teacher Account
      |                   |
      |                   +--> Create / Manage Institute Profile
      |                   +--> Teacher Dashboard
      |
      +--> Login / Sign Up as Student
      |         |
      |         +--> Student Account
      |                   |
      |                   +--> Student Dashboard
      |
      +--> Public Explore
                |
                +--> Browse public Institute / Teacher profiles
```

### 3.3 Shared design principle

Teacher and Student portals should use one consistent EDVIQUE design system, but show different navigation, dashboard content, and permissions based on the authenticated role.

---

## 4. Main Product Modules

The product is organized into **11 core modules**. The four pillars above are the high-level product promise; these 11 modules describe the functional system underneath.

1. Authentication & Accounts
2. Institute & Profile System
3. Social & Community System
4. Explore & Discovery
5. AI Test Creator
6. Test Export & Sharing
7. Live Test Hosting
8. Student Examination System
9. Reports & Analytics
10. Notifications System
11. History & Storage

---

## 5. Module 01 — Authentication & Accounts

### 5.1 Role selection

- Continue as Teacher.
- Continue as Student.

### 5.2 Teacher account

- Name and basic personal details.
- Email/login credentials (exact authentication provider is not yet selected).
- Teacher profile picture.
- Institute creation and management.

### 5.3 Student account

- Name and basic account details.
- Email/login credentials (exact authentication provider is not yet selected).
- Personal profile picture.
- Bio and basic profile settings.

### 5.4 Permission principle

Role permissions must be enforced by the backend/API/database, not only by hiding interface elements. A Student must not gain Teacher privileges by modifying a URL, browser request, or client-side state.

---

## 6. Module 02 — Institute & Profile System

### 6.1 Teacher's Institute profile

The Teacher can create a public-facing Institute identity similar to a professional social profile or digital coaching page.

Profile fields and content:

- Institute/Coaching name.
- Unique username/handle (for example, `@instituteusername`).
- Cover banner.
- Profile image or Institute logo.
- Bio/about description.
- Location.
- Website/contact details if enabled.
- Courses/subjects information if supplied by the Institute.
- Published tests and educational posts.
- Upcoming scheduled tests.

### 6.2 Institute statistics

The public profile may display:

- **Profile views** — how many times the Institute profile has been viewed.
- **Followers** — accounts following the Institute.
- **Joined students** — approved members/students of the Institute.
- Published tests and visible activity.

Profile views, followers, and joined students are separate metrics and must not be treated as the same count.

### 6.3 Institute profile activities

- View Institute profile.
- Follow Institute.
- Request to join Institute.
- Share Institute profile.
- View public tests or previews.
- View upcoming examinations.

### 6.4 Student personal profile

Students have personal profiles, not Institute profiles. They can manage basic information such as:

- Display name.
- Profile picture.
- Bio.
- Basic account settings.

Students cannot create Institute branding pages.

### 6.5 Profile privacy and trust

- Public information is visible according to profile visibility settings.
- Private student examination data must never appear on an Institute profile.
- A “Verified” badge must only be displayed after an actual verification process exists; it must not be a decorative or automatic badge.

---

## 7. Module 03 — Social & Community System

This module connects Teachers, Institutes, and Students. It is an education-focused social layer, not a general-purpose chat application.

### 7.1 Discovery connections

- Follow Teachers.
- Follow Institutes.
- Follow other Students/friends.
- View follower/following relationships where permitted.

### 7.2 Community feed

The feed can show content published by accounts and Institutes that a user follows or is permitted to see, such as:

- Newly published tests.
- Test announcements.
- Upcoming scheduled examinations.
- Educational posts/updates.
- Public test previews.
- Group-related test announcements.

### 7.3 Engagement

- Like posts.
- React to posts.
- View posts and public test information.

### 7.4 Groups

The planned group model is similar to a WhatsApp group in its basic organization, but focused on educational communication and distributing tests.

Examples:

- Institute groups.
- Coaching/batch groups.
- Subject or exam-preparation groups.

Group purposes:

- Publish a test to a group.
- Notify group members about a new test.
- Show scheduled test information and countdowns.
- Let members open/join a published test.
- Show permitted group posts and reactions.

### 7.5 Messaging boundary

A full private one-to-one chat system has **not** been approved as a requirement. The current direction is group-based communication and test distribution, not WhatsApp-style direct messaging. Do not add private chat unless the product owner changes this decision.

---

## 8. Module 04 — Explore & Discovery

Explore is a shared discovery area available to both Teachers and Students, and may also be browsable publicly without login for public profiles.

### 8.1 Explore experience

The intended experience is a vertically scrollable discovery page, inspired by social-media profile discovery, but focused on education.

It can display:

- Coaching institutes.
- Teachers and tutors.
- Online academies.
- Public educational content and test previews.

### 8.2 Search and filters

Planned discovery controls:

- Search Institute name.
- Search Teacher name.
- Search username/handle.
- Filter by location.
- Filter by subjects/courses.
- Filter by profile/category.
- Verified-profile filter, once verification is implemented.

### 8.3 Institute discovery card

A card may show:

- Banner or profile image.
- Institute name and username.
- Short bio.
- Location.
- Followers.
- Joined students.
- Profile views.
- Published test information.
- View Institute action.
- Follow action.
- Join action/request action.

### 8.4 Institute joining workflow

Follow and Join are separate actions:

- **Follow:** receive or view public updates and tests from that Institute in the user's feed.
- **Join:** request membership as a student/member of that Institute.

```text
Student opens Institute profile
          |
          +--> Follow
          |      +--> Institute updates appear in the Student's feed
          |
          +--> Request to Join
                 |
                 +--> Request reaches Teacher/Institute manager
                          |
                          +--> Accept --> Student becomes an Institute member
                          |
                          +--> Reject --> Request is declined
```

The Institute needs a Join Requests area with pending requests and Accept/Reject actions.

### 8.5 Public tests and portfolio

Institutes may show selected previous tests or public test previews to demonstrate the type and quality of their academic work.

- Public preview must not disclose another student's answers, scores, or private result information.
- Whether a public test can be attempted, downloaded, or only previewed is controlled by the test's publication settings.

---

## 9. Module 05 — AI Test Creator (CREATE)

This is the assessment creation workspace for Teachers.

### 9.1 Content input

The original concept includes these input types:

- PDF.
- Images.
- Markdown (`.md`).
- Plain text (`.txt`).
- YouTube video script.

The original handwritten note also appears to contain another crossed-out/unclear format. It has intentionally not been guessed or added.

### 9.2 AI content processing

Intended processing steps:

1. Accept the supplied content.
2. Extract/read the content.
3. Identify topics and concepts.
4. Use the material to generate questions.
5. Associate questions with topics where possible, so later reporting can calculate topic-wise performance.

The exact AI model/provider and document-processing technology have not yet been selected.

### 9.3 Question types

The planned question formats are:

- Multiple Choice Questions (MCQ).
- Short-answer questions.
- Long-answer questions.
- Matching questions.
- Puzzles.
- True/False questions.

### 9.4 Test structure and configuration

Teacher should be able to configure:

- Sample paper or reference structure.
- Question distribution.
- Marks distribution.
- Difficulty level: Easy, Medium, Hard.
- Test sections/structure where needed.

### 9.5 Personalization and branding

- Test theme.
- Branding.
- Institute/Teacher logo.
- Customized paper appearance.

### 9.6 Final test review

The intended result is a personalized test ready for export, sharing, or live hosting. A Teacher review/edit step before publishing is strongly recommended as a quality-control requirement, although the exact editor workflow is still to be designed.

---

## 10. Module 06 — Test Export & Sharing

After creating a test, the Teacher has multiple distribution options.

### 10.1 Export

- Export as PDF.
- Export as HTML.

### 10.2 Shareable test identity

- Shareable link.
- Unique test/session ID where applicable.
- Copy/share link.

### 10.3 Distribution destinations

- Share with followers.
- Publish to the Institute/community feed.
- Share inside a group/batch.
- Share directly through an external link.

A generated test and a live examination session are related but distinct: the test is the assessment content; a live session is a scheduled or active event through which students attempt it.

---

## 11. Module 07 — Live Test Hosting (CONDUCT)

This is a dedicated examination-hosting system. It is not merely an export/share feature.

### 11.1 Create a live session

Teacher can:

- Select an already created test.
- Enter a session/test-event name.
- Generate a shareable link or session ID.
- Configure schedule and access rules.

### 11.2 Schedule settings

The original plan includes:

- Publish/start now.
- Schedule for later.
- Start date.
- Start time.

Scheduled tests should be visible in relevant places, with a countdown before the session begins.

### 11.3 Access settings

The original plan includes:

- Public session.
- Private session.
- Shareable link/ID.

Private-session authorization details must be enforced on the server.

### 11.4 Joining methods

The intended joining experience may support:

- Student login and joining through their account.
- Opening a shareable link.
- Entering a session ID/code.
- Name-based entry where the Teacher/session allows it.

The exact identity-verification method is still to be decided. Name-only entry should not be treated as proof of a student's identity.

### 11.5 On-time and late joining

Teacher controls whether late entry is allowed.

Example:

- Student arrives at the scheduled opening time: joining is allowed if the session is open.
- Student arrives late and late entry is enabled: joining is allowed within the configured late-entry window.
- Student arrives late and late entry is disabled or the permitted window has expired: joining is denied.

A useful configuration detail still to be decided is whether a late entrant receives the full test duration or only the remaining session time.

### 11.6 Time settings

- Time-limited test.
- No-time-limit test.

The authoritative timer and deadline must be controlled by the server, not trusted solely to a browser countdown.

### 11.7 Session management

Teacher should be able to see:

- Participant list.
- Joined students.
- Students who have not joined.
- Session state/status.
- Submission/completion state.
- Relevant live-session monitoring information.

### 11.8 Publishing

After configuration:

1. Teacher publishes/activates the session.
2. EDVIQUE provides a shareable link and/or session ID.
3. Teacher distributes it to followers, groups, community feed, or external channels.
4. Eligible Students join according to the session rules.

---

## 12. Module 08 — Student Examination System

This is the Student-facing test-taking interface.

### 12.1 Join flow

```text
Student opens test link / group post / notification
                 |
                 v
       Sign in or enter permitted details
                 |
                 v
       Check session and joining rules
                 |
          +------+------+
          |             |
       Eligible      Not eligible
          |             |
          v             v
     Enter exam     Show access/late-entry message
```

### 12.2 Examination interface

Planned capabilities:

- Display questions.
- Display answer options/input fields appropriate to question type.
- Select/enter answers.
- Navigate between questions.
- Show timer where applicable.
- Show question/answer status.
- Distinguish answered and unanswered questions.
- Mark a question for review where supported.

### 12.3 Attempt tracking

The system needs to record:

- Which questions were answered.
- Which questions were left unanswered.
- Selected/submitted answer for each question.
- Time taken for the overall examination.
- Question-level timing if implemented.
- Submission status.

### 12.4 Submission

- Manual submission by the Student.
- Automatic submission when a configured timer expires.
- Submission confirmation/status.

### 12.5 Evaluation

- Automatically score objectively gradable question types.
- Preserve the student's answer and the correct answer for private review.
- The exact grading workflow for long-answer or subjective questions is not yet specified and must be designed separately; do not assume every question type can be auto-marked accurately.

---

## 13. Module 09 — Reports & Analytics (ANALYZE)

Reports are a separate major module from Live Test Hosting. Hosting conducts the examination; Reports analyze the submitted attempts.

### 13.1 Student's private report

After a test is evaluated, the Student can see their own report, including:

- Total marks/score.
- Percentage.
- Accuracy.
- Correct answers.
- Incorrect answers.
- Unanswered questions.
- Total time taken.
- Question-wise review.
- Their selected answer.
- Correct answer, where applicable.
- Marks gained/lost per question where available.
- Previous attempts and personal test history.

### 13.2 Topic-wise performance

Questions should be associated with topics/subjects where possible. From the student's submitted answers, EDVIQUE can calculate:

- Topic-wise accuracy.
- Strong topics.
- Weak topics/areas needing attention.
- Topic performance trends across attempts, if history is available.

Weak-topic identification must be based on actual question-to-topic mapping and recorded answers, not invented guesses.

### 13.3 Motivation behavior

The intended product behavior is:

- If the Student has incorrect answers or weak topics, show their topic-wise performance/weak-topic list.
- Do not add unnecessary generic improvement suggestions unless separately approved.
- If the Student performs very well or answers everything correctly, show positive, encouraging, motivational feedback rather than manufacturing weak topics or unnecessary advice.

### 13.4 Leaderboard

Students can see a leaderboard for a relevant test/session, subject to the session's privacy/publication settings.

Potential visible fields:

- Student display name/profile image where allowed.
- Rank.
- Score/marks/percentage.
- Completion status.
- Time taken if the session permits it.

A score-first ranking is the sensible default. Time may be used as a tie-breaker, but the exact ranking formula and display policy should be finalized before implementation.

### 13.5 Friends' reports and shared performance

Students may view permitted summaries about friends/other participants, such as:

- Public score or percentage.
- Public rank.
- Overall correct/wrong count if explicitly shared.
- Time taken if explicitly shared.

They must not be able to view another Student's:

- Exact examination questions in their private attempt.
- Selected answers.
- Correct/incorrect question-by-question review.
- Weak-topic details.
- Private report or attempt history.

### 13.6 Teacher analytics

An authorized Teacher can access complete reports for students within the relevant authorized Institute/session scope, including:

- Individual student reports.
- Complete question list for the examination.
- Each student's selected answer.
- Correct answer.
- Correct/incorrect status.
- Marks obtained/lost.
- Overall examination duration.
- Question-level timing if recorded.
- Topic-wise strengths and weaknesses.
- Attempt history for the relevant student/session where permitted.
- Class average and aggregate class performance.
- Student comparison and class-level analytics.

### 13.7 Privacy and access model

| Information | Student viewing own data | Other students/friends | Authorized Teacher |
|---|---:|---:|---:|
| Own complete report | Yes | No | Yes, for authorized students |
| Other students' public score/rank | If shared/public | If shared/public | Yes |
| Another student's selected answers | No | No | Yes, in authorized scope |
| Another student's question-level mistakes | No | No | Yes, in authorized scope |
| Own weak topics | Yes | No | Yes, for authorized students |
| Other students' weak topics | No | No | Yes, in authorized scope |
| Own attempt history | Yes | No | Where authorized |

**Critical security rule:** These permissions must be enforced by backend authorization and database access rules. Hiding information in the frontend is not sufficient. Students must not be able to retrieve other students' private records by changing URLs or API requests.

---

## 14. Module 10 — Notifications System

The platform needs an in-app notification center. Additional notification channels are possible but not finalized.

### 14.1 Social notifications

- New follower.
- Group activity.
- Relevant community updates.

### 14.2 Test notifications

- New test published by a followed Teacher/Institute.
- Test shared in a group.
- Test invitation.

### 14.3 Scheduled examination notifications

- Upcoming test announcement.
- Countdown/reminder.
- Test starting soon.
- Session link/ID availability.

### 14.4 Join request notifications

- Teacher/Institute receives a new join request.
- Student receives accept/reject status.

### 14.5 Result notifications

- Test submission confirmation.
- Report generated/released.

### 14.6 Delivery channels

- In-app notifications are part of the intended product.
- Email notifications are possible but not finalized.
- Browser/mobile push notifications are possible but not finalized.
- Exact notification provider and delivery infrastructure are not yet chosen.

---

## 15. Module 11 — History & Storage

### 15.1 Student's local history concept

The stated preference is that a Student can view previous tests and personal test history saved in the browser's storage on the device/browser they used.

Student controls:

- View previous attempts/reports available in local history.
- Reopen a previous personal report.
- Delete saved local history.

### 15.2 Important distinction: local history vs authoritative records

The product also requires Teachers to access students' complete examination records. Therefore, browser storage alone cannot be the authoritative source for Teacher reports.

Recommended separation:

- **Server-side examination records:** authoritative submitted attempts, answers, scoring, and Teacher-accessible reports, protected by authorization.
- **Student browser history:** a local history/cache or personal convenience copy that the Student can clear/delete.

If the product is implemented with browser-only history and no server copy, the Student may lose history when browser storage is cleared or when changing devices, and the Teacher would not reliably have access to all submitted records. This architecture decision must be made explicit before development.

---

## 16. Main Navigation and Screen Structure

The product has shared public/discovery areas and two role-specific portals.

### 16.1 Shared/public areas

- Landing page.
- Teacher login/sign-up.
- Student login/sign-up.
- Explore/discovery.
- Public Teacher/Institute profile pages.
- Public test previews where enabled.

### 16.2 Teacher navigation — proposed primary destinations

| Navigation item | Main purpose |
|---|---|
| Home | Dashboard, overview, activity |
| Explore | Discover Teachers and Institutes |
| Create | AI Test Creator |
| Host | Live Test Hosting |
| Community | Feed and Groups |
| Reports | Student and Class Analytics |
| Notifications | Alerts and join requests |
| Institute | Institute profile, branding, settings |

Supporting pages such as Schedule, Student Management, Test Management, Join Requests, and History should live inside the relevant modules rather than necessarily becoming primary navigation items.

### 16.3 Student navigation — proposed primary destinations

| Navigation item | Main purpose |
|---|---|
| Home | Feed and upcoming activities |
| Explore | Discover Institutes and Teachers |
| Community | Groups, following, posts, reactions |
| My Tests | Available, joined, and attempted tests |
| Leaderboard | Rankings and friends' shared performance |
| My Reports | Personal results and performance |
| Notifications | Alerts, invitations, updates |
| Profile | Personal profile, bio, picture, history |

### 16.4 Shared features

Both roles can access shared capabilities as permitted:

- Explore/search.
- Discover public profiles.
- Follow system.
- Community feed.
- Groups.
- Likes/reactions.
- Notifications.

A shared feature does not mean identical permissions. For example, both roles can discover Institutes, but only a Teacher can create/manage an Institute.

### 16.5 Screen-count planning estimate

A preliminary design estimate discussed for the first UI planning pass is:

- 4–6 public/entry screens.
- 8–10 Teacher primary screens/destinations.
- 8–10 Student primary screens/destinations.
- 15–25 detailed sub-screens for editors, settings, session management, reports, groups, etc.

This is an estimate, not a final fixed screen count. Pages, modals, states, responsive layouts, and navigation destinations must be counted consistently during wireframing.

### 16.6 Layout direction

**Desktop:**

- Left sidebar: primary navigation.
- Top bar: search, notifications, account/profile.
- Main area: selected module content.
- Optional right panel: upcoming tests, activity, or relevant context.

**Mobile:**

- Bottom navigation for the most important destinations.
- Top bar for search and notifications.
- Scrollable main content.
- Secondary actions in profile or a More menu.

Teacher and Student should share a design system but have role-specific dashboards and navigation.

---

## 17. End-to-End Workflows

### 17.1 Teacher journey

```text
Open EDVIQUE
   |
   v
Sign up / Login as Teacher
   |
   v
Create Teacher account
   |
   v
Create Institute profile
   |-- Name and unique username
   |-- Banner and profile image/logo
   |-- Bio and location
   |
   v
Teacher Dashboard
   |
   +--> Create Test
   |      |-- Upload content
   |      |-- AI extracts/processes material
   |      |-- Generate question types
   |      |-- Configure marks/distribution/difficulty
   |      |-- Personalize theme/branding
   |      +-- Review and finalize test
   |
   +--> Export / Share Test
   |      |-- PDF / HTML
   |      |-- Shareable link / ID
   |      |-- Publish to feed / group / followers
   |
   +--> Host Live Test
   |      |-- Select test
   |      |-- Name session
   |      |-- Schedule and access settings
   |      |-- Late-entry and time settings
   |      |-- Publish session and share link
   |      +-- Monitor participants/submissions
   |
   +--> Institute & Community
   |      |-- Manage profile and posts
   |      |-- Manage followers/groups
   |      |-- Review join requests
   |      +-- Accept/reject students
   |
   +--> Reports & Analytics
          |-- Individual student reports
          |-- Question-level answers and marks
          |-- Topic performance
          +-- Class analytics
```

### 17.2 Student journey

```text
Open EDVIQUE
   |
   v
Sign up / Login as Student
   |
   v
Create personal Student account
   |
   v
Student Dashboard
   |
   +--> Explore
   |      |-- Search Teachers/Institutes
   |      |-- View Institute profiles
   |      |-- Follow
   |      +-- Request to join
   |
   +--> Community
   |      |-- View followed accounts' posts/tests
   |      |-- Join permitted groups
   |      |-- Like/react
   |      +-- Open upcoming test announcements
   |
   +--> My Tests
   |      |-- Open test link/session
   |      |-- Authenticate/enter permitted details
   |      |-- Check joining rules
   |      |-- Attempt questions
   |      +-- Submit test
   |
   +--> My Reports
   |      |-- View score and accuracy
   |      |-- Review own answers
   |      |-- See strong/weak topics
   |      +-- Receive appropriate motivation
   |
   +--> Leaderboard
   |      +-- View public/shared ranks and summaries
   |
   +--> Profile & History
          |-- Edit picture/bio
          |-- View previous personal attempts
          +-- Delete local history
```

### 17.3 Live exam to report workflow

```text
Teacher creates test
       |
       v
Teacher creates live session
       |
       v
Configure schedule, access, time and late-entry rules
       |
       v
Publish link / session ID
       |
       v
Distribute to followers, groups, feed or external channels
       |
       v
Students open link and pass eligibility checks
       |
       v
Students attempt and submit
       |
       v
Server records submissions and evaluates gradable answers
       |
       v
Generate individual reports
       |
       +--> Student: own complete private report
       |
       +--> Teacher: complete reports in authorized scope
       |
       +--> Leaderboard: permitted public/shared summary
```

---

## 18. Product Differentiation and Comparable Platforms

The product direction overlaps with existing education platforms, but EDVIQUE's intended combination is:

- AI-assisted test generation from learning material.
- Shareable and live-hosted examinations.
- Institute discovery and digital Institute profiles.
- Follow-based educational community and groups.
- Student-private, question-level reports.
- Teacher-facing full examination analytics.

Comparable products discussed during planning:

- **Classplus** — https://classplusapp.com/
- **Teachmint** — https://www.teachmint.com/

These are reference competitors, not exact equivalents or proof that EDVIQUE's feature combination is unique. A separate, current competitor and trademark review is needed before launch.

---

## 19. Technical and Product Principles

These are implementation principles inferred from the approved workflows and required privacy behavior. They are not claims that a backend or technology stack has already been selected.

### 19.1 Backend authority

The backend must be authoritative for:

- User roles and permissions.
- Institute membership and join requests.
- Test publication and session access.
- Exam timers/deadlines.
- Student submissions.
- Scoring and report generation.
- Private examination records.
- Leaderboard source data.

### 19.2 Privacy and tenant boundaries

- A Student may access their own private attempts/reports.
- A Student must not access another Student's private answers or weak-topic details.
- A Teacher may access complete reports only for students/tests within the Teacher's authorized Institute/session scope.
- Institute data must be separated so one Institute cannot read another Institute's private data.
- Client-side route hiding is not security; enforce authorization on every protected API/data operation.

### 19.3 Exam integrity and reliability

- Server-side timer and session state.
- Server-side validation of joining eligibility and late-entry rules.
- Safe submission handling and duplicate-submit protection.
- Autosave/recovery behavior should be designed for interrupted connections.
- Store the test definition/version used for an attempt so future edits to a test do not silently rewrite historical results.

### 19.4 Question/topic data

For meaningful topic reports, questions need topic metadata or a reliable topic-mapping process. A question without a topic mapping should not be used to infer a weak topic.

### 19.5 Notifications

Use an in-app notification system as the baseline. Email, browser push, or mobile push may be added after the provider and delivery requirements are chosen.

---

## 20. Decisions Not Yet Finalized

The product concept is consolidated, but the following implementation details have not yet been conclusively selected. Do not silently invent them during implementation.

1. **Technology stack:** frontend framework, backend framework, database, hosting, and deployment provider.
2. **Authentication:** email/password, OAuth, phone verification, or a combination.
3. **Institute tenancy model:** how Teachers, multiple Institute staff, and Institute ownership are represented in the database.
4. **Teacher permissions:** whether an Institute can have multiple co-teachers/admins or one owner only.
5. **Student enrollment:** whether joining always requires approval or whether an Institute can allow automatic joining.
6. **Test access:** exact rules for public/private tests and whether guest/name-based entry is enabled.
7. **Late entry:** allowed grace period and whether late entrants receive full duration or remaining session time.
8. **Exam evaluation:** automatic grading scope for subjective/long-answer question types and whether manual grading is needed.
9. **Leaderboard formula:** score ranking, tie-breakers, privacy defaults, and whether rankings are per session, group, Institute, or global.
10. **Friends' report visibility:** exact fields exposed and whether sharing is opt-in.
11. **Notifications:** email/browser push/mobile push providers and user preferences.
12. **History storage:** exact relationship between server-side authoritative attempts and the Student's deletable browser-local history.
13. **Institute profile verification:** verification criteria and process before showing a verified badge.
14. **Profile views:** unique views vs total views, bot filtering, and counting rules.
15. **Public test preview:** whether visitors can see the full question paper, a sample, or a limited preview.
16. **Screen count:** final screen inventory after wireframes and interaction states are designed.
17. **Brand availability:** domain, social handles, company name, and trademark clearance for EDVIQUE must be checked before public launch.

---

## 21. Development Scope: What Is In and What Is Not

### In the approved product concept

- Teacher and Student role-based portals.
- Teacher-created Institute profile and branding.
- Student personal profile.
- Shared Explore and discovery.
- Follow relationships.
- Institute join requests and approval workflow.
- Community feed, educational posts, groups, likes, and reactions.
- Test publishing and distribution through groups/followers/feed.
- AI-assisted content-to-test generation.
- Question types and configurable test structure.
- Test theme/branding personalization.
- PDF and HTML export.
- Shareable test link/ID.
- Scheduled and live examination sessions.
- Public/private session settings.
- Teacher-controlled late-entry setting.
- Time-limited and no-time-limit sessions.
- Student examination interface and submission.
- Automatic scoring for objectively gradable questions.
- Student-private reports and question-level review.
- Topic performance and weak-topic identification.
- Positive motivation when performance is excellent.
- Leaderboard and permitted friends' performance summaries.
- Teacher complete reports and class analytics.
- Notifications.
- Student local test-history viewing and deletion.

### Not approved or not specified as a requirement

- Full private one-to-one chat.
- A student-created Institute/coaching page.
- Public access to other students' private answers or weak topics.
- An unbounded set of new product modules beyond the agreed scope.
- A specific technology stack or AI provider.

---

## 22. Product Summary

**EDVIQUE is a connected education platform with two primary user roles — Teacher and Student — and four central pillars: Create, Connect, Conduct, and Analyze.**

Teachers create an Institute presence, generate AI-assisted assessments, distribute tests to their community, host scheduled or live examinations, and analyze student performance. Students discover and follow Institutes/Teachers, join communities and examinations, view their own detailed reports, and participate in privacy-controlled leaderboards. Both roles share discovery and community features, while role-specific permissions protect Institute management and private examination data.

> **EDVIQUE — Education, Reimagined.**  
> **Create. Connect. Conduct. Analyze.**

---

## 23. Instruction for AI Coding Agents

When using this file as project context:

1. Treat this document as the consolidated product brief, not as proof that any feature has already been implemented.
2. Preserve the two primary roles: Teacher and Student.
3. Preserve the four pillars: Create, Connect, Conduct, Analyze.
4. Keep the 11 functional modules organized as described above.
5. Do not add product features that are not approved in this brief.
6. Do not implement private one-to-one messaging unless explicitly requested later.
7. Enforce all role, Institute, session, and student-report permissions on the backend.
8. Keep student private answers and weak-topic details private from other students.
9. Use server-authoritative exam state, timers, submissions, and scoring.
10. Before choosing an implementation for an unresolved item in Section 20, identify it as an open decision and propose options rather than silently assuming a requirement.
11. If reference repositories are supplied, inspect their licenses and architecture before reusing code. Prefer learning from their workflows and adapting suitable components rather than combining entire applications blindly.
12. Keep the UI professional, responsive, and consistent across Teacher and Student portals while respecting their different roles and navigation.

**End of EDVIQUE Product Context.**
