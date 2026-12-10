import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Grid,
  KeyRound,
  Search,
  Send,
  X,
} from 'lucide-react';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import {
  Button,
  EmptyState,
  Modal,
  NoticeBanner,
  SegmentedTabs,
  StatTile,
  StatusLabel,
} from '@/components/ui/Primitives';
import { EDV_EASE_OUT } from '@/components/motion/MotionPrimitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { evaluateJoinCodeEligibility } from '@/lib/domain';

interface StudentTestItem {
  id: string;
  title: string;
  institute: string;
  schedule: string;
  duration: string;
  status: 'Available' | 'Upcoming' | 'Completed';
  route: string;
  actionLabel: string;
}

const STUDENT_TEST_CATALOG: StudentTestItem[] = [
  {
    id: 'st-1',
    title: 'Weekly Mathematics Test (Chapter 1)',
    institute: 'Northstar Learning',
    schedule: 'Open now · Code EDV-7K4P2',
    duration: '60 min',
    status: 'Available',
    route: '/join/EDV-7K4P2',
    actionLabel: 'Join Test',
  },
  {
    id: 'st-2',
    title: 'Physics Mock Test 01 — Kinematics',
    institute: 'Apex Study Circle',
    schedule: 'Saturday, 11:00 AM',
    duration: '45 min',
    status: 'Upcoming',
    route: '/join/EDV-7K4P2',
    actionLabel: 'View Details',
  },
  {
    id: 'st-3',
    title: 'Mathematics — Chapter 1: Foundations & Reasoning',
    institute: 'Northstar Learning',
    schedule: 'Completed yesterday · 82%',
    duration: '42 min',
    status: 'Completed',
    route: '/student/reports/123',
    actionLabel: 'View Report',
  },
  {
    id: 'st-4',
    title: 'Foundation Algebra Practice Set',
    institute: 'BrightPath Academy',
    schedule: 'Completed Nov 24 · 90%',
    duration: '35 min',
    status: 'Completed',
    route: '/student/reports/123',
    actionLabel: 'View Report',
  },
];

export function StudentTestsPage() {
  const [statusFilter, setStatusFilter] = useState<'All' | 'Available' | 'Upcoming' | 'Completed'>(
    'All'
  );
  const [search, setSearch] = useState('');

  const filtered = STUDENT_TEST_CATALOG.filter((item) => {
    if (statusFilter !== 'All' && item.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) || item.institute.toLowerCase().includes(q)
    );
  });

  const availableCount = STUDENT_TEST_CATALOG.filter((t) => t.status === 'Available').length;
  const upcomingCount = STUDENT_TEST_CATALOG.filter((t) => t.status === 'Upcoming').length;
  const completedCount = STUDENT_TEST_CATALOG.filter((t) => t.status === 'Completed').length;

  return (
    <WorkspaceShell
      portal="student"
      title="My Tests"
      subtitle="Join available live examinations, track scheduled sessions, or open private reports for completed tests."
      actions={
        <Link to="/join/EDV-7K4P2">
          <Button variant="primary" size="sm">
            <KeyRound className="w-4 h-4" strokeWidth={1.75} />
            Join by Session Code
          </Button>
        </Link>
      }
    >
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatTile label="Available Now" value={availableCount} accent />
        <StatTile label="Upcoming" value={upcomingCount} />
        <StatTile label="Completed" value={completedCount} />
      </section>

      <div className="rounded-xl bg-white border border-[#E3E8F0] p-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <SegmentedTabs
          ariaLabel="Filter tests by status"
          value={statusFilter}
          onChange={setStatusFilter}
          options={[
            { value: 'All', label: 'All', count: STUDENT_TEST_CATALOG.length },
            { value: 'Available', label: 'Available', count: availableCount },
            { value: 'Upcoming', label: 'Upcoming', count: upcomingCount },
            { value: 'Completed', label: 'Completed', count: completedCount },
          ]}
        />

        <div className="relative sm:w-64">
          <Search
            className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search test or institute..."
            aria-label="Search tests"
            className="w-full rounded-lg border border-[#CBD5E1] pl-9 pr-3 py-2 text-sm text-[#0B1324]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="w-5 h-5" />}
          title="No tests match your filter"
          description="Clear your search query or switch back to All to inspect available and completed assessments."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearch('');
                setStatusFilter('All');
              }}
            >
              Show all tests
            </Button>
          }
        />
      ) : (
        <section className="rounded-xl bg-white border border-[#E3E8F0] divide-y divide-[#E3E8F0]">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F6F8FB]/70 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-sm font-semibold text-[#0B1324]">{item.title}</h2>
                  <StatusLabel
                    tone={
                      item.status === 'Available'
                        ? 'success'
                        : item.status === 'Upcoming'
                          ? 'info'
                          : 'neutral'
                    }
                    label={item.status}
                  />
                </div>
                <p className="text-xs text-[#64748B]">
                  {item.institute} · {item.duration} · {item.schedule}
                </p>
              </div>

              <Link to={item.route} className="shrink-0">
                <Button
                  variant={item.status === 'Available' ? 'primary' : 'secondary'}
                  size="sm"
                >
                  {item.actionLabel}
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </Button>
              </Link>
            </div>
          ))}
        </section>
      )}
    </WorkspaceShell>
  );
}

