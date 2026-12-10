import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Lock,
  Save,
  Trash2,
  Trophy,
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
import { SpotlightCard } from '@/components/motion/MotionPrimitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { SEED_LEADERBOARD } from '@/data/mockSeed';

export function StudentReportPage() {
  const report = useEdviqueStore((s) => s.latestReport);
  const [filter, setFilter] = useState<'all' | 'incorrect' | 'correct' | 'pending-review'>('all');

  const visibleQuestions = report.questionResults.filter((qr) => {
    if (filter === 'all') return true;
    return qr.status === filter;
  });

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (Math.min(100, Math.max(0, report.accuracyPct)) / 100) * circumference;

  return (
    <WorkspaceShell
      portal="student"
      title="Private Examination Report"
      subtitle={`${report.testTitle} · ${report.instituteName} · Submitted ${report.submittedAt}`}
      actions={
        <>
          <Link to="/student/leaderboard">
            <Button variant="secondary" size="sm">
              <Trophy className="w-4 h-4" strokeWidth={1.75} />
              View Leaderboard
            </Button>
          </Link>
          <Link to="/exam/attempt/123">
            <Button variant="primary" size="sm">
              Retake Demo Exam
            </Button>
          </Link>
        </>
      }
    >
      <div className="space-y-6">
        {/* Adaptive Motivation Banner */}
        <NoticeBanner
          tone={report.motivationMode === 'encouraging-mastery' ? 'success' : 'info'}
          title={
            report.motivationMode === 'encouraging-mastery'
              ? 'Strong mastery achieved'
              : 'Constructive study focus'
          }
          description={report.motivationMessage}
        />

        {/* Core Score KPIs */}
        <section aria-label="Report summary" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatTile
            label="Objective Score"
            value={`${report.score} / ${report.maxScore}`}
            note={`${report.percentage}% evaluated`}
            accent
          />
          <StatTile
            label="Accuracy"
            value={`${report.accuracyPct}%`}
            note={`${report.correctCount} correct · ${report.incorrectCount} incorrect`}
          />
          <StatTile
            label="Unanswered / Subjective"
            value={`${report.unansweredCount} / ${report.pendingReviewCount}`}
            note="Subjective awaits manual review"
          />
          <StatTile label="Duration" value={report.durationLabel} note="Private student view" />
        </section>

        {/* Topic Breakdown + Accuracy Ring */}
        <section className="rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E3E8F0]">
            <div>
              <h2 className="text-sm font-semibold text-[#0B1324]">Topic Performance Breakdown</h2>
              <p className="text-xs text-[#64748B]">
                Only you and the authorized Teacher can see your topic diagnostics and question-level
                mistakes.
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
              <Lock className="w-3.5 h-3.5" strokeWidth={1.75} />
              Private diagnostics
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-3 flex items-center gap-4 md:flex-col md:justify-center md:text-center p-4 rounded-xl bg-[#F6F8FB] border border-[#E3E8F0]">
              <svg width="84" height="84" viewBox="0 0 84 84" className="shrink-0">
                <circle
                  cx="42"
                  cy="42"
                  r={radius}
                  fill="none"
                  stroke="#E3E8F0"
                  strokeWidth="7"
                />
                <circle
                  cx="42"
                  cy="42"
                  r={radius}
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  transform="rotate(-90 42 42)"
                />
                <text
                  x="42"
                  y="46"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="700"
                  fill="#0B1324"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {report.accuracyPct}%
                </text>
              </svg>
              <div>
                <p className="text-xs font-semibold text-[#0B1324]">Objective Accuracy</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">
                  {report.correctCount} of {report.correctCount + report.incorrectCount} graded
                </p>
              </div>
            </div>

            <div className="md:col-span-9 space-y-3.5">
              {report.topicBreakdown.map((t) => (
                <div key={t.topic} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#0B1324]">{t.topic}</span>
                    <span className="font-mono tabular-nums text-[#42526B]">
                      {t.correct}/{t.total} ({t.accuracyPct}%) ·{' '}
                      {t.tier === 'strong'
                        ? 'Strong'
                        : t.tier === 'moderate'
                          ? 'Moderate'
                          : 'Needs attention'}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EEF2F7] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-[width] duration-300 ${
                        t.tier === 'strong'
                          ? 'bg-[#15803D]'
                          : t.tier === 'moderate'
                            ? 'bg-[#1D4ED8]'
                            : 'bg-[#D97706]'
                      }`}
                      style={{ width: `${t.accuracyPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Question-wise Private Review */}
        <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E3E8F0] flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-[#0B1324]">
              Question-wise Breakdown ({visibleQuestions.length})
            </h2>
            <SegmentedTabs
              ariaLabel="Filter question breakdown"
              value={filter}
              onChange={setFilter}
              options={[
                { value: 'all', label: 'All', count: report.questionResults.length },
                {
                  value: 'incorrect',
                  label: 'Incorrect',
                  count: report.questionResults.filter((q) => q.status === 'incorrect').length,
                },
                {
                  value: 'correct',
                  label: 'Correct',
                  count: report.questionResults.filter((q) => q.status === 'correct').length,
                },
                {
                  value: 'pending-review',
                  label: 'Manual Review',
                  count: report.questionResults.filter((q) => q.status === 'pending-review').length,
                },
              ]}
            />
          </div>

          <div className="divide-y divide-[#E3E8F0]">
            {visibleQuestions.map((qr, idx) => (
              <div key={qr.questionId} className="p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#64748B]">
                    <span className="font-mono font-semibold text-[#0B1324]">Q{idx + 1}</span> ·{' '}
                    {qr.type} · {qr.topic} · {qr.timeSpentLabel}
                  </span>
                  <StatusLabel
                    tone={
                      qr.status === 'correct'
                        ? 'success'
                        : qr.status === 'pending-review'
                          ? 'warning'
                          : qr.status === 'incorrect'
                            ? 'danger'
                            : 'neutral'
                    }
                    label={
                      qr.status === 'correct'
                        ? `Correct (${qr.marksEarned}/${qr.marks})`
                        : qr.status === 'pending-review'
                          ? 'Manual review pending'
                          : qr.status === 'incorrect'
                            ? `Incorrect (0/${qr.marks})`
                            : 'Unanswered'
                    }
                  />
                </div>
                <p className="text-sm font-medium text-[#0B1324]">{qr.prompt}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-3">
                    <p className="text-[#64748B]">Your answer</p>
                    <p className="mt-1 font-medium text-[#0B1324]">
                      {qr.selectedAnswer ?? 'Not answered'}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-3">
                    <p className="text-[#64748B]">Correct / Reference answer</p>
                    <p className="mt-1 font-medium text-[#0B1324]">{qr.correctAnswer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}

export function LeaderboardPage() {
  const [scope, setScope] = useState<'This test' | 'This group'>('This test');
  const topThree = SEED_LEADERBOARD.slice(0, 3);

  return (
    <WorkspaceShell
      portal="student"
      title="Leaderboard"
      subtitle="Shared standings displaying permitted summary fields only."
      actions={
        <Link to="/student/reports/123">
          <Button variant="secondary" size="sm">
            My Private Report
          </Button>
        </Link>
      }
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SegmentedTabs
            ariaLabel="Leaderboard scope"
            value={scope}
            onChange={setScope}
            options={[
              { value: 'This test', label: 'This test' },
              { value: 'This group', label: 'This group' },
            ]}
          />
          <span className="text-xs text-[#64748B]">
            Scope: {scope === 'This test' ? 'Weekly Mathematics Test' : 'Class 10 Mathematics'}
          </span>
        </div>

        {/* Top 3 Podium Cards */}
        <section aria-label="Top three standings" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {topThree.map((entry) => (
            <SpotlightCard
              key={entry.rank}
              className={`p-5 space-y-2 ${
                entry.rank === 1 ? 'border-[#1D4ED8]' : 'border-[#E3E8F0]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#64748B]">
                  Rank #{entry.rank}
                </span>
                {entry.rank === 1 ? (
                  <Trophy className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />
                ) : (
                  <Award className="w-4 h-4 text-[#64748B]" strokeWidth={1.75} />
                )}
              </div>
              <p className="text-base font-bold text-[#0B1324]">{entry.name}</p>
              <p className="text-xl font-bold font-mono tabular-nums text-[#1D4ED8]">
                {entry.score}{' '}
                <span className="text-xs font-normal text-[#64748B]">/ {entry.maxScore}</span>
              </p>
              <p className="text-xs text-[#64748B]">
                {entry.status} · Time: {entry.timeLabel}
              </p>
            </SpotlightCard>
          ))}
        </section>

        {/* Full Standings Table */}
        <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E3E8F0] flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#0B1324]">Full Standings</h2>
            <span className="text-xs text-[#64748B]">
              Permitted fields: Rank, Student, Score, Status, Time
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E3E8F0] bg-[#F6F8FB] text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                  <th className="py-2.5 px-4">Rank</th>
                  <th className="py-2.5 px-4">Student</th>
                  <th className="py-2.5 px-4">Score</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4">Time (if shared)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8F0] text-sm">
                {SEED_LEADERBOARD.map((row) => (
                  <tr
                    key={row.rank}
                    className={
                      row.isYou ? 'bg-[#EFF6FF]/60 font-medium' : 'hover:bg-[#F6F8FB]/70'
                    }
                  >
                    <td className="py-3.5 px-4 font-mono tabular-nums text-[#0B1324]">
                      #{row.rank}
                    </td>
                    <td className="py-3.5 px-4 text-[#0B1324]">{row.name}</td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-[#0B1324]">
                      {row.score} / {row.maxScore}
                    </td>
                    <td className="py-3.5 px-4">
                      <StatusLabel tone="success" label={row.status} />
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-[#42526B]">
                      {row.timeLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Privacy & Provisional Policy Notices */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <NoticeBanner
            tone="info"
            title="Privacy boundary protected"
            description="Peers on the leaderboard cannot view your individual answers, wrong questions, or weak-topic diagnostics."
          />
          <NoticeBanner
            tone="warning"
            title="Provisional ranking policy"
            description="Final leaderboard scope (per-test vs group/institute) and tie-breaker criteria (submission time vs accuracy) remain configurable product decisions."
          />
        </div>
      </div>
    </WorkspaceShell>
  );
}

export function StudentProfilePage() {
  const studentProfile = useEdviqueStore((s) => s.studentProfile);
  const localHistory = useEdviqueStore((s) => s.localHistory);
  const updateStudentProfile = useEdviqueStore((s) => s.updateStudentProfile);
  const clearLocalHistory = useEdviqueStore((s) => s.clearLocalHistory);

  const [displayName, setDisplayName] = useState(studentProfile.displayName);
  const [username, setUsername] = useState(studentProfile.username);
  const [bio, setBio] = useState(studentProfile.bio);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const initials = (displayName.trim() || 'ST')
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? '')
      .join('');
    updateStudentProfile({
      displayName: displayName.trim() || studentProfile.displayName,
      username: username.trim().startsWith('@') ? username.trim() : `@${username.trim()}`,
      bio: bio.trim(),
      avatarInitials: initials || 'ST',
    });
  };

  return (
    <WorkspaceShell
      portal="student"
      title="Student Profile & Local History"
      subtitle="Manage your personal student identity and browser-local previous test history. Student accounts cannot create Institutes."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Editable Student Identity */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-center gap-3.5 pb-4 border-b border-[#E3E8F0]">
            <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-bold text-base flex items-center justify-center shrink-0">
              {studentProfile.avatarInitials}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0B1324]">{studentProfile.displayName}</p>
              <p className="text-xs font-mono text-[#64748B]">
                {studentProfile.username} · Student account
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="sp-name" className="block text-xs font-medium text-[#0B1324]">
              Display name
            </label>
            <input
              id="sp-name"
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="sp-user" className="block text-xs font-medium text-[#0B1324]">
              Username
            </label>
            <input
              id="sp-user"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono text-[#0B1324]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="sp-bio" className="block text-xs font-medium text-[#0B1324]">
              Learning bio
            </label>
            <textarea
              id="sp-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
          </div>

          <Button type="submit" variant="primary" size="sm" className="w-full justify-center">
            <Save className="w-4 h-4" strokeWidth={1.75} />
            Save Profile
          </Button>
        </form>

        {/* Personal Previous Test History */}
        <section className="lg:col-span-7 space-y-4">
          <div className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E3E8F0] flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-[#0B1324]">
                  Personal Previous Test History ({localHistory.length})
                </h2>
                <p className="text-xs text-[#64748B]">
                  Stored locally in your browser for quick personal reference.
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                disabled={localHistory.length === 0}
                onClick={() => setDeleteModalOpen(true)}
              >
                <Trash2 className="w-3.5 h-3.5 text-[#B91C1C]" strokeWidth={1.75} />
                Delete Local History
              </Button>
            </div>

            {localHistory.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  icon={<CheckCircle2 className="w-5 h-5" strokeWidth={1.75} />}
                  title="Local browser history is empty"
                  description="You cleared your browser-local list. Authoritative submitted examination records held by Institutes for Teacher reporting remain intact."
                  action={
                    <Link to="/student/tests">
                      <Button variant="primary" size="sm">
                        Browse Available Tests
                      </Button>
                    </Link>
                  }
                />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[#E3E8F0] bg-[#F6F8FB] text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                      <th className="py-2.5 px-4">Test</th>
                      <th className="py-2.5 px-4">Date</th>
                      <th className="py-2.5 px-4">Score</th>
                      <th className="py-2.5 px-4 text-right">Report</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3E8F0] text-sm">
                    {localHistory.map((item) => (
                      <tr key={item.id} className="hover:bg-[#F6F8FB]/70 transition-colors">
                        <td className="py-3.5 px-4">
                          <p className="font-medium text-[#0B1324]">{item.testTitle}</p>
                          <p className="text-xs text-[#64748B]">{item.instituteName}</p>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[#64748B]">{item.dateLabel}</td>
                        <td className="py-3.5 px-4 font-mono tabular-nums text-[#0B1324]">
                          {item.scoreLabel} ({item.percentage}%)
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <Link
                            to={item.reportPath}
                            className="text-xs font-medium text-[#1D4ED8] hover:underline"
                          >
                            Open
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <NoticeBanner
            tone="info"
            title="Important data boundary"
            description="Clearing your personal local test history removes it only from your personal browser view. It does NOT erase authoritative server-side submitted examination records retained for Teacher grading and institutional reporting."
          />
        </section>
      </div>

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Personal Local Test History?"
        description="Please review what this action removes before confirming."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                clearLocalHistory();
                setDeleteModalOpen(false);
              }}
            >
              Confirm Delete Local History
            </Button>
          </>
        }
      >
        <p className="text-sm text-[#42526B] leading-relaxed">
          This clears the personal test history list stored in your browser. It{' '}
          <strong className="text-[#0B1324]">
            does not delete authoritative server-side submitted exam records
          </strong>{' '}
          used by Teachers and Institutes for official reporting.
        </p>
      </Modal>
    </WorkspaceShell>
  );
}
