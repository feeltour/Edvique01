import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Compass,
  Heart,
  Share2,
  ThumbsUp,
  Users,
} from 'lucide-react';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import { Button, SegmentedTabs, StatTile, StatusLabel } from '@/components/ui/Primitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';

export function StudentHomePage() {
  const followedHandles = useEdviqueStore((s) => s.followedHandles);
  const joinRequestedHandles = useEdviqueStore((s) => s.joinRequestedHandles);
  const localHistory = useEdviqueStore((s) => s.localHistory);
  const posts = useEdviqueStore((s) => s.posts);
  const liveSession = useEdviqueStore((s) => s.liveSession);
  const studentProfile = useEdviqueStore((s) => s.studentProfile);
  const togglePostLike = useEdviqueStore((s) => s.togglePostLike);
  const togglePostReact = useEdviqueStore((s) => s.togglePostReact);

  return (
    <WorkspaceShell
      portal="student"
      title={`Welcome back, ${studentProfile.displayName}`}
      subtitle="Your upcoming examinations, followed institute updates, and private performance insights."
      actions={
        <>
          <Link to="/join/EDV-7K4P2">
            <Button variant="primary" size="sm">
              <ClipboardList className="w-4 h-4" strokeWidth={1.75} />
              Join Live Test
            </Button>
          </Link>
          <Link to="/explore">
            <Button variant="secondary" size="sm">
              <Compass className="w-4 h-4" strokeWidth={1.75} />
              Explore Institutes
            </Button>
          </Link>
        </>
      }
    >
      {/* Student summary stats (zero Teacher controls) */}
      <section aria-label="Student learning overview" className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatTile
          label="Following"
          value={followedHandles.length}
          note="Institutes & educators in your feed"
          icon={<Users className="w-4 h-4" strokeWidth={1.75} />}
        />
        <StatTile
          label="Joined Institutes"
          value={1 + joinRequestedHandles.length}
          note="1 active member · Northstar Learning"
          icon={<CheckCircle2 className="w-4 h-4" strokeWidth={1.75} />}
        />
        <StatTile
          label="Tests Attempted"
          value={localHistory.length}
          note="Private reports available"
          icon={<BarChart3 className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />}
          accent
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Upcoming Tests + Continue Learning */}
        <div className="lg:col-span-5 space-y-5">
          <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E3E8F0] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#0B1324]">Upcoming Examinations</h2>
              <Link to="/student/tests" className="text-xs font-medium text-[#1D4ED8] hover:underline">
                View all
              </Link>
            </div>
            <div className="divide-y divide-[#E3E8F0]">
              <div className="p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#0B1324]">{liveSession.sessionName}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Northstar Learning · {liveSession.durationMinutes} min · Code{' '}
                      <span className="font-mono text-[#0B1324]">{liveSession.sessionCode}</span>
                    </p>
                  </div>
                  <StatusLabel tone="success" label="Open" />
                </div>
                <p className="text-xs text-[#42526B] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.75} />
                  <span>
                    {liveSession.startDate} at {liveSession.startTime}
                  </span>
                </p>
                <div className="pt-1">
                  <Link to="/join/EDV-7K4P2">
                    <Button variant="primary" size="sm">
                      Join Test
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="p-5 space-y-1.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#0B1324]">Physics Mock Test 01</p>
                    <p className="text-xs text-[#64748B] mt-0.5">Apex Study Circle · 45 min</p>
                  </div>
                  <StatusLabel tone="info" label="Scheduled" />
                </div>
                <p className="text-xs text-[#42526B]">Saturday, 11:00 AM</p>
              </div>
            </div>
          </section>

          <section className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />
              <h2 className="text-sm font-semibold text-[#0B1324]">Continue Learning</h2>
            </div>
            <p className="text-xs text-[#42526B] leading-relaxed">
              Review your latest private question-by-question report to strengthen weak topics before
              the next weekly assessment.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link to="/student/reports/123">
                <Button variant="secondary" size="sm">
                  Open Latest Report
                </Button>
              </Link>
              <Link to="/student/leaderboard">
                <Button variant="ghost" size="sm">
                  View Leaderboard
                </Button>
              </Link>
            </div>
          </section>
        </div>

        {/* Followed Institute Updates */}
        <section className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#0B1324]">Followed Institute Updates</h2>
            <Link
              to="/student/community"
              className="text-xs font-medium text-[#1D4ED8] hover:underline"
            >
              Open Community Feed
            </Link>
          </div>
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
                <h3 className="text-sm font-semibold text-[#0B1324]">{post.title}</h3>
                <p className="mt-1 text-sm text-[#42526B] leading-relaxed">{post.body}</p>
              </div>
              <div className="pt-3 border-t border-[#E3E8F0] flex items-center gap-4 text-xs">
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
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </WorkspaceShell>
  );
}

export function StudentCommunityPage() {
  const posts = useEdviqueStore((s) => s.posts);
  const togglePostLike = useEdviqueStore((s) => s.togglePostLike);
  const togglePostReact = useEdviqueStore((s) => s.togglePostReact);
  const pushToast = useEdviqueStore((s) => s.pushToast);

  const [tab, setTab] = useState<'Following' | 'My Groups' | 'Discover'>('Following');

  const visiblePosts =
    tab === 'My Groups' ? posts.filter((p) => Boolean(p.groupId)) : posts;

  return (
    <WorkspaceShell
      portal="student"
      title="Student Community"
      subtitle="Follow Institutes, read revision checklists, and track group announcements. No private 1-to-1 messaging."
      actions={
        <Link to="/explore">
          <Button variant="secondary" size="sm">
            <Compass className="w-4 h-4" strokeWidth={1.75} />
            Discover Institutes
          </Button>
        </Link>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <SegmentedTabs
            ariaLabel="Community feed filter"
            value={tab}
            onChange={setTab}
            options={[
              { value: 'Following', label: 'Following', count: posts.length },
              {
                value: 'My Groups',
                label: 'My Groups',
                count: posts.filter((p) => Boolean(p.groupId)).length,
              },
              { value: 'Discover', label: 'Discover' },
            ]}
          />

          {visiblePosts.map((post) => (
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
                  className={`inline-flex items-center gap-1.5 font-medium cursor-pointer ${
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
                  className={`inline-flex items-center gap-1.5 font-medium cursor-pointer ${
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
                  className="inline-flex items-center gap-1.5 font-medium text-[#64748B] hover:text-[#0B1324] cursor-pointer"
                >
                  <Share2 className="w-4 h-4" strokeWidth={1.75} />
                  <span>Share</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />
              <h2 className="text-sm font-semibold text-[#0B1324]">Your Groups</h2>
            </div>
            <Link
              to="/groups/class10-math"
              className="flex items-center justify-between rounded-lg border border-[#E3E8F0] px-3.5 py-3 hover:bg-[#F6F8FB] transition-colors"
            >
              <div>
                <p className="text-sm font-medium text-[#0B1324]">Class 10 Mathematics</p>
                <p className="text-xs text-[#64748B]">Northstar Learning · 48 members</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B]" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-2.5">
            <h2 className="text-sm font-semibold text-[#0B1324]">Upcoming in your community</h2>
            <p className="text-xs text-[#42526B]">
              Weekly Mathematics Test opens via session code{' '}
              <span className="font-mono font-semibold text-[#0B1324]">EDV-7K4P2</span>.
            </p>
            <Link to="/join/EDV-7K4P2" className="block pt-1">
              <Button variant="primary" size="sm" className="w-full justify-center">
                Open Session Entry
              </Button>
            </Link>
          </div>
        </aside>
      </div>
    </WorkspaceShell>
  );
}
