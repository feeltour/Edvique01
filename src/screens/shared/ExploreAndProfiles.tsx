import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  ExternalLink,
  FileText,
  Globe,
  MapPin,
  Search,
  UserPlus,
  Users,
} from 'lucide-react';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { filterExploreProfiles } from '@/lib/domain';
import {
  Button,
  EmptyState,
  Modal,
  NoticeBanner,
  SegmentedTabs,
  StatusLabel,
} from '@/components/ui/Primitives';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { SlidingNumber, SpotlightCard } from '@/components/motion/MotionPrimitives';

export function ExplorePage() {
  const institutes = useEdviqueStore((s) => s.institutes);
  const followedHandles = useEdviqueStore((s) => s.followedHandles);
  const joinRequestedHandles = useEdviqueStore((s) => s.joinRequestedHandles);
  const toggleFollow = useEdviqueStore((s) => s.toggleFollow);
  const requestJoinInstitute = useEdviqueStore((s) => s.requestJoinInstitute);

  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('All');
  const [subject, setSubject] = useState('All');
  const [category, setCategory] = useState<'All' | 'Institute' | 'Teacher'>('All');
  const [verificationFilter, setVerificationFilter] = useState<'all' | 'provisional'>('all');

  const filtered = useMemo(
    () => filterExploreProfiles(institutes, { query, location, subject, category }),
    [institutes, query, location, subject, category]
  );

  const resetFilters = () => {
    setQuery('');
    setLocation('All');
    setSubject('All');
    setCategory('All');
    setVerificationFilter('all');
  };

  return (
    <div className="bg-[#F6F8FB] min-h-screen flex flex-col">
      <div className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1324]">
              Explore Institutes &amp; Teachers
            </h1>
            <p className="mt-2 text-sm text-[#42526B]">
              Discover coaching institutes, educators, and public assessment previews. Following adds
              updates to your feed; requesting to join asks the Institute for student membership.
            </p>
          </div>

          <SegmentedTabs
            ariaLabel="Filter by profile type"
            value={category}
            onChange={setCategory}
            options={[
              { value: 'All', label: 'All', count: institutes.length },
              {
                value: 'Institute',
                label: 'Institutes',
                count: institutes.filter((i) => i.category === 'Institute').length,
              },
              {
                value: 'Teacher',
                label: 'Teachers',
                count: institutes.filter((i) => i.category === 'Teacher').length,
              },
            ]}
          />
        </div>

        {/* Search & Multi-Facet Filter Bar */}
        <div className="mt-6 rounded-xl bg-white border border-[#E3E8F0] p-4 sm:p-5 space-y-4">
          <div className="relative">
            <label htmlFor="explore-search" className="sr-only">
              Search institute, teacher, handle, or subject
            </label>
            <Search
              className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="explore-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search institute name, teacher, @handle, or subject..."
              className="w-full rounded-lg border border-[#CBD5E1] pl-10 pr-4 py-2.5 text-sm text-[#0B1324] placeholder:text-[#94A3B8] focus:border-[#1D4ED8]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="filter-location"
                className="block text-xs font-medium text-[#42526B] mb-1"
              >
                Location
              </label>
              <select
                id="filter-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0B1324]"
              >
                <option value="All">All locations</option>
                <option value="Delhi">Delhi, India</option>
                <option value="Jaipur">Jaipur, India</option>
                <option value="Online">Online</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-subject"
                className="block text-xs font-medium text-[#42526B] mb-1"
              >
                Subject / Course
              </label>
              <select
                id="filter-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0B1324]"
              >
                <option value="All">All subjects</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Foundation">Foundation</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-verification"
                className="block text-xs font-medium text-[#42526B] mb-1"
              >
                Verification (provisional)
              </label>
              <select
                id="filter-verification"
                value={verificationFilter}
                onChange={(e) => setVerificationFilter(e.target.value as 'all' | 'provisional')}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0B1324]"
              >
                <option value="all">All public profiles</option>
                <option value="provisional">Verified (process pending)</option>
              </select>
            </div>
          </div>

          {verificationFilter === 'provisional' ? (
            <NoticeBanner
              tone="info"
              title="Verification program not yet finalized"
              description="Per EDVIQUE’s product rules, Verified badges will only appear after a formal verification workflow exists. Showing all public profiles."
            />
          ) : null}
        </div>

        {/* Result Header */}
        <div className="mt-7 mb-4 flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#0B1324] tabular-nums">
            {filtered.length} {filtered.length === 1 ? 'profile' : 'profiles'} discovered
          </p>
          {query || location !== 'All' || subject !== 'All' || category !== 'All' ? (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-[#1D4ED8] hover:underline cursor-pointer"
            >
              Clear filters
            </button>
          ) : null}
        </div>

        {/* Discovery Grid */}
        {filtered.length === 0 ? (
          <EmptyState
            icon={<Search className="w-5 h-5" />}
            title="No matching institutes or teachers"
            description="Try widening your location, subject, or category filters to browse discoverable education profiles."
            action={
              <Button variant="secondary" size="sm" onClick={resetFilters}>
                Reset all filters
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((item) => {
              const isFollowed = followedHandles.includes(item.handle);
              const isJoinRequested = joinRequestedHandles.includes(item.handle);
              const profileLink =
                item.category === 'Teacher' ? '/@teachername' : '/@northstarlearn';

              return (
                <SpotlightCard key={item.id} className="p-5 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-display font-bold text-sm flex items-center justify-center shrink-0">
                          {item.monogram}
                        </div>
                        <div className="min-w-0">
                          <Link
                            to={profileLink}
                            className="text-base font-bold text-[#0B1324] hover:text-[#1D4ED8] transition-colors block truncate"
                          >
                            {item.name}
                          </Link>
                          <p className="text-xs text-[#64748B] truncate">
                            {item.handle} · {item.category} · {item.location}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-3.5 text-sm text-[#42526B] leading-relaxed">{item.bio}</p>

                    <p className="mt-3 text-xs text-[#64748B]">
                      Subjects:{' '}
                      <span className="text-[#0B1324] font-medium">
                        {item.subjects.join(' · ')}
                      </span>
                    </p>

                    <div className="mt-4 pt-3.5 border-t border-[#E3E8F0] flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#64748B] tabular-nums">
                      <span>
                        <strong className="text-[#0B1324] font-semibold">
                          {item.followers.toLocaleString('en-IN')}
                        </strong>{' '}
                        followers
                      </span>
                      {item.joinedStudents !== null ? (
                        <span>
                          <strong className="text-[#0B1324] font-semibold">
                            {item.joinedStudents}
                          </strong>{' '}
                          joined students
                        </span>
                      ) : null}
                      <span>
                        <strong className="text-[#0B1324] font-semibold">
                          {item.profileViews.toLocaleString('en-IN')}
                        </strong>{' '}
                        profile views
                      </span>
                      <span>
                        <strong className="text-[#0B1324] font-semibold">
                          {item.publishedTestsCount}
                        </strong>{' '}
                        public tests
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E3E8F0] flex flex-wrap items-center gap-2">
                    <Link
                      to={profileLink}
                      className="px-3.5 py-2 min-h-[36px] inline-flex items-center rounded-lg text-xs font-medium border border-[#CBD5E1] text-[#0B1324] hover:bg-[#F6F8FB] transition-colors"
                    >
                      View profile
                    </Link>
                    <Button
                      variant={isFollowed ? 'subtle' : 'ghost'}
                      size="sm"
                      onClick={() => toggleFollow(item.handle, item.name)}
                    >
                      {isFollowed ? <Check className="w-3.5 h-3.5" /> : null}
                      {isFollowed ? 'Following' : 'Follow'}
                    </Button>
                    {item.category === 'Institute' ? (
                      <Button
                        variant={isJoinRequested ? 'secondary' : 'primary'}
                        size="sm"
                        onClick={() => requestJoinInstitute(item.handle, item.name)}
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        {isJoinRequested ? 'Join requested' : 'Request to Join'}
                      </Button>
                    ) : null}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </div>
      <PublicFooter />
    </div>
  );
}

export function InstitutePublicPage() {
  const myInstitute = useEdviqueStore((s) => s.myInstitute);
  const followedHandles = useEdviqueStore((s) => s.followedHandles);
  const joinRequestedHandles = useEdviqueStore((s) => s.joinRequestedHandles);
  const toggleFollow = useEdviqueStore((s) => s.toggleFollow);
  const requestJoinInstitute = useEdviqueStore((s) => s.requestJoinInstitute);
  const posts = useEdviqueStore((s) => s.posts);

  const [previewTestTitle, setPreviewTestTitle] = useState<string | null>(null);

  const isFollowed = followedHandles.includes(myInstitute.handle);
  const isJoinRequested = joinRequestedHandles.includes(myInstitute.handle);

  return (
    <div className="bg-[#F6F8FB] min-h-screen flex flex-col">
      <div className="flex-1 max-w-[1040px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#42526B] hover:text-[#0B1324]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Explore
        </Link>

        {/* Institute Banner & Header Card */}
        <section className="rounded-2xl bg-white border border-[#E3E8F0] overflow-hidden shadow-[var(--edv-shadow-stage)]">
          <div className="h-32 sm:h-40 bg-gradient-to-r from-[#0B1324] via-[#172554] to-[#1D4ED8] px-6 py-4 flex items-end justify-between">
            <span className="text-xs font-medium text-white/80">
              Public Institute Profile · Digital Coaching Identity
            </span>
          </div>

          <div className="px-5 sm:px-7 pt-4 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="-mt-12 w-20 h-20 rounded-xl bg-white border-4 border-white shadow-sm flex items-center justify-center shrink-0">
                  <div className="w-full h-full rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-display text-2xl font-bold flex items-center justify-center">
                    {myInstitute.monogram}
                  </div>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-[#0B1324]">
                    {myInstitute.name}
                  </h1>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {myInstitute.handle} · {myInstitute.location}
                  </p>
                </div>
              </div>

              {/* Visually Distinct Follow vs Request to Join */}
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  variant={isFollowed ? 'subtle' : 'secondary'}
                  size="sm"
                  onClick={() => toggleFollow(myInstitute.handle, myInstitute.name)}
                >
                  {isFollowed ? <Check className="w-3.5 h-3.5" /> : null}
                  {isFollowed ? 'Following' : 'Follow'}
                </Button>
                <Button
                  variant={isJoinRequested ? 'secondary' : 'primary'}
                  size="sm"
                  onClick={() => requestJoinInstitute(myInstitute.handle, myInstitute.name)}
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  {isJoinRequested ? 'Membership Requested' : 'Request to Join'}
                </Button>
              </div>
            </div>

            <p className="mt-4 text-sm text-[#42526B] max-w-3xl leading-relaxed">
              {myInstitute.bio}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#64748B]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {myInstitute.location}
              </span>
              {myInstitute.website ? (
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  {myInstitute.website}
                </span>
              ) : null}
              <span>Subjects: {myInstitute.subjects.join(' · ')}</span>
            </div>

            {/* Separate Public Metrics */}
            <div className="mt-6 pt-5 border-t border-[#E3E8F0] grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-[#64748B]">Followers</p>
                <p className="mt-1 text-lg font-bold text-[#0B1324]">
                  <SlidingNumber value={myInstitute.followers} />
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Joined Students</p>
                <p className="mt-1 text-lg font-bold text-[#0B1324]">
                  <SlidingNumber value={myInstitute.joinedStudents ?? 0} />
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Profile Views</p>
                <p className="mt-1 text-lg font-bold text-[#0B1324]">
                  <SlidingNumber value={myInstitute.profileViews} />
                </p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Published Tests</p>
                <p className="mt-1 text-lg font-bold text-[#0B1324]">
                  <SlidingNumber value={myInstitute.publishedTestsCount} />
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Public Tests & Upcoming Examinations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E3E8F0]">
              <div>
                <h2 className="text-base font-bold text-[#0B1324]">
                  Published Tests &amp; Public Previews
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Selected assessments shared publicly · Private student attempts are never exposed
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#E3E8F0]">
              {[
                {
                  title: 'Mathematics — Chapter 1: Foundations & Reasoning',
                  meta: '25 questions · 50 marks · Public sample preview',
                },
                {
                  title: 'Physics — Mock Test 01: Kinematics',
                  meta: '30 questions · 60 marks · Public sample preview',
                },
                {
                  title: 'Science Foundation Diagnostic Paper',
                  meta: '20 questions · 40 marks · Public sample preview',
                },
              ].map((t) => (
                <div
                  key={t.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0B1324]">{t.title}</p>
                    <p className="text-xs text-[#64748B] mt-0.5">{t.meta}</p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setPreviewTestTitle(t.title)}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Preview
                  </Button>
                </div>
              ))}
            </div>
          </section>

          <section className="lg:col-span-5 space-y-6">
            <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6">
              <h2 className="text-base font-bold text-[#0B1324]">Upcoming Examinations</h2>
              <div className="mt-4 space-y-3">
                <div className="rounded-lg border border-[#E3E8F0] bg-[#F6F8FB] p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#0B1324]">
                      Weekly Mathematics Test
                    </span>
                    <StatusLabel tone="info" label="Scheduled" />
                  </div>
                  <p className="text-xs text-[#42526B] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Tomorrow · 10:00 AM · 60 min · Code EDV-7K4P2
                  </p>
                  <Link
                    to="/join/EDV-7K4P2"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline pt-1"
                  >
                    View access rules &amp; join →
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6">
              <h2 className="text-base font-bold text-[#0B1324]">Educator on EDVIQUE</h2>
              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F1F4F9] text-[#0B1324] font-semibold text-xs flex items-center justify-center">
                    AD
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0B1324]">Ananya Deshmukh</p>
                    <p className="text-xs text-[#64748B]">@teachername · Lead Educator</p>
                  </div>
                </div>
                <Link
                  to="/@teachername"
                  className="text-xs font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
                >
                  View teacher
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* Recent Public Updates */}
        <section className="rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6">
          <h2 className="text-base font-bold text-[#0B1324] mb-4">Public Educational Updates</h2>
          <div className="divide-y divide-[#E3E8F0]">
            {posts.slice(0, 2).map((post) => (
              <div key={post.id} className="py-4 first:pt-0 last:pb-0">
                <p className="text-xs text-[#64748B]">
                  {post.authorName} · {post.timestamp}
                </p>
                <h3 className="mt-1 text-sm font-semibold text-[#0B1324]">{post.title}</h3>
                <p className="mt-1 text-sm text-[#42526B] leading-relaxed">{post.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Public Test Preview Modal */}
      <Modal
        open={Boolean(previewTestTitle)}
        onClose={() => setPreviewTestTitle(null)}
        title={previewTestTitle ?? 'Public Test Preview'}
        description="Illustrative sample preview · Public test preview scope (full paper vs limited sample) is a provisional product decision."
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setPreviewTestTitle(null)}>
              Close
            </Button>
            <Link
              to="/join/EDV-7K4P2"
              className="px-3.5 py-2 rounded-lg text-xs font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF]"
            >
              Open Scheduled Session
            </Link>
          </>
        }
      >
        <div className="space-y-4 text-sm">
          <div className="rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-4">
            <p className="text-xs text-[#64748B]">Sample Question 01 · MCQ · Algebra · 2 marks</p>
            <p className="mt-1.5 font-medium text-[#0B1324]">
              Which statement best describes a variable in an algebraic expression?
            </p>
            <ul className="mt-2.5 space-y-1 text-xs text-[#42526B]">
              <li>A. A fixed constant that never changes</li>
              <li>B. A symbol representing a value that can vary</li>
              <li>C. An arithmetic operator performing addition</li>
              <li>D. A graphical axis label only</li>
            </ul>
          </div>
          <p className="text-xs text-[#64748B]">
            Privacy guarantee: public test previews never include another student’s attempt, score,
            or weak-topic history.
          </p>
        </div>
      </Modal>

      <PublicFooter />
    </div>
  );
}

export function TeacherPublicPage() {
  const institutes = useEdviqueStore((s) => s.institutes);
  const followedHandles = useEdviqueStore((s) => s.followedHandles);
  const toggleFollow = useEdviqueStore((s) => s.toggleFollow);
  const teacher = institutes.find((i) => i.handle === '@teachername') ?? institutes[3];
  const isFollowed = followedHandles.includes(teacher.handle);

  return (
    <div className="bg-[#F6F8FB] min-h-screen flex flex-col">
      <div className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#42526B] hover:text-[#0B1324]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Explore
        </Link>

        <section className="rounded-2xl bg-white border border-[#E3E8F0] overflow-hidden shadow-[var(--edv-shadow-stage)]">
          <div className="h-28 bg-gradient-to-r from-[#0B1324] to-[#1E3A8A] px-6 py-4 flex items-end">
            <span className="text-xs font-medium text-white/80">Public Teacher Profile</span>
          </div>
          <div className="px-6 pt-4 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="-mt-12 w-18 h-18 rounded-full bg-white border-4 border-white shadow-sm flex items-center justify-center shrink-0">
                  <div className="w-full h-full rounded-full bg-[#EFF6FF] text-[#1D4ED8] font-display font-bold text-xl flex items-center justify-center">
                    {teacher.monogram}
                  </div>
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-[#0B1324]">{teacher.name}</h1>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {teacher.handle} · {teacher.subjects.join(' · ')}
                  </p>
                </div>
              </div>

              <Button
                variant={isFollowed ? 'subtle' : 'primary'}
                size="sm"
                onClick={() => toggleFollow(teacher.handle, teacher.name)}
              >
                {isFollowed ? <Check className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
                {isFollowed ? 'Following Teacher' : 'Follow Teacher'}
              </Button>
            </div>

            <p className="mt-4 text-sm text-[#42526B] leading-relaxed max-w-2xl">{teacher.bio}</p>

            <div className="mt-5 pt-4 border-t border-[#E3E8F0] flex flex-wrap gap-6 text-xs text-[#64748B] tabular-nums">
              <span>
                <strong className="text-base font-mono text-[#0B1324] block">
                  {teacher.followers.toLocaleString('en-IN')}
                </strong>
                Followers
              </span>
              <span>
                <strong className="text-base font-mono text-[#0B1324] block">
                  {teacher.publishedTestsCount}
                </strong>
                Public tests
              </span>
              <span>
                <strong className="text-base font-mono text-[#0B1324] block">
                  {teacher.profileViews.toLocaleString('en-IN')}
                </strong>
                Profile views
              </span>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="rounded-xl bg-white border border-[#E3E8F0] p-6 space-y-3">
            <h2 className="text-base font-bold text-[#0B1324]">Linked Institute</h2>
            <p className="text-sm text-[#42526B]">
              Ananya Deshmukh teaches and publishes assessments through Northstar Learning.
            </p>
            <div className="rounded-lg bg-[#F6F8FB] border border-[#E3E8F0] p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#0B1324]">Northstar Learning</p>
                <p className="text-xs text-[#64748B]">@northstarlearn · Delhi, India</p>
              </div>
              <Link
                to="/@northstarlearn"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                View Institute
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>

          <section className="rounded-xl bg-white border border-[#E3E8F0] p-6 space-y-3">
            <h2 className="text-base font-bold text-[#0B1324]">Recent Public Activity</h2>
            <ul className="divide-y divide-[#E3E8F0] text-sm">
              <li className="py-2.5 first:pt-0">
                <p className="font-medium text-[#0B1324]">Mathematics — Chapter 1 Published</p>
                <p className="text-xs text-[#64748B]">25 questions · Algebra, Geometry &amp; Statistics</p>
              </li>
              <li className="py-2.5 last:pb-0">
                <p className="font-medium text-[#0B1324]">Revision checklist for Linear Equations</p>
                <p className="text-xs text-[#64748B]">Shared in Class 10 Mathematics batch space</p>
              </li>
            </ul>
          </section>
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}
