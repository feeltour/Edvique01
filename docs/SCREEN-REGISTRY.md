# EDVIQUE — Complete 32-Screen Registry

Exact mapping from `EDVIQUE-Standalone-Website-Prototype-v2.html` (`screens` array) to normalized application routes.

**Totals:** 7 Public & Entry + 13 Teacher Portal + 4 Shared Discovery & Community + 8 Student Portal = **32 screens**.

## Public & Entry (7 Screens)

| # | Screen ID | Title | Group | Role | V2 URL | App Route |
|---:|---|---|---|---|---|---|
| 1 | `landing` | Public Landing Page | Public & Entry | `public` | `edvique.com` | `/` |
| 2 | `pricing` | Plans & Pricing | Public & Entry | `public` | `edvique.com/pricing` | `/pricing` |
| 3 | `choose-role` | Choose Your Role | Public & Entry | `public` | `edvique.com/get-started` | `/get-started` |
| 4 | `teacher-login` | Teacher Login | Public & Entry | `teacher` | `edvique.com/teacher/login` | `/teacher/login` |
| 5 | `student-login` | Student Login | Public & Entry | `student` | `edvique.com/student/login` | `/student/login` |
| 6 | `teacher-signup` | Teacher Sign Up | Public & Entry | `teacher` | `edvique.com/teacher/signup` | `/teacher/signup` |
| 7 | `student-signup` | Student Sign Up | Public & Entry | `student` | `edvique.com/student/signup` | `/student/signup` |

## Teacher Portal (13 Screens)

| # | Screen ID | Title | Group | Role | V2 URL | App Route |
|---:|---|---|---|---|---|---|
| 8 | `institute-setup` | Create Institute Profile | Teacher Portal | `teacher` | `app.edvique.com/teacher/create-institute` | `/teacher/create-institute` |
| 9 | `teacher-home` | Teacher Dashboard — Home | Teacher Portal | `teacher` | `app.edvique.com/teacher/home` | `/teacher/home` |
| 10 | `create-test` | Create Test — AI Test Creator | Teacher Portal | `teacher` | `app.edvique.com/teacher/create-test` | `/teacher/create-test` |
| 11 | `test-review` | Test Structure & Review | Teacher Portal | `teacher` | `app.edvique.com/teacher/create-test/review` | `/teacher/create-test/review` |
| 12 | `test-export` | Personalize, Finalize & Export | Teacher Portal | `teacher` | `app.edvique.com/teacher/test/finalize` | `/teacher/test/finalize` |
| 13 | `host-setup` | Host Live Test — Session Setup | Teacher Portal | `teacher` | `app.edvique.com/teacher/host/create` | `/teacher/host/create` |
| 14 | `host-live` | Live Session — Participants & Monitoring | Teacher Portal | `teacher` | `app.edvique.com/teacher/host/session/123` | `/teacher/host/session/123` |
| 15 | `teacher-community` | Teacher Community Feed | Teacher Portal | `teacher` | `app.edvique.com/teacher/community` | `/teacher/community` |
| 16 | `group-detail` | Group / Batch Space | Teacher Portal | `shared` | `app.edvique.com/groups/class10-math` | `/groups/class10-math` |
| 17 | `join-requests` | Institute Join Requests | Teacher Portal | `teacher` | `app.edvique.com/teacher/students/requests` | `/teacher/students/requests` |
| 18 | `teacher-reports` | Teacher Reports & Class Analytics | Teacher Portal | `teacher` | `app.edvique.com/teacher/reports` | `/teacher/reports` |
| 19 | `teacher-report-detail` | Teacher — Individual Student Report | Teacher Portal | `teacher` | `app.edvique.com/teacher/reports/student-a` | `/teacher/reports/student-a` |
| 20 | `institute-manage` | Institute Profile & Settings | Teacher Portal | `teacher` | `app.edvique.com/teacher/institute` | `/teacher/institute` |

> **Preserved Metadata Nuance:** `group-detail` remains in group **Teacher Portal** with internal `role: 'shared'`, matching the V2 prototype verbatim.

## Shared Discovery & Community (4 Screens)

| # | Screen ID | Title | Group | Role | V2 URL | App Route |
|---:|---|---|---|---|---|---|
| 21 | `explore` | Explore — Institute Discovery | Shared Discovery & Community | `shared` | `edvique.com/explore` | `/explore` |
| 22 | `institute-public` | Public Institute Profile | Shared Discovery & Community | `shared` | `edvique.com/@northstarlearn` | `/@northstarlearn` |
| 23 | `teacher-public` | Public Teacher Profile | Shared Discovery & Community | `shared` | `edvique.com/@teachername` | `/@teachername` |
| 24 | `notifications` | Notifications Center | Shared Discovery & Community | `shared` | `app.edvique.com/notifications` | `/notifications` |

## Student Portal (8 Screens)

| # | Screen ID | Title | Group | Role | V2 URL | App Route |
|---:|---|---|---|---|---|---|
| 25 | `student-home` | Student Dashboard — Home Feed | Student Portal | `student` | `app.edvique.com/student/home` | `/student/home` |
| 26 | `student-community` | Student Community — Following & Groups | Student Portal | `student` | `app.edvique.com/student/community` | `/student/community` |
| 27 | `student-tests` | My Tests — Available & Previous | Student Portal | `student` | `app.edvique.com/student/tests` | `/student/tests` |
| 28 | `join-exam` | Join Examination | Student Portal | `student` | `edvique.com/join/EDV-7K4P2` | `/join/EDV-7K4P2` |
| 29 | `exam-room` | Student Examination Room | Student Portal | `student` | `edvique.com/exam/attempt/123` | `/exam/attempt/123` |
| 30 | `student-report` | My Report — Private Performance | Student Portal | `student` | `app.edvique.com/student/reports/123` | `/student/reports/123` |
| 31 | `leaderboard` | Leaderboard & Shared Performance | Student Portal | `student` | `app.edvique.com/student/leaderboard` | `/student/leaderboard` |
| 32 | `student-profile` | Student Profile & History | Student Portal | `student` | `app.edvique.com/student/profile` | `/student/profile` |
