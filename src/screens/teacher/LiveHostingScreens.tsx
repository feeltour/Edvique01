import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Check,
  Clock,
  Copy,
  Power,
  Radio,
  RefreshCw,
} from 'lucide-react';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import {
  Button,
  Modal,
  NoticeBanner,
  SegmentedTabs,
  StatTile,
  StatusLabel,
} from '@/components/ui/Primitives';
import { BorderBeam } from '@/components/motion/MotionPrimitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import type { LiveSessionConfig } from '@/types/edvique';

export function HostSetupPage() {
  const navigate = useNavigate();
  const draftTest = useEdviqueStore((s) => s.draftTest);
  const liveSession = useEdviqueStore((s) => s.liveSession);
  const updateLiveSession = useEdviqueStore((s) => s.updateLiveSession);
  const pushToast = useEdviqueStore((s) => s.pushToast);

  const [selectedTest, setSelectedTest] = useState(draftTest.title);
  const [sessionName, setSessionName] = useState(liveSession.sessionName);
  const [access, setAccess] = useState<LiveSessionConfig['access']>(liveSession.access);
  const [startMode, setStartMode] = useState<LiveSessionConfig['startMode']>(
    liveSession.startMode
  );
  const [startDate, setStartDate] = useState(liveSession.startDate);
  const [startTime, setStartTime] = useState(liveSession.startTime);
  const [allowOnTimeJoin, setAllowOnTimeJoin] = useState(liveSession.allowOnTimeJoin);
  const [allowLateJoining, setAllowLateJoining] = useState(liveSession.allowLateJoining);
  const [lateGracePeriod, setLateGracePeriod] = useState(liveSession.lateGracePeriod);
  const [lateDurationPolicy, setLateDurationPolicy] = useState<
    LiveSessionConfig['lateDurationPolicy']
  >(liveSession.lateDurationPolicy);
  const [timeMode, setTimeMode] = useState<LiveSessionConfig['timeMode']>(liveSession.timeMode);
  const [durationMinutes, setDurationMinutes] = useState(liveSession.durationMinutes);
  const [error, setError] = useState<string | null>(null);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sessionName.trim()) {
      setError('Enter a session name so students can recognize this examination.');
      return;
    }
    if (timeMode === 'Time-limited' && (!Number.isFinite(durationMinutes) || durationMinutes < 5)) {
      setError('Time-limited sessions must have a duration of at least 5 minutes.');
      return;
    }
    setError(null);
    updateLiveSession({
      testTitle: selectedTest,
      sessionName: sessionName.trim(),
      access,
      startMode,
      startDate,
      startTime,
      allowOnTimeJoin,
      allowLateJoining,
      lateGracePeriod,
      lateDurationPolicy,
      timeMode,
      durationMinutes: Number(durationMinutes) || 60,
      state: startMode === 'Publish / start now' ? 'Active' : 'Scheduled',
    });
    pushToast('Live examination session configured in demo state.', 'success');
    navigate('/teacher/host/session/123');
  };

  return (
    <WorkspaceShell
      portal="teacher"
      title="Host Live Test"
      subtitle="Create a live examination session from a saved test. Configure access, schedule, duration, and late-entry policy."
      actions={
        <Link to="/teacher/host/session/123">
          <Button variant="secondary" size="sm">
            Open Current Session ({liveSession.sessionCode})
          </Button>
        </Link>
      }
    >
      <form onSubmit={handlePublish} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-6">
          {error ? <NoticeBanner tone="danger" title={error} /> : null}

          <div className="space-y-4">
            <h2 className="text-base font-semibold text-[#0B1324]">
              1. Select test &amp; session identity
            </h2>

            <div className="space-y-1.5">
              <label htmlFor="hs-test" className="block text-xs font-medium text-[#0B1324]">
                Source examination paper
              </label>
              <select
                id="hs-test"
                value={selectedTest}
                onChange={(e) => setSelectedTest(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1324]"
              >
                <option value={draftTest.title}>{draftTest.title}</option>
                <option value="Physics Mock Test 01 — Kinematics">
                  Physics Mock Test 01 — Kinematics
                </option>
                <option value="Foundation Algebra Practice Set">
                  Foundation Algebra Practice Set
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="hs-name" className="block text-xs font-medium text-[#0B1324]">
                  Session name
                </label>
                <input
                  id="hs-name"
                  type="text"
                  value={sessionName}
                  onChange={(e) => setSessionName(e.target.value)}
                  placeholder="e.g., Weekly Mathematics Test"
                  className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
                />
              </div>

              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#0B1324]">Access mode</span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Public', 'Private'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setAccess(mode)}
                      className={`rounded-lg border px-3 py-2.5 text-sm font-medium cursor-pointer transition-colors ${
                        access === mode
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'border-[#CBD5E1] bg-white text-[#42526B] hover:bg-[#F6F8FB]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-[#E3E8F0] space-y-4">
            <h2 className="text-base font-semibold text-[#0B1324]">2. Schedule &amp; timing</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['Schedule for later', 'Publish / start now'] as const).map((mode) => (
                <label
                  key={mode}
                  className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                    startMode === mode
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                      : 'border-[#E3E8F0] text-[#42526B] hover:bg-[#F6F8FB]'
                  }`}
                >
                  <span>{mode}</span>
                  <input
                    type="radio"
                    name="start-mode"
                    checked={startMode === mode}
                    onChange={() => setStartMode(mode)}
                    className="accent-[#1D4ED8]"
                  />
                </label>
              ))}
            </div>

            {startMode === 'Schedule for later' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="hs-date" className="block text-xs font-medium text-[#0B1324]">
                    Start date
                  </label>
                  <input
                    id="hs-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="hs-time" className="block text-xs font-medium text-[#0B1324]">
                    Start time
                  </label>
                  <input
                    id="hs-time"
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
              </div>
            ) : null}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#0B1324]">Time mode</span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Time-limited', 'No time limit'] as const).map((tm) => (
                    <button
                      key={tm}
                      type="button"
                      onClick={() => setTimeMode(tm)}
                      className={`rounded-lg border px-3 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                        timeMode === tm
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'border-[#CBD5E1] bg-white text-[#42526B] hover:bg-[#F6F8FB]'
                      }`}
                    >
                      {tm}
                    </button>
                  ))}
                </div>
              </div>

              {timeMode === 'Time-limited' ? (
                <div className="space-y-1.5">
                  <label htmlFor="hs-dur" className="block text-xs font-medium text-[#0B1324]">
                    Duration (minutes)
                  </label>
                  <input
                    id="hs-dur"
                    type="number"
                    min={5}
                    max={240}
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(Number(e.target.value))}
                    className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm font-mono"
                  />
                </div>
              ) : null}
            </div>
          </div>

          <div className="pt-5 border-t border-[#E3E8F0] space-y-4">
            <h2 className="text-base font-semibold text-[#0B1324]">
              3. Entry &amp; late-joining rules
            </h2>

            <div className="space-y-2.5">
              <label className="flex items-center gap-2.5 text-sm text-[#0B1324] cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowOnTimeJoin}
                  onChange={(e) => setAllowOnTimeJoin(e.target.checked)}
                  className="accent-[#1D4ED8]"
                />
                <span>Allow on-time joining at scheduled start</span>
              </label>

              <label className="flex items-center gap-2.5 text-sm text-[#0B1324] cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowLateJoining}
                  onChange={(e) => setAllowLateJoining(e.target.checked)}
                  className="accent-[#1D4ED8]"
                />
                <span>Allow late joining within configured grace period</span>
              </label>
            </div>

            {allowLateJoining ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label htmlFor="hs-grace" className="block text-xs font-medium text-[#0B1324]">
                    Grace window
                  </label>
                  <select
                    id="hs-grace"
                    value={lateGracePeriod}
                    onChange={(e) => setLateGracePeriod(e.target.value)}
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="5 minutes">5 minutes</option>
                    <option value="10 minutes">10 minutes</option>
                    <option value="15 minutes">15 minutes</option>
                    <option value="30 minutes">30 minutes</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="hs-late-policy"
                    className="block text-xs font-medium text-[#0B1324]"
                  >
                    Late-entrant timer policy (configurable)
                  </label>
                  <select
                    id="hs-late-policy"
                    value={lateDurationPolicy}
                    onChange={(e) =>
                      setLateDurationPolicy(
                        e.target.value as LiveSessionConfig['lateDurationPolicy']
                      )
                    }
                    className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="Pending product decision (configurable)">
                      Pending product decision (configurable)
                    </option>
                    <option value="Full duration">Full duration from student entry</option>
                    <option value="Remaining session time">Remaining session window only</option>
                  </select>
                </div>
              </div>
            ) : null}
          </div>

          <div className="pt-4 border-t border-[#E3E8F0] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#64748B]">
              Session code <span className="font-mono text-[#0B1324]">{liveSession.sessionCode}</span>{' '}
              will be ready immediately.
            </span>
            <Button type="submit" variant="primary">
              <Radio className="w-4 h-4" strokeWidth={1.75} />
              Publish Session &amp; Open Live Dashboard
            </Button>
          </div>
        </div>

        {/* Summary & Governance sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3">
            <h3 className="text-sm font-semibold text-[#0B1324]">Session configuration summary</h3>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#64748B]">Access</dt>
                <dd className="font-medium text-[#0B1324]">{access}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#64748B]">Schedule</dt>
                <dd className="font-medium text-[#0B1324]">
                  {startMode === 'Publish / start now' ? 'Immediate' : `${startDate} ${startTime}`}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#64748B]">Timer</dt>
                <dd className="font-mono text-[#0B1324]">
                  {timeMode === 'Time-limited' ? `${durationMinutes} min` : 'Untimed'}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#64748B]">Late joining</dt>
                <dd className="font-medium text-[#0B1324]">
                  {allowLateJoining ? `Allowed (${lateGracePeriod})` : 'Disabled'}
                </dd>
              </div>
            </dl>
          </div>

          <NoticeBanner
            tone="warning"
            title="Provisional product policy"
            description="Whether late entrants receive full exam duration or remaining session time is still an open decision—kept configurable here. Authoritative countdown enforcement runs server-side in production."
          />
        </aside>
      </form>
    </WorkspaceShell>
  );
}

export function HostLivePage() {
  const liveSession = useEdviqueStore((s) => s.liveSession);
  const refreshLiveParticipants = useEdviqueStore((s) => s.refreshLiveParticipants);
  const closeLiveSession = useEdviqueStore((s) => s.closeLiveSession);
  const pushToast = useEdviqueStore((s) => s.pushToast);

  const [copied, setCopied] = useState(false);
  const [closeModalOpen, setCloseModalOpen] = useState(false);
  const [attemptFilter, setAttemptFilter] = useState<
    'All' | 'Submitted' | 'In progress' | 'Pending'
  >('All');

  const registeredCount = liveSession.participants.length;
  const joinedCount = liveSession.participants.filter((p) => p.joinStatus !== 'Not joined').length;
  const inProgressCount = liveSession.participants.filter(
    (p) => p.attemptStatus === 'In progress'
  ).length;
  const submittedCount = liveSession.participants.filter(
    (p) => p.attemptStatus === 'Submitted'
  ).length;

  const visibleParticipants =
    attemptFilter === 'All'
      ? liveSession.participants
      : liveSession.participants.filter((p) => p.attemptStatus === attemptFilter);

  const copyJoinDetails = () => {
    const link = `${window.location.origin}/join/${liveSession.sessionCode}`;
    navigator.clipboard?.writeText(link).catch(() => {});
    setCopied(true);
    pushToast(`Copied join link for session ${liveSession.sessionCode}.`, 'success');
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <WorkspaceShell
      portal="teacher"
      title={liveSession.sessionName}
      subtitle={`${liveSession.testTitle} · Calm operational monitor (no student chat, voice, or invasive proctoring).`}
      actions={
        <>
          <Button variant="secondary" size="sm" onClick={refreshLiveParticipants}>
            <RefreshCw className="w-4 h-4" strokeWidth={1.75} />
            Refresh Status
          </Button>
          {liveSession.state !== 'Closed' ? (
            <Button variant="danger" size="sm" onClick={() => setCloseModalOpen(true)}>
              <Power className="w-4 h-4" strokeWidth={1.75} />
              End / Close Session
            </Button>
          ) : null}
        </>
      }
    >
      {/* Session Code & State Bar */}
      <section className="relative rounded-xl bg-white border border-[#E3E8F0] p-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {liveSession.state === 'Active' ? <BorderBeam /> : null}
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusLabel
              tone={
                liveSession.state === 'Active'
                  ? 'success'
                  : liveSession.state === 'Scheduled'
                    ? 'info'
                    : 'neutral'
              }
              label={`Session ${liveSession.state}`}
            />
            <span className="text-xs text-[#64748B]">
              {liveSession.access} ·{' '}
              {liveSession.timeMode === 'Time-limited'
                ? `${liveSession.durationMinutes} min`
                : 'No time limit'}
            </span>
          </div>
          <p className="text-xs text-[#42526B] flex items-center gap-1.5 pt-1">
            <Clock className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.75} />
            <span>
              Scheduled: {liveSession.startDate} at {liveSession.startTime} · Late-entry policy:{' '}
              {liveSession.lateDurationPolicy}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] px-3.5 py-2">
            <p className="text-[11px] text-[#64748B]">Session code</p>
            <p className="text-base font-bold font-mono tracking-wider text-[#0B1324]">
              {liveSession.sessionCode}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={copyJoinDetails}>
            {copied ? (
              <Check className="w-4 h-4 text-[#15803D]" strokeWidth={1.75} />
            ) : (
              <Copy className="w-4 h-4" strokeWidth={1.75} />
            )}
            {copied ? 'Link Copied' : 'Copy Join Link'}
          </Button>
          <Link to="/teacher/reports">
            <Button variant="primary" size="sm">
              <BarChart3 className="w-4 h-4" strokeWidth={1.75} />
              View Reports
            </Button>
          </Link>
        </div>
      </section>

      {/* 4 Live Operational KPIs */}
      <section aria-label="Session counts" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatTile label="Registered / Invited" value={registeredCount} />
        <StatTile label="Joined" value={joinedCount} accent />
        <StatTile label="In Progress" value={inProgressCount} />
        <StatTile label="Submitted" value={submittedCount} />
      </section>

      {/* Participant Status Table */}
      <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E3E8F0] flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[#0B1324]">
              Live participant status (simulated demo data)
            </h2>
            <Link
              to="/join/EDV-7K4P2"
              className="text-xs font-medium text-[#1D4ED8] hover:underline"
            >
              Preview student join page →
            </Link>
          </div>

          <SegmentedTabs
            ariaLabel="Filter participants by status"
            value={attemptFilter}
            onChange={setAttemptFilter}
            options={[
              { value: 'All', label: 'All', count: liveSession.participants.length },
              { value: 'Submitted', label: 'Submitted', count: submittedCount },
              { value: 'In progress', label: 'In progress', count: inProgressCount },
              {
                value: 'Pending',
                label: 'Pending',
                count: liveSession.participants.filter((p) => p.attemptStatus === 'Pending').length,
              },
            ]}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E3E8F0] bg-[#F6F8FB] text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="py-2.5 px-4">Student</th>
                <th className="py-2.5 px-4">Join Status</th>
                <th className="py-2.5 px-4">Attempt Status</th>
                <th className="py-2.5 px-4">Time Spent</th>
                <th className="py-2.5 px-4">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E8F0] text-sm">
              {visibleParticipants.map((p) => (
                <tr key={p.id} className="hover:bg-[#F6F8FB]/70 transition-colors">
                  <td className="py-3.5 px-4">
                    <p className="font-medium text-[#0B1324]">{p.name}</p>
                    <p className="text-xs font-mono text-[#64748B]">{p.handle}</p>
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusLabel
                      tone={
                        p.joinStatus === 'Joined on time'
                          ? 'success'
                          : p.joinStatus === 'Late entry'
                            ? 'warning'
                            : 'neutral'
                      }
                      label={p.joinStatus}
                    />
                  </td>
                  <td className="py-3.5 px-4">
                    <StatusLabel
                      tone={
                        p.attemptStatus === 'Submitted'
                          ? 'success'
                          : p.attemptStatus === 'In progress'
                            ? 'info'
                            : 'neutral'
                      }
                      label={p.attemptStatus}
                    />
                  </td>
                  <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-[#42526B]">
                    {p.timeSpent}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-24 h-2 rounded-full bg-[#EEF2F7] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-[width] duration-300 ${
                            p.progressPct >= 100 ? 'bg-[#15803D]' : 'bg-[#1D4ED8]'
                          }`}
                          style={{ width: `${p.progressPct}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono tabular-nums text-[#42526B]">
                        {p.progressPct}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Modal
        open={closeModalOpen}
        onClose={() => setCloseModalOpen(false)}
        title="End / Close Live Session?"
        description="Closing the session prevents new student entries and finalizes active attempts in production."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setCloseModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                closeLiveSession();
                setCloseModalOpen(false);
              }}
            >
              Confirm Close Session
            </Button>
          </>
        }
      >
        <p className="text-sm text-[#42526B] leading-relaxed">
          Currently <strong className="text-[#0B1324]">{inProgressCount}</strong> participant(s) are
          marked in progress and <strong className="text-[#0B1324]">{submittedCount}</strong> have
          submitted. This action updates the local demo session state immediately.
        </p>
      </Modal>
    </WorkspaceShell>
  );
}
