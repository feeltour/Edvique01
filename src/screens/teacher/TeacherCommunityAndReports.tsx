import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Download,
  Heart,
  Radio,
  Search,
  Send,
  Settings,
  Share2,
  ThumbsUp,
  Users,
} from 'lucide-react';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import {
  Button,
  EmptyState,
  Modal,
  NoticeBanner,
  StatTile,
  StatusLabel,
} from '@/components/ui/Primitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { SEED_CLASS_RECORDS, SEED_SCORE_DISTRIBUTION } from '@/data/mockSeed';

export function TeacherCommunityPage() {
  const posts = useEdviqueStore((s) => s.posts);
  const joinRequests = useEdviqueStore((s) => s.joinRequests);
  const addCommunityPost = useEdviqueStore((s) => s.addCommunityPost);
  const togglePostLike = useEdviqueStore((s) => s.togglePostLike);
  const togglePostReact = useEdviqueStore((s) => s.togglePostReact);
  const pushToast = useEdviqueStore((s) => s.pushToast);

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [error, setError] = useState<string | null>(null);

  const pendingReqCount = joinRequests.filter((r) => r.status === 'pending').length;

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError('Enter both a post headline and an educational update before publishing.');
      return;
    }
    setError(null);
    addCommunityPost(title, body);
    setTitle('');
    setBody('');
  };

  return (
    <WorkspaceShell
      portal="teacher"
      title="Teacher Community"
      subtitle="Publish announcements, revision checklists, and test notices for your followers and batch groups. No private 1-to-1 messaging."
      actions={
        <Link to="/groups/class10-math">
          <Button variant="secondary" size="sm">
            <Users className="w-4 h-4" strokeWidth={1.75} />
            Open Class 10 Group
          </Button>
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Composer + Feed */}
        <div className="lg:col-span-8 space-y-5">
          <form
            onSubmit={handlePublish}
            className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3.5"
          >
            <h2 className="text-sm font-semibold text-[#0B1324]">Publish educational update</h2>
            {error ? <NoticeBanner tone="danger" title={error} /> : null}
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Headline (e.g., Chapter 2 Practice Paper Available)"
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
            <textarea
              rows={3}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Share syllabus guidance, schedule updates, or public study instructions..."
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-[#64748B]">
                Broadcasts to Institute followers (not private DMs)
              </span>
              <Button type="submit" variant="primary" size="sm">
                <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
                Publish Post
              </Button>
            </div>
          </form>

          <div className="space-y-4">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3 hover:border-[#CBD5E1] transition-colors"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] font-bold text-xs flex items-center justify-center shrink-0">
                      {post.authorInitial}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0B1324]">{post.authorName}</p>
                      <p className="text-xs text-[#64748B]">
                        <span className="font-mono">{post.authorHandle}</span> · {post.timestamp}
                      </p>
                    </div>
                  </div>
                  {post.linkedRoute ? (
                    <Link
                      to={post.linkedRoute}
                      className="text-xs font-medium text-[#1D4ED8] hover:underline shrink-0"
                    >
                      {post.linkedLabel ?? 'Open'}
                    </Link>
                  ) : null}
                </div>

                <div>
                  <h3 className="text-base font-semibold text-[#0B1324]">{post.title}</h3>
                  <p className="mt-1.5 text-sm text-[#42526B] leading-relaxed">{post.body}</p>
                </div>

                <div className="pt-3 border-t border-[#E3E8F0] flex flex-wrap items-center gap-4 text-xs">
                  <button
                    type="button"
                    onClick={() => togglePostLike(post.id)}
                    className={`inline-flex items-center gap-1.5 font-medium cursor-pointer transition-colors ${
                      post.likedByMe ? 'text-[#1D4ED8]' : 'text-[#64748B] hover:text-[#0B1324]'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      strokeWidth={1.75}
                      fill={post.likedByMe ? 'currentColor' : 'none'}
                    />
                    <span className="font-mono tabular-nums">{post.likes}</span>
                    <span>Like</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePostReact(post.id)}
                    className={`inline-flex items-center gap-1.5 font-medium cursor-pointer transition-colors ${
                      post.reactedByMe ? 'text-[#1D4ED8]' : 'text-[#64748B] hover:text-[#0B1324]'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" strokeWidth={1.75} />
                    <span className="font-mono tabular-nums">{post.reactions}</span>
                    <span>Helpful</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => pushToast('Post link copied to clipboard (demo).', 'info')}
                    className="inline-flex items-center gap-1.5 font-medium text-[#64748B] hover:text-[#0B1324] cursor-pointer transition-colors"
                  >
                    <Share2 className="w-4 h-4" strokeWidth={1.75} />
                    <span>Share</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Groups & Membership Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3">
            <h2 className="text-sm font-semibold text-[#0B1324]">Your Groups</h2>
            <div className="divide-y divide-[#E3E8F0]">
              <Link
                to="/groups/class10-math"
                className="py-3 flex items-center justify-between gap-2 hover:text-[#1D4ED8]"
              >
                <div>
                  <p className="text-sm font-medium text-[#0B1324]">Class 10 Mathematics</p>
                  <p className="text-xs text-[#64748B]">48 members · Weekly tests</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#64748B]" strokeWidth={1.75} />
              </Link>
              <Link
                to="/groups/class10-math"
                className="py-3 flex items-center justify-between gap-2 hover:text-[#1D4ED8]"
              >
                <div>
                  <p className="text-sm font-medium text-[#0B1324]">Weekly Mock Test Batch</p>
                  <p className="text-xs text-[#64748B]">112 members · Foundation</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#64748B]" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3">
            <h2 className="text-sm font-semibold text-[#0B1324]">Membership requests</h2>
            <p className="text-xs text-[#42526B]">
              <span className="font-mono font-semibold text-[#0B1324]">{pendingReqCount}</span>{' '}
              student request(s) awaiting review for Institute membership.
            </p>
            <Link to="/teacher/students/requests">
              <Button variant="secondary" size="sm" className="w-full justify-center">
                Review Join Requests
              </Button>
            </Link>
          </div>
        </aside>
      </div>
    </WorkspaceShell>
  );
}

export function GroupDetailPage() {
  const demoRole = useEdviqueStore((s) => s.demoRole);
  const posts = useEdviqueStore((s) => s.posts);
  const liveSession = useEdviqueStore((s) => s.liveSession);
  const addCommunityPost = useEdviqueStore((s) => s.addCommunityPost);
  const togglePostLike = useEdviqueStore((s) => s.togglePostLike);
  const togglePostReact = useEdviqueStore((s) => s.togglePostReact);
  const pushToast = useEdviqueStore((s) => s.pushToast);

  const [postText, setPostText] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);

  const portal: 'teacher' | 'student' = demoRole === 'student' ? 'student' : 'teacher';
  const groupPosts = posts.filter((p) => p.groupId === 'class10-math' || p.kind === 'upcoming-exam');

  const handleGroupPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postText.trim()) return;
    addCommunityPost('Class 10 Mathematics — Batch Note', postText, 'class10-math');
    setPostText('');
  };

  return (
    <WorkspaceShell
      portal={portal}
      title="Class 10 Mathematics"
      subtitle="Northstar Learning · 48 members · Structured educational batch space (no 1-to-1 private chat)."
      actions={
        <>
          {portal === 'teacher' ? (
            <Button
              variant="primary"
              size="sm"
              onClick={() =>
                pushToast('Shared Mathematics — Chapter 1 test to Class 10 Mathematics.', 'success')
              }
            >
              <Bookmark className="w-4 h-4" strokeWidth={1.75} />
              Share Test to Group
            </Button>
          ) : null}
          <Button variant="secondary" size="sm" onClick={() => setSettingsOpen(true)}>
            <Settings className="w-4 h-4" strokeWidth={1.75} />
            Group Info
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          {portal === 'teacher' ? (
            <form
              onSubmit={handleGroupPost}
              className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3"
            >
              <label htmlFor="grp-post" className="block text-xs font-semibold text-[#0B1324]">
                Post update to Class 10 Mathematics
              </label>
              <textarea
                id="grp-post"
                rows={2}
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                placeholder="Share a revision note, test announcement, or chapter schedule..."
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2 text-sm text-[#0B1324]"
              />
              <div className="flex justify-end">
                <Button type="submit" variant="primary" size="sm">
                  Post to Group
                </Button>
              </div>
            </form>
          ) : null}

          {groupPosts.map((post) => (
            <article
              key={post.id}
              className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3"
            >
              <div>
                <p className="text-xs text-[#64748B]">
                  {post.authorName} · {post.timestamp}
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#0B1324]">{post.title}</h3>
                <p className="mt-1.5 text-sm text-[#42526B] leading-relaxed">{post.body}</p>
              </div>
              <div className="pt-3 border-t border-[#E3E8F0] flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => togglePostLike(post.id)}
                  className={`inline-flex items-center gap-1.5 font-medium cursor-pointer ${
                    post.likedByMe ? 'text-[#1D4ED8]' : 'text-[#64748B]'
                  }`}
                >
                  <Heart className="w-4 h-4" strokeWidth={1.75} />
                  <span className="font-mono">{post.likes}</span>
                </button>
                <button
                  type="button"
                  onClick={() => togglePostReact(post.id)}
                  className={`inline-flex items-center gap-1.5 font-medium cursor-pointer ${
                    post.reactedByMe ? 'text-[#1D4ED8]' : 'text-[#64748B]'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" strokeWidth={1.75} />
                  <span className="font-mono">{post.reactions}</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#0B1324]">Upcoming Group Test</h2>
              <StatusLabel tone="info" label={liveSession.state} />
            </div>
            <p className="text-sm font-medium text-[#0B1324]">{liveSession.sessionName}</p>
            <p className="text-xs text-[#64748B]">
              {liveSession.startDate} at {liveSession.startTime} · Code{' '}
              <span className="font-mono text-[#0B1324]">{liveSession.sessionCode}</span>
            </p>
            <Link
              to={portal === 'teacher' ? '/teacher/host/session/123' : '/join/EDV-7K4P2'}
              className="block"
            >
              <Button variant="primary" size="sm" className="w-full justify-center">
                <Radio className="w-4 h-4" strokeWidth={1.75} />
                {portal === 'teacher' ? 'Manage Live Session' : 'Open Exam Entry'}
              </Button>
            </Link>
          </div>
        </aside>
      </div>

      <Modal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Class 10 Mathematics — Group Policy"
        description="Structured educational space managed by Northstar Learning."
        footer={
          <Button variant="primary" size="sm" onClick={() => setSettingsOpen(false)}>
            Close
          </Button>
        }
      >
        <div className="space-y-3 text-sm text-[#42526B]">
          <p>
            <strong className="text-[#0B1324]">Membership:</strong> 48 approved Institute students
            plus 2 faculty coordinators.
          </p>
          <p>
            <strong className="text-[#0B1324]">Communication scope:</strong> Group updates, shared
            tests, and reactions only. Private 1-to-1 student messaging is intentionally excluded on
            EDVIQUE.
          </p>
        </div>
      </Modal>
    </WorkspaceShell>
  );
}

export function TeacherReportsPage() {
  const pushToast = useEdviqueStore((s) => s.pushToast);
  const [selectedTest, setSelectedTest] = useState('Mathematics — Chapter 1');
  const [selectedBatch, setSelectedBatch] = useState('All Batches');
  const [hoveredBand, setHoveredBand] = useState<string | null>(null);
  const [studentQuery, setStudentQuery] = useState('');

  const maxCount = Math.max(...SEED_SCORE_DISTRIBUTION.map((d) => d.count));
  const totalSubmitted = SEED_SCORE_DISTRIBUTION.reduce((sum, d) => sum + d.count, 0);

  const filteredRecords = SEED_CLASS_RECORDS.filter((rec) => {
    const q = studentQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      rec.name.toLowerCase().includes(q) ||
      rec.handle.toLowerCase().includes(q) ||
      rec.weakTopic.toLowerCase().includes(q)
    );
  });

  const exportCsv = () => {
    const csv = [
      'Student,Handle,Score,MaxScore,AccuracyPct,Time,Status,WeakTopic',
      ...SEED_CLASS_RECORDS.map(
        (r) =>
          `${r.name},${r.handle},${r.score},${r.maxScore},${r.accuracy}%,${r.time},${r.status},"${r.weakTopic}"`
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'edvique-class-report-demo.csv';
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Exported class examination report CSV (demo data).', 'success');
  };

  const activeBandInfo = hoveredBand
    ? SEED_SCORE_DISTRIBUTION.find((d) => d.band === hoveredBand)
    : null;

  return (
    <WorkspaceShell
      portal="teacher"
      title="Teacher Reports & Class Analytics"
      subtitle="Authorized class performance overview across hosted sessions. Individual question breakdowns remain private to the student and authorized Teacher."
      actions={
        <Button variant="secondary" size="sm" onClick={exportCsv}>
          <Download className="w-4 h-4" strokeWidth={1.75} />
          Export Report (CSV)
        </Button>
      }
    >
      {/* Filters */}
      <div className="rounded-xl bg-white border border-[#E3E8F0] p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label htmlFor="rep-test" className="text-xs font-medium text-[#64748B]">
              Test:
            </label>
            <select
              id="rep-test"
              value={selectedTest}
              onChange={(e) => setSelectedTest(e.target.value)}
              className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-sm text-[#0B1324]"
            >
              <option value="Mathematics — Chapter 1">Mathematics — Chapter 1</option>
              <option value="Physics Mock Test 01">Physics Mock Test 01</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="rep-batch" className="text-xs font-medium text-[#64748B]">
              Batch:
            </label>
            <select
              id="rep-batch"
              value={selectedBatch}
              onChange={(e) => setSelectedBatch(e.target.value)}
              className="rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-sm text-[#0B1324]"
            >
              <option value="All Batches">All Batches</option>
              <option value="Class 10 Mathematics">Class 10 Mathematics</option>
              <option value="Weekly Mock Test Batch">Weekly Mock Test Batch</option>
            </select>
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            className="w-3.5 h-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={studentQuery}
            onChange={(e) => setStudentQuery(e.target.value)}
            placeholder="Filter student or topic..."
            aria-label="Filter student examination records"
            className="w-full rounded-lg border border-[#CBD5E1] pl-8 pr-3 py-1.5 text-sm text-[#0B1324]"
          />
        </div>
      </div>

      {/* 4 KPI Tiles */}
      <section aria-label="Class performance KPIs" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatTile label="Participants" value={86} note={selectedBatch} />
        <StatTile label="Submitted" value={82} note="95.3% completion" />
        <StatTile label="Class Average" value="74.8%" note={selectedTest} accent />
        <StatTile label="Pending Review" value={4} note="Subjective responses" />
      </section>

      {/* Interactive Accessible Score Distribution Bar Chart */}
      <section className="rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 className="text-sm font-semibold text-[#0B1324]">Score Distribution</h2>
            <p className="text-xs text-[#64748B]">
              Number of submitted attempts per percentage band (n = {totalSubmitted} submitted ·
              hover a bar to inspect)
            </p>
          </div>
          <span className="text-xs font-mono text-[#42526B] bg-[#F6F8FB] border border-[#E3E8F0] px-2.5 py-1 rounded-md">
            {activeBandInfo
              ? `${activeBandInfo.band}: ${activeBandInfo.count} students (${Math.round(
                  (activeBandInfo.count / totalSubmitted) * 100
                )}%)`
              : 'Y-axis: Students · X-axis: Score band'}
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 600 220"
            role="img"
            aria-label="Bar chart showing score distribution across five percentage bands: 0-40% has 4 students, 41-55% has 9 students, 56-70% has 21 students, 71-85% has 32 students, and 86-100% has 16 students."
            className="w-full min-w-[460px] h-52"
          >
            {/* Horizontal grid lines */}
            {[0, 10, 20, 30].map((tick) => {
              const y = 175 - (tick / maxCount) * 135;
              return (
                <g key={tick}>
                  <line x1={48} y1={y} x2={576} y2={y} stroke="#E3E8F0" strokeWidth={1} />
                  <text
                    x={38}
                    y={y + 4}
                    textAnchor="end"
                    fontSize="11"
                    fill="#64748B"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Interactive Bars */}
            {SEED_SCORE_DISTRIBUTION.map((item, idx) => {
              const barWidth = 68;
              const gap = 34;
              const x = 68 + idx * (barWidth + gap);
              const barHeight = (item.count / maxCount) * 135;
              const y = 175 - barHeight;
              const isHighlighted =
                hoveredBand === item.band || (!hoveredBand && item.band === '71–85%');
              return (
                <g
                  key={item.band}
                  onMouseEnter={() => setHoveredBand(item.band)}
                  onMouseLeave={() => setHoveredBand(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    rx={6}
                    fill={isHighlighted ? '#1D4ED8' : '#93C5FD'}
                    className="transition-colors duration-150"
                  />
                  <text
                    x={x + barWidth / 2}
                    y={y - 8}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="600"
                    fill="#0B1324"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {item.count}
                  </text>
                  <text
                    x={x + barWidth / 2}
                    y={198}
                    textAnchor="middle"
                    fontSize="11"
                    fill="#42526B"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {item.band}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </section>

      {/* Student Examination Records Table */}
      <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E3E8F0] flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#0B1324]">
            Student Examination Records ({filteredRecords.length})
          </h2>
          <span className="text-xs text-[#64748B]">Click any student for question-level drill-down</span>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={<Search className="w-5 h-5" />}
              title="No matching student records"
              description="Clear the search filter to see all submitted student records."
              action={
                <Button variant="secondary" size="sm" onClick={() => setStudentQuery('')}>
                  Clear filter
                </Button>
              }
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E3E8F0] bg-[#F6F8FB] text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                  <th className="py-2.5 px-4">Student</th>
                  <th className="py-2.5 px-4">Score</th>
                  <th className="py-2.5 px-4">Accuracy</th>
                  <th className="py-2.5 px-4">Time Taken</th>
                  <th className="py-2.5 px-4">Attention Area</th>
                  <th className="py-2.5 px-4 text-right">Drill-down</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E8F0] text-sm">
                {filteredRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-[#F6F8FB]/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <p className="font-medium text-[#0B1324]">{rec.name}</p>
                      <p className="text-xs font-mono text-[#64748B]">{rec.handle}</p>
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-[#0B1324]">
                      {rec.score} / {rec.maxScore}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-[#0B1324]">
                      {rec.accuracy}%
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums text-xs text-[#42526B]">
                      {rec.time}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#42526B]">{rec.weakTopic}</td>
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        to="/teacher/reports/student-a"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
                      >
                        View detail
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </WorkspaceShell>
  );
}

export function TeacherReportDetailPage() {
  const latestReport = useEdviqueStore((s) => s.latestReport);

  return (
    <WorkspaceShell
      portal="teacher"
      title="Individual Student Report — Aarav Mehta"
      subtitle={`Authorized Teacher drill-down · ${latestReport.testTitle} · Submitted attempt review.`}
      actions={
        <Link to="/teacher/reports">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
            Back to Class Reports
          </Button>
        </Link>
      }
    >
      <div className="space-y-6">
        <NoticeBanner
          tone="info"
          title="Authorized access scope"
          description="Detailed answers, mistakes, and topic diagnostics are private to the student and the authorized Teacher hosting this examination. Peers cannot inspect this data."
        />

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatTile label="Objective Score" value="91 / 100" accent />
          <StatTile label="Accuracy" value="91%" note="Objective items" />
          <StatTile label="Correct / Incorrect" value="7 / 1" note="0 unanswered" />
          <StatTile label="Time Taken" value="39 min" note="of 60 min limit" />
        </section>

        {/* Topic Breakdown */}
        <section className="rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-semibold text-[#0B1324]">Topic Performance Breakdown</h2>
          <div className="space-y-3.5">
            {[
              { topic: 'Algebra', pct: 100, tier: 'Strong' },
              { topic: 'Geometry', pct: 100, tier: 'Strong' },
              { topic: 'Statistics', pct: 50, tier: 'Needs attention' },
              { topic: 'Coordinate Geometry', pct: 100, tier: 'Strong' },
            ].map((item) => (
              <div key={item.topic} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#0B1324]">{item.topic}</span>
                  <span className="font-mono tabular-nums text-[#42526B]">
                    {item.pct}% · {item.tier}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#EEF2F7] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.pct >= 80 ? 'bg-[#15803D]' : 'bg-[#D97706]'
                    }`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Question-wise review */}
        <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E3E8F0]">
            <h2 className="text-sm font-semibold text-[#0B1324]">Question-wise Evaluation</h2>
          </div>
          <div className="divide-y divide-[#E3E8F0]">
            {latestReport.questionResults.map((qr, idx) => (
              <div key={qr.questionId} className="p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs text-[#64748B]">
                    <span className="font-mono font-semibold text-[#0B1324]">Q{idx + 1}</span> ·{' '}
                    {qr.type} · {qr.topic} · Time: {qr.timeSpentLabel}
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div className="rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-3">
                    <p className="text-[#64748B]">Student response</p>
                    <p className="mt-1 font-medium text-[#0B1324]">
                      {qr.selectedAnswer ?? 'No response submitted'}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-3">
                    <p className="text-[#64748B]">Expected / Reference key</p>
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