export function JoinExamPage() {
  const navigate = useNavigate();
  const liveSession = useEdviqueStore((s) => s.liveSession);
  const demoRole = useEdviqueStore((s) => s.demoRole);

  const [code, setCode] = useState(liveSession.sessionCode);
  const [simulatedRule, setSimulatedRule] = useState<
    'eligible' | 'late-allowed' | 'late-denied' | 'private-restricted'
  >('eligible');

  const eligibility = evaluateJoinCodeEligibility(code, simulatedRule);

  return (
    <WorkspaceShell
      portal="student"
      title="Join Live Examination"
      subtitle="Verify session details, timing rules, and eligibility before entering the calm examination room."
      actions={
        <Link to="/student/tests">
          <Button variant="secondary" size="sm">
            Back to My Tests
          </Button>
        </Link>
      }
    >
      <div className="max-w-2xl mx-auto space-y-6">
        <section className="rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-5 shadow-[var(--edv-shadow-stage)]">
          <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E3E8F0]">
            <div>
              <p className="text-xs font-medium text-[#64748B]">Northstar Learning · @northstarlearn</p>
              <h2 className="mt-1 text-lg font-bold text-[#0B1324]">{liveSession.sessionName}</h2>
              <p className="mt-1 text-xs text-[#42526B]">
                {liveSession.testTitle} · {liveSession.access} ·{' '}
                {liveSession.timeMode === 'Time-limited'
                  ? `${liveSession.durationMinutes} minutes`
                  : 'No time limit'}
              </p>
            </div>
            <StatusLabel
              tone={eligibility.allowed ? 'success' : 'danger'}
              label={eligibility.allowed ? 'Eligible' : 'Blocked'}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="join-code" className="block text-xs font-medium text-[#0B1324]">
                Session code
              </label>
              <input
                id="join-code"
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder="EDV-7K4P2"
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono uppercase tracking-wider text-[#0B1324]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="join-sim" className="block text-xs font-medium text-[#0B1324]">
                Demo rule state selector
              </label>
              <select
                id="join-sim"
                value={simulatedRule}
                onChange={(e) =>
                  setSimulatedRule(
                    e.target.value as
                      | 'eligible'
                      | 'late-allowed'
                      | 'late-denied'
                      | 'private-restricted'
                  )
                }
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1324]"
              >
                <option value="eligible">Eligible on time</option>
                <option value="late-allowed">Late entry allowed (grace window)</option>
                <option value="late-denied">Late entry denied (window expired)</option>
                <option value="private-restricted">Private institute restriction</option>
              </select>
            </div>
          </div>

          <NoticeBanner
            tone={eligibility.allowed ? 'success' : 'danger'}
            title={eligibility.headline}
            description={eligibility.detail}
          />

          <div className="rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-4 space-y-2 text-xs text-[#42526B]">
            <p className="font-semibold text-[#0B1324]">Before you enter</p>
            <p>
              Account status:{' '}
              <span className="font-medium text-[#0B1324]">
                {demoRole
                  ? `Signed in (${demoRole} demo)`
                  : 'Public visitor — provisional guest exam entry policy is pending'}
              </span>
            </p>
            <p>
              No camera, microphone, or invasive proctoring is requested on EDVIQUE. Once
              submitted, your detailed question review remains private to you and the authorized
              Teacher.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {!demoRole ? (
              <Link to="/student/login" className="text-xs font-medium text-[#1D4ED8] hover:underline">
                Sign in with Student account
              </Link>
            ) : (
              <span className="text-xs text-[#64748B]">Timer begins upon entering the room.</span>
            )}
            <Button
              variant="primary"
              disabled={!eligibility.allowed}
              onClick={() => navigate('/exam/attempt/123')}
            >
              Enter Examination Room
              <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
            </Button>
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}

