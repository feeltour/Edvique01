import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { GlobalHeader } from '@/components/layout/GlobalHeader';
import { LenisController } from '@/components/layout/LenisProvider';
import { Button, Skeleton, ToastHost } from '@/components/ui/Primitives';
import { getScreenByPath } from '@/data/screenRegistry';

// Public & Entry (7)
import { LandingPage } from '@/screens/public/LandingPage';
const PricingPage = lazy(() =>
  import('@/screens/public/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const ChooseRolePage = lazy(() =>
  import('@/screens/public/AuthScreens').then((m) => ({ default: m.ChooseRolePage }))
);
const TeacherLoginPage = lazy(() =>
  import('@/screens/public/AuthScreens').then((m) => ({ default: m.TeacherLoginPage }))
);
const StudentLoginPage = lazy(() =>
  import('@/screens/public/AuthScreens').then((m) => ({ default: m.StudentLoginPage }))
);
const TeacherSignupPage = lazy(() =>
  import('@/screens/public/AuthScreens').then((m) => ({ default: m.TeacherSignupPage }))
);
const StudentSignupPage = lazy(() =>
  import('@/screens/public/AuthScreens').then((m) => ({ default: m.StudentSignupPage }))
);

// Teacher Portal (13)
const InstituteSetupPage = lazy(() =>
  import('@/screens/teacher/InstituteScreens').then((m) => ({ default: m.InstituteSetupPage }))
);
const InstituteManagePage = lazy(() =>
  import('@/screens/teacher/InstituteScreens').then((m) => ({ default: m.InstituteManagePage }))
);
const TeacherHomePage = lazy(() =>
  import('@/screens/teacher/TeacherHomeAndRequests').then((m) => ({
    default: m.TeacherHomePage,
  }))
);
const JoinRequestsPage = lazy(() =>
  import('@/screens/teacher/TeacherHomeAndRequests').then((m) => ({
    default: m.JoinRequestsPage,
  }))
);
const CreateTestPage = lazy(() =>
  import('@/screens/teacher/TestCreatorScreens').then((m) => ({ default: m.CreateTestPage }))
);
const TestReviewPage = lazy(() =>
  import('@/screens/teacher/TestCreatorScreens').then((m) => ({ default: m.TestReviewPage }))
);
const TestExportPage = lazy(() =>
  import('@/screens/teacher/TestCreatorScreens').then((m) => ({ default: m.TestExportPage }))
);
const HostSetupPage = lazy(() =>
  import('@/screens/teacher/LiveHostingScreens').then((m) => ({ default: m.HostSetupPage }))
);
const HostLivePage = lazy(() =>
  import('@/screens/teacher/LiveHostingScreens').then((m) => ({ default: m.HostLivePage }))
);
const TeacherCommunityPage = lazy(() =>
  import('@/screens/teacher/TeacherCommunityAndReports').then((m) => ({
    default: m.TeacherCommunityPage,
  }))
);
const GroupDetailPage = lazy(() =>
  import('@/screens/teacher/TeacherCommunityAndReports').then((m) => ({
    default: m.GroupDetailPage,
  }))
);
const TeacherReportsPage = lazy(() =>
  import('@/screens/teacher/TeacherCommunityAndReports').then((m) => ({
    default: m.TeacherReportsPage,
  }))
);
const TeacherReportDetailPage = lazy(() =>
  import('@/screens/teacher/TeacherCommunityAndReports').then((m) => ({
    default: m.TeacherReportDetailPage,
  }))
);

// Shared Discovery & Community (4)
const ExplorePage = lazy(() =>
  import('@/screens/shared/ExploreAndProfiles').then((m) => ({ default: m.ExplorePage }))
);
const InstitutePublicPage = lazy(() =>
  import('@/screens/shared/ExploreAndProfiles').then((m) => ({
    default: m.InstitutePublicPage,
  }))
);
const TeacherPublicPage = lazy(() =>
  import('@/screens/shared/ExploreAndProfiles').then((m) => ({
    default: m.TeacherPublicPage,
  }))
);
const NotificationsPage = lazy(() =>
  import('@/screens/shared/NotificationsPage').then((m) => ({ default: m.NotificationsPage }))
);

// Student Portal (8)
const StudentHomePage = lazy(() =>
  import('@/screens/student/StudentHomeAndCommunity').then((m) => ({
    default: m.StudentHomePage,
  }))
);
const StudentCommunityPage = lazy(() =>
  import('@/screens/student/StudentHomeAndCommunity').then((m) => ({
    default: m.StudentCommunityPage,
  }))
);
const StudentTestsPage = lazy(() =>
  import('@/screens/student/StudentTestsAndExam').then((m) => ({ default: m.StudentTestsPage }))
);
const JoinExamPage = lazy(() =>
  import('@/screens/student/StudentTestsAndExam').then((m) => ({ default: m.JoinExamPage }))
);
const ExamRoomPage = lazy(() =>
  import('@/screens/student/StudentTestsAndExam').then((m) => ({ default: m.ExamRoomPage }))
);
const StudentReportPage = lazy(() =>
  import('@/screens/student/StudentAnalyticsAndProfile').then((m) => ({
    default: m.StudentReportPage,
  }))
);
const LeaderboardPage = lazy(() =>
  import('@/screens/student/StudentAnalyticsAndProfile').then((m) => ({
    default: m.LeaderboardPage,
  }))
);
const StudentProfilePage = lazy(() =>
  import('@/screens/student/StudentAnalyticsAndProfile').then((m) => ({
    default: m.StudentProfilePage,
  }))
);

function RouteSkeletonFallback() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#F6F8FB] px-4 sm:px-8 py-8">
      <div className="max-w-[1180px] mx-auto space-y-6">
        <div className="space-y-2 pb-6 border-b border-[#E3E8F0]">
          <Skeleton className="h-7 w-56" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-24 rounded-xl" />
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#F6F8FB] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full rounded-2xl bg-white border border-[#E3E8F0] p-8 text-center space-y-4 shadow-[var(--edv-shadow-stage)]">
        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#F1F4F9] font-mono text-xs font-semibold text-[#42526B]">
          404 · Route unavailable
        </span>
        <h1 className="text-xl font-bold text-[#0B1324]">Screen not found</h1>
        <p className="text-sm text-[#42526B] leading-relaxed">
          This route is outside the 32 screens defined for EDVIQUE. Return to the public landing
          page, Explore directory, or press <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-[#F1F4F9] border border-[#E3E8F0]">⌘K</kbd> to jump anywhere.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <Link to="/">
            <Button variant="primary" size="sm">
              Go to Landing Page
            </Button>
          </Link>
          <Link to="/explore">
            <Button variant="secondary" size="sm">
              Explore Institutes
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

function AppShell() {
  const location = useLocation();
  const isExamRoom = location.pathname === '/exam/attempt/123';

  useEffect(() => {
    window.scrollTo(0, 0);
    const screen = getScreenByPath(location.pathname);
    document.title = screen
      ? `${screen.title} — EDVIQUE`
      : 'EDVIQUE — Education, Testing & Digital Institutes';
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#0B1324] antialiased">
        <LenisController />
        {!isExamRoom ? <GlobalHeader /> : null}

        <Suspense fallback={<RouteSkeletonFallback />}>
          <Routes>
            {/* Public & Entry (7) */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/get-started" element={<ChooseRolePage />} />
            <Route path="/teacher/login" element={<TeacherLoginPage />} />
            <Route path="/student/login" element={<StudentLoginPage />} />
            <Route path="/teacher/signup" element={<TeacherSignupPage />} />
            <Route path="/student/signup" element={<StudentSignupPage />} />

            {/* Teacher Portal (13) */}
            <Route path="/teacher/create-institute" element={<InstituteSetupPage />} />
            <Route path="/teacher/home" element={<TeacherHomePage />} />
            <Route path="/teacher/create-test" element={<CreateTestPage />} />
            <Route path="/teacher/create-test/review" element={<TestReviewPage />} />
            <Route path="/teacher/test/finalize" element={<TestExportPage />} />
            <Route path="/teacher/host/create" element={<HostSetupPage />} />
            <Route path="/teacher/host/session/123" element={<HostLivePage />} />
            <Route path="/teacher/community" element={<TeacherCommunityPage />} />
            <Route path="/groups/class10-math" element={<GroupDetailPage />} />
            <Route path="/teacher/students/requests" element={<JoinRequestsPage />} />
            <Route path="/teacher/reports" element={<TeacherReportsPage />} />
            <Route path="/teacher/reports/student-a" element={<TeacherReportDetailPage />} />
            <Route path="/teacher/institute" element={<InstituteManagePage />} />

            {/* Shared Discovery & Community (4) */}
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/@northstarlearn" element={<InstitutePublicPage />} />
            <Route path="/@teachername" element={<TeacherPublicPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />

            {/* Student Portal (8) */}
            <Route path="/student/home" element={<StudentHomePage />} />
            <Route path="/student/community" element={<StudentCommunityPage />} />
            <Route path="/student/tests" element={<StudentTestsPage />} />
            <Route path="/join/EDV-7K4P2" element={<JoinExamPage />} />
            <Route path="/exam/attempt/123" element={<ExamRoomPage />} />
            <Route path="/student/reports/123" element={<StudentReportPage />} />
            <Route path="/student/leaderboard" element={<LeaderboardPage />} />
            <Route path="/student/profile" element={<StudentProfilePage />} />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        <ToastHost />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
