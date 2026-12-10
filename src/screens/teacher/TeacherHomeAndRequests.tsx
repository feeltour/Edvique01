import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Calendar,
  Check,
  Copy,
  FilePlus2,
  Megaphone,
  Radio,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import {
  Button,
  EmptyState,
  NoticeBanner,
  StatTile,
  StatusLabel,
} from '@/components/ui/Primitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { SEED_CLASS_RECORDS } from '@/data/mockSeed';

export function TeacherHomePage() {
  const myInstitute = useEdviqueStore((s) => s.myInstitute);
  const joinRequests = useEdviqueStore((s) => s.joinRequests);
  const liveSession = useEdviqueStore((s) => s.liveSession);
  const pushToast = useEdviqueStore((s) => s.pushToast);
  const [copiedCode, setCopiedCode] = useState(false);

  const pendingCount = joinRequests.filter((r) => r.status === 'pending').length;

  const copyCode = () => {
    navigator.clipboard?.writeText(liveSession.sessionCode).catch(() => {});
    setCopiedCode(true);
    pushToast(`Copied session code ${liveSession.sessionCode}.`, 'success');
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <WorkspaceShell
      portal="teacher"
      title="Teacher Home"
      subtitle={`${myInstitute.name} (${myInstitute.handle}) · Academic operations, live examinations, and student requests.`}
      actions={
        <>
          <Link to="/teacher/create-test">
            <Button variant="primary" size="sm">
              <FilePlus2 className="w-4 h-4" strokeWidth={1.75} />
              Create Test
            </Button>
          </Link>
          <Link to="/teacher/host/create">
            <Button variant="secondary" size="sm">
              <Radio className="w-4 h-4" strokeWidth={1.75} />
              Host Live Test
            </Button>
          </Link>
        </>
      }
    >
      {/* 4 separate operational KPIs */}
      <section aria-label="Operational overview" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatTile
          label="Joined Students"
          value={myInstitute.joinedStudents ?? 0}
          note={`Separate from ${myInstitute.followers.toLocaleString('en-IN')} followers`}
          icon={<Users className="w-4 h-4" strokeWidth={1.75} />}
        />
        <StatTile
          label="Published Tests"
          value={myInstitute.publishedTestsCount}
          note="Ready for export or hosting"
          icon={<BookOpen className="w-4 h-4" strokeWidth={1.75} />}
        />
        <StatTile
          label="Upcoming Sessions"
          value={liveSession.state === 'Closed' ? 0 : 2}
          note={`Active code: ${liveSession.sessionCode}`}
          icon={<Radio className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />}
          accent
        />
        <StatTile
          label="Pending Join Requests"
          value={pendingCount}
          note={pendingCount > 0 ? 'Awaiting approval' : 'All requests reviewed'}
          icon={<UserCheck className="w-4 h-4" strokeWidth={1.75} />}
        />
      </section>

      {/* Quick Actions */}
      <section
        aria-label="Quick actions"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6"
      >
        <Link
          to="/teacher/create-test"
          className="group rounded-xl bg-white border border-[#E3E8F0] p-4 hover:border-[#1D4ED8]/45 hover:bg-[#EFF6FF]/20 transition-all flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <FilePlus2 className="w-4 h-4" strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0B1324]">Create Test</p>
            <p className="text-xs text-[#64748B] mt-0.5">Generate &amp; review paper</p>
          </div>
        </Link>

        <Link
          to="/teacher/host/create"
          className="group rounded-xl bg-white border border-[#E3E8F0] p-4 hover:border-[#1D4ED8]/45 hover:bg-[#F6F8FB] transition-all flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-lg bg-[#F1F4F9] text-[#0B1324] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Radio className="w-4 h-4" strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0B1324]">Host Live Test</p>
            <p className="text-xs text-[#64748B] mt-0.5">Schedule or start session</p>
          </div>
        </Link>

        <Link
          to="/teacher/community"
          className="group rounded-xl bg-white border border-[#E3E8F0] p-4 hover:border-[#1D4ED8]/45 hover:bg-[#F6F8FB] transition-all flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-lg bg-[#F1F4F9] text-[#0B1324] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Megaphone className="w-4 h-4" strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0B1324]">Publish Update</p>
            <p className="text-xs text-[#64748B] mt-0.5">Post to feed or group</p>
          </div>
        </Link>

        <Link
          to="/teacher/reports"
          className="group rounded-xl bg-white border border-[#E3E8F0] p-4 hover:border-[#1D4ED8]/45 hover:bg-[#F6F8FB] transition-all flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-lg bg-[#F1F4F9] text-[#0B1324] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <BarChart3 className="w-4 h-4" strokeWidth={1.75} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#0B1324]">View Reports</p>
            <p className="text-xs text-[#64748B] mt-0.5">Class &amp; student breakdown</p>
          </div>
        </Link>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Upcoming Examinations */}
        <section className="lg:col-span-5 rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E3E8F0] flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#0B1324]">Upcoming Examinations</h2>
            <Link
              to="/teacher/host/create"
              className="text-xs font-medium text-[#1D4ED8] hover:underline py-1.5 px-2 -mr-2 rounded-md inline-flex items-center"
            >
              New session
            </Link>
          </div>
          <div className="divide-y divide-[#E3E8F0]">
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#0B1324]">{liveSession.sessionName}</p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Code <span className="font-mono text-[#0B1324]">{liveSession.sessionCode}</span> ·{' '}
                    {liveSession.access} · {liveSession.durationMinutes} min
                  </p>
                </div>
                <StatusLabel
                  tone={
                    liveSession.state === 'Active'
                      ? 'success'
                      : liveSession.state === 'Scheduled'
                        ? 'info'
                        : 'neutral'
                  }
                  label={liveSession.state}
                />
              </div>
              <p className="text-xs text-[#42526B] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.75} />
                <span>
                  {liveSession.startDate} at {liveSession.startTime}
                </span>
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-2">
                <Link to="/teacher/host/session/123">
                  <Button variant="secondary" size="sm">
                    Open Live Dashboard
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={copyCode}>
                  {copiedCode ? (
                    <Check className="w-3.5 h-3.5 text-[#15803D]" strokeWidth={1.75} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                  )}
                  {copiedCode ? 'Copied' : 'Copy Code'}
                </Button>
              </div>
            </div>

            <div className="p-5 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#0B1324]">
                    Physics Mock Test 02 — Motion
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    Class 10 Batch · Private · 45 min
                  </p>
                </div>
                <StatusLabel tone="info" label="Scheduled" />
              </div>
              <p className="text-xs text-[#42526B] flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.75} />
                <span>2026-12-14 at 16:00</span>
              </p>
            </div>
          </div>
        </section>

        {/* Authorized Recent Student Activity */}
        <section className="lg:col-span-7 rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E3E8F0] flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-[#0B1324]">
                Recent Authorized Student Activity
              </h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Visible only to authorized Teachers hosting the corresponding examinations.
              </p>
            </div>
            <Link
              to="/teacher/students/requests"
              className="text-xs font-medium text-[#1D4ED8] hover:underline py-1.5 px-2 -mx-2 rounded-md inline-flex items-center"
            >
              {pendingCount} pending requests
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E3E8F0] bg-[#F6F8FB] text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                  <th className="py-2.5 px-4">Student</th>
                  <th className="py-2.5 px-4">Score</th>
                  <th className="py-2.5 px-4">Time</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8F0] text-sm">
                {SEED_CLASS_RECORDS.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F6F8FB]/80 transition-colors">
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#0B1324]">{row.name}</p>
                      <p className="text-xs font-mono text-[#64748B]">{row.handle}</p>
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-[#0B1324]">
                      {row.score} / {row.maxScore}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-xs text-[#42526B]">
                      {row.time}
                    </td>
                    <td className="py-3 px-4">
                      <StatusLabel tone="success" label={row.status} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to="/teacher/reports/student-a"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline py-1.5 px-2 -mr-2 rounded-md"
                      >
                        Inspect
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}

export function JoinRequestsPage() {
  const joinRequests = useEdviqueStore((s) => s.joinRequests);
  const myInstitute = useEdviqueStore((s) => s.myInstitute);
  const resolveJoinRequest = useEdviqueStore((s) => s.resolveJoinRequest);

  const pending = joinRequests.filter((r) => r.status === 'pending');
  const resolved = joinRequests.filter((r) => r.status !== 'pending');

  return (
    <WorkspaceShell
      portal="teacher"
      title="Student Join Requests"
      subtitle={`Review incoming Institute membership requests for ${myInstitute.name}.`}
      actions={
        <Link to="/teacher/institute">
          <Button variant="secondary" size="sm">
            Institute Overview
          </Button>
        </Link>
      }
    >
      <div className="space-y-6">
        <NoticeBanner
          tone="info"
          title="Following and Institute membership are separate"
          description={`Currently ${myInstitute.followers.toLocaleString('en-IN')} users follow your public updates, while ${(myInstitute.joinedStudents ?? 0).toLocaleString('en-IN')} students are approved Institute members. Provisional policy note: teacher approval vs optional auto-join per Institute remains configurable.`}
        />

        <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E3E8F0] flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#0B1324]">
              Pending Requests ({pending.length})
            </h2>
            <span className="text-xs text-[#64748B]">
              Accepting adds the student to your Joined Students count
            </span>
          </div>

          {pending.length === 0 ? (
            <div className="p-6">
              <EmptyState
                icon={<UserCheck className="w-5 h-5" strokeWidth={1.75} />}
                title="No pending join requests"
                description="All student membership requests have been reviewed. New requests from Explore or your public Institute page will appear here."
              />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E3E8F0] bg-[#F6F8FB] text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                    <th className="py-2.5 px-4">Student</th>
                    <th className="py-2.5 px-4">Target Batch</th>
                    <th className="py-2.5 px-4">Requested</th>
                    <th className="py-2.5 px-4">Status</th>
                    <th className="py-2.5 px-4 text-right">Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E8F0] text-sm">
                  {pending.map((req) => (
                    <tr key={req.id} className="hover:bg-[#F6F8FB]/70 transition-colors">
                      <td className="py-3.5 px-4">
                        <p className="font-medium text-[#0B1324]">{req.studentName}</p>
                        <p className="text-xs font-mono text-[#64748B]">{req.handle}</p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-[#42526B]">{req.targetBatch}</td>
                      <td className="py-3.5 px-4 text-xs text-[#64748B]">{req.requestedAt}</td>
                      <td className="py-3.5 px-4">
                        <StatusLabel tone="warning" label="Pending review" />
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => resolveJoinRequest(req.id, 'accepted')}
                          >
                            <Check className="w-3.5 h-3.5" strokeWidth={1.75} />
                            Accept
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => resolveJoinRequest(req.id, 'rejected')}
                          >
                            <X className="w-3.5 h-3.5" strokeWidth={1.75} />
                            Reject
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {resolved.length > 0 ? (
          <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E3E8F0]">
              <h2 className="text-sm font-semibold text-[#0B1324]">
                Recently Reviewed ({resolved.length})
              </h2>
            </div>
            <div className="divide-y divide-[#E3E8F0]">
              {resolved.map((req) => (
                <div
                  key={req.id}
                  className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#0B1324]">
                      {req.studentName}{' '}
                      <span className="text-xs font-mono text-[#64748B]">{req.handle}</span>
                    </p>
                    <p className="text-xs text-[#64748B]">{req.targetBatch}</p>
                  </div>
                  <StatusLabel
                    tone={req.status === 'accepted' ? 'success' : 'neutral'}
                    label={req.status === 'accepted' ? 'Accepted member' : 'Rejected'}
                  />
                </div>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </WorkspaceShell>
  );
}