export function ExamRoomPage() {
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const draftTest = useEdviqueStore((s) => s.draftTest);
  const examAnswers = useEdviqueStore((s) => s.examAnswers);
  const setExamAnswer = useEdviqueStore((s) => s.setExamAnswer);
  const toggleMarkForReview = useEdviqueStore((s) => s.toggleMarkForReview);
  const submitExamAttempt = useEdviqueStore((s) => s.submitExamAttempt);
  const pushToast = useEdviqueStore((s) => s.pushToast);

  const questions = draftTest.questions;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(44 * 60 + 18);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState(false);

  const currentQuestion = questions[currentIndex] ?? questions[0];
  const currentRecord = currentQuestion ? examAnswers[currentQuestion.id] : undefined;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT') return;
      if (e.key === 'ArrowRight') {
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'm' && currentQuestion) {
        toggleMarkForReview(currentQuestion.id);
      } else if (
        ['1', '2', '3', '4'].includes(e.key) &&
        currentQuestion?.options &&
        currentQuestion.options[Number(e.key) - 1]
      ) {
        setExamAnswer(currentQuestion.id, currentQuestion.options[Number(e.key) - 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [questions.length, currentQuestion, toggleMarkForReview, setExamAnswer]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const answeredCount = questions.filter((q) =>
    Boolean(examAnswers[q.id]?.selectedAnswer?.trim())
  ).length;
  const markedCount = questions.filter((q) => Boolean(examAnswers[q.id]?.markedForReview)).length;
  const unansweredCount = questions.length - answeredCount;
  const completionPct = questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  const handleConfirmSubmit = () => {
    const elapsedSeconds = Math.max(60, 60 * 60 - secondsLeft);
    const eMins = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
    const eSecs = String(elapsedSeconds % 60).padStart(2, '0');
    submitExamAttempt(`${eMins}:${eSecs}`);
    setSubmitModalOpen(false);
    navigate('/student/reports/123');
  };

  if (!currentQuestion) {
    return (
      <div className="min-h-screen bg-[#F6F8FB] flex items-center justify-center p-6">
        <div className="rounded-xl bg-white border border-[#E3E8F0] p-6 max-w-md text-center space-y-3">
          <h1 className="text-base font-semibold text-[#0B1324]">No questions in draft</h1>
          <Link to="/student/tests">
            <Button variant="primary" size="sm">
              Return to My Tests
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-[#0B1324] flex flex-col">
      {/* Dedicated distraction-free Exam Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-[#E3E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 min-h-16 py-2 flex items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#0B1324] whitespace-nowrap overflow-hidden text-ellipsis">
              {draftTest.title}
            </p>
            <p className="text-xs text-[#64748B] font-mono tabular-nums whitespace-nowrap overflow-hidden text-ellipsis">
              Q{currentIndex + 1}/{questions.length} · {answeredCount} answered
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="text-right">
              <div className="inline-flex items-center gap-1.5 font-mono tabular-nums text-sm sm:text-base font-bold text-[#0B1324]">
                <Clock className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />
                <span>
                  {mins}:{secs}
                </span>
              </div>
              <p className="text-[10px] text-[#64748B] hidden sm:block">
                Prototype timer (server-authoritative in production)
              </p>
            </div>

            <Button variant="primary" size="sm" onClick={() => setSubmitModalOpen(true)}>
              <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
              Submit Test
            </Button>
          </div>
        </div>
        {/* Calm completion progress strip */}
        <div className="h-[2px] w-full bg-[#EEF2F7]">
          <div
            className="h-full bg-[#1D4ED8] transition-[width] duration-300"
            style={{ width: `${completionPct}%` }}
          />
        </div>
      </header>

      {/* Exam Room Body */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Calm White Question Canvas */}
          <section className="lg:col-span-8 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-8 shadow-[var(--edv-shadow-stage)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentQuestion.id}
                initial={prefersReduced ? false : { opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
                transition={{ duration: 0.16, ease: EDV_EASE_OUT }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3E8F0]">
                  <div className="text-xs text-[#64748B] flex flex-wrap items-center gap-1.5">
                    <span className="font-mono font-semibold text-[#0B1324]">
                      Q{currentIndex + 1}
                    </span>
                    <span>·</span>
                    <span>{currentQuestion.type}</span>
                    <span>·</span>
                    <span>{currentQuestion.topic}</span>
                    <span>·</span>
                    <span className="font-mono text-[#0B1324]">{currentQuestion.marks} marks</span>
                  </div>

                  {currentRecord?.markedForReview ? (
                    <StatusLabel tone="warning" label="Marked for review" />
                  ) : currentRecord?.selectedAnswer ? (
                    <StatusLabel tone="success" label="Answer saved" />
                  ) : (
                    <StatusLabel tone="neutral" label="Not answered" />
                  )}
                </div>

                <h1 className="text-lg sm:text-xl font-semibold text-[#0B1324] leading-relaxed">
                  {currentQuestion.prompt}
                </h1>

                {/* Answer Controls */}
                {currentQuestion.options ? (
                  <fieldset className="space-y-2.5">
                    <legend className="sr-only">Answer choices</legend>
                    {currentQuestion.options.map((opt, idx) => {
                      const selected = currentRecord?.selectedAnswer === opt;
                      return (
                        <label
                          key={opt}
                          className={`flex items-center justify-between gap-3.5 rounded-xl border p-4 text-sm cursor-pointer transition-colors ${
                            selected
                              ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#0B1324] font-medium'
                              : 'border-[#E3E8F0] bg-white text-[#42526B] hover:border-[#94A3B8] hover:bg-[#F6F8FB]'
                          }`}
                        >
                          <span className="flex items-center gap-3.5 min-w-0">
                            <input
                              type="radio"
                              name={`q-${currentQuestion.id}`}
                              checked={selected}
                              onChange={() => setExamAnswer(currentQuestion.id, opt)}
                              className="accent-[#1D4ED8] w-4 h-4 shrink-0"
                            />
                            <span className="leading-snug">{opt}</span>
                          </span>
                          <kbd className="hidden sm:inline-block font-mono text-[11px] px-1.5 py-0.5 rounded border border-[#E3E8F0] bg-white text-[#64748B] shrink-0">
                            {idx + 1}
                          </kbd>
                        </label>
                      );
                    })}
                  </fieldset>
                ) : (
                  <div className="space-y-2">
                    <label
                      htmlFor="short-answer-input"
                      className="block text-xs font-medium text-[#42526B]"
                    >
                      Write your response (flagged for Teacher manual review after submission)
                    </label>
                    <textarea
                      id="short-answer-input"
                      rows={5}
                      value={currentRecord?.selectedAnswer ?? ''}
                      onChange={(e) => setExamAnswer(currentQuestion.id, e.target.value)}
                      placeholder="Type a clear, structured explanation..."
                      className="w-full rounded-xl border border-[#CBD5E1] px-4 py-3 text-sm text-[#0B1324]"
                    />
                  </div>
                )}

                {/* Question Action Bar */}
                <div className="pt-5 border-t border-[#E3E8F0] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => toggleMarkForReview(currentQuestion.id)}
                    >
                      <Bookmark className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {currentRecord?.markedForReview ? 'Unmark Review' : 'Mark for Review'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => pushToast('Answer state saved locally (demo).', 'info')}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Save Answer
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      disabled={currentIndex === 0}
                      onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    >
                      <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
                      Previous
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={currentIndex === questions.length - 1}
                      onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                    >
                      Next
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </Button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Desktop Right-hand Question Navigator Palette */}
          <aside className="hidden lg:block lg:col-span-4 rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-5">
            <div>
              <h2 className="text-sm font-semibold text-[#0B1324]">Question Navigator</h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Keys: <span className="font-mono">←/→</span> move ·{' '}
                <span className="font-mono">1-4</span> choose · <span className="font-mono">M</span>{' '}
                mark review
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {questions.map((q, idx) => {
                const rec = examAnswers[q.id];
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(rec?.selectedAnswer?.trim());
                const isMarked = Boolean(rec?.markedForReview);

                let btnStyle =
                  'bg-[#F6F8FB] text-[#42526B] border-[#E3E8F0] hover:border-[#94A3B8]';
                if (isCurrent) {
                  btnStyle = 'bg-[#1D4ED8] text-white border-[#1D4ED8]';
                } else if (isMarked) {
                  btnStyle = 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]';
                } else if (isAnswered) {
                  btnStyle = 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`h-10 rounded-lg border font-mono text-xs font-semibold cursor-pointer transition-colors ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <dl className="pt-4 border-t border-[#E3E8F0] space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-[#42526B]">Answered</dt>
                <dd className="font-mono font-semibold text-[#15803D]">{answeredCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#42526B]">Marked for review</dt>
                <dd className="font-mono font-semibold text-[#B45309]">{markedCount}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#42526B]">Unanswered</dt>
                <dd className="font-mono font-semibold text-[#64748B]">{unansweredCount}</dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#E3E8F0]">
              <Link to="/student/tests" className="text-xs text-[#64748B] hover:text-[#0B1324]">
                Exit without submitting (demo)
              </Link>
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile Bottom Exam Controls */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E3E8F0] px-4 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setMobilePaletteOpen(true)}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#0B1324] px-3 py-2.5 min-h-[44px] rounded-lg border border-[#CBD5E1] cursor-pointer"
        >
          <Grid className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />
          <span>
            Palette ({answeredCount}/{questions.length})
          </span>
        </button>

        <span className="text-[11px] text-[#64748B] truncate">Prototype timer</span>

        <Button variant="primary" size="sm" onClick={() => setSubmitModalOpen(true)}>
          Submit
        </Button>
      </div>

      {/* Mobile Palette Drawer */}
      {mobilePaletteOpen ? (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#0B1324]/45 flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="Question navigator"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobilePaletteOpen(false);
          }}
        >
          <div className="w-full bg-white rounded-t-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#0B1324]">Question Navigator</h2>
              <button
                type="button"
                onClick={() => setMobilePaletteOpen(false)}
                aria-label="Close navigator"
                className="p-2 rounded-lg text-[#64748B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {questions.map((q, idx) => {
                const rec = examAnswers[q.id];
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(rec?.selectedAnswer?.trim());
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setMobilePaletteOpen(false);
                    }}
                    className={`h-11 rounded-lg border font-mono text-xs font-semibold ${
                      isCurrent
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : isAnswered
                          ? 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]'
                          : 'bg-[#F6F8FB] text-[#42526B] border-[#E3E8F0]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}

      {/* Explicit Submit Confirmation Modal */}
      <Modal
        open={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        title="Submit Examination?"
        description="Review your attempt summary before submitting. You will be taken directly to your private evaluation report."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setSubmitModalOpen(false)}>
              Continue Answering
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirmSubmit}>
              Confirm &amp; Submit Test
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-sm text-[#42526B]">
          <dl className="grid grid-cols-3 gap-2 rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-3.5 text-center">
            <div>
              <dt className="text-[11px] text-[#64748B]">Answered</dt>
              <dd className="mt-1 text-lg font-bold font-mono text-[#15803D]">{answeredCount}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#64748B]">Unanswered</dt>
              <dd className="mt-1 text-lg font-bold font-mono text-[#0B1324]">{unansweredCount}</dd>
            </div>
            <div>
              <dt className="text-[11px] text-[#64748B]">For Review</dt>
              <dd className="mt-1 text-lg font-bold font-mono text-[#B45309]">{markedCount}</dd>
            </div>
          </dl>
          <p className="text-xs text-[#64748B]">
            Objective questions are scored immediately in this UI prototype; subjective responses are
            marked pending Teacher manual review.
          </p>
        </div>
      </Modal>
    </div>
  );
}
