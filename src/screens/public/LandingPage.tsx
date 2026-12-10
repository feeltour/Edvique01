import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  FileText,
  GraduationCap,
  Lock,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { PRICING_PLANS, SEED_INSTITUTES } from '@/data/mockSeed';
import { computeAnnualSavings, formatInr } from '@/lib/domain';
import { PublicFooter } from '@/components/layout/PublicFooter';
import { Button, SegmentedTabs, StatusLabel } from '@/components/ui/Primitives';
import {
  AnimatedBeam,
  BlurText,
  BorderBeam,
  FlickeringGrid,
  SlidingNumber,
  SpotlightCard,
  TiltStage,
} from '@/components/motion/MotionPrimitives';
import { HeroSceneFallback } from '@/components/three/HeroSceneFallback';

const HeroScene3D = lazy(() => import('@/components/three/HeroScene3D'));

gsap.registerPlugin(ScrollTrigger);

type PreviewTab = 'create' | 'conduct' | 'analyze';

export function LandingPage() {
  const [previewTab, setPreviewTab] = useState<PreviewTab>('create');
  const [selectedSampleOption, setSelectedSampleOption] = useState<'A' | 'B'>('B');

  const workflowSectionRef = useRef<HTMLElement>(null);
  const beamContainerRef = useRef<HTMLDivElement>(null);
  const beamSourceRef = useRef<HTMLDivElement>(null);
  const beamHubRef = useRef<HTMLDivElement>(null);
  const beamPaperRef = useRef<HTMLDivElement>(null);
  const beamLiveRef = useRef<HTMLDivElement>(null);
  const beamAnalyticsRef = useRef<HTMLDivElement>(null);

  const featuredInstitutes = SEED_INSTITUTES.filter((i) => i.category === 'Institute');

  useEffect(() => {
    const section = workflowSectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const steps = section.querySelectorAll('[data-wf-step]');
        if (steps.length > 0) {
          gsap.from(steps, {
            y: 20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              once: true,
            },
          });
        }
      });
    }, section);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <div className="bg-white text-[#0B1324]">
      {/* Hero Section (Persuade Mode — fits cleanly within 1440x900 fold) */}
      <section className="relative overflow-hidden border-b border-[#E3E8F0] bg-white">
        <FlickeringGrid
          className="absolute inset-0 opacity-65"
          squareSize={3}
          gridGap={18}
          maxOpacity={0.075}
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 text-left">
              <BlurText
                as="h1"
                text="Build better exams. Understand every student."
                className="text-[clamp(2.25rem,4.4vw,3.6rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[#0B1324]"
              />

              <p className="mt-5 text-base sm:text-[17px] text-[#42526B] leading-relaxed max-w-xl">
                One connected academic platform for teachers, coaching institutes, and students to
                create AI-assisted assessments, host live exams, grow study communities, and inspect
                private topic diagnostics.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/teacher/login"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] shadow-[0_1px_2px_rgba(11,19,36,0.14)] transition-colors whitespace-nowrap"
                >
                  Continue as Teacher
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to="/student/login"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg text-sm font-medium bg-white text-[#0B1324] border border-[#CBD5E1] hover:bg-[#F6F8FB] transition-colors whitespace-nowrap"
                >
                  Continue as Student
                </Link>
                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg text-sm font-medium text-[#42526B] hover:text-[#0B1324] hover:bg-[#F1F4F9] transition-colors whitespace-nowrap"
                >
                  Explore Institutes
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#15803D]" />
                  Private student mistakes stay isolated
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4ED8]" />
                  All 32 workspace screens interactive
                </span>
              </div>
            </div>

            {/* Selective Lazy-Loaded 3D Academic Knowledge Centerpiece */}
            <div className="lg:col-span-5">
              <div className="relative h-[240px] sm:h-[290px] rounded-2xl bg-[#F6F8FB]/85 border border-[#E3E8F0] overflow-hidden">
                <Suspense fallback={<HeroSceneFallback />}>
                  <HeroScene3D />
                </Suspense>
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-xs border border-[#E3E8F0] text-[11px] font-mono text-[#42526B]">
                  <span className="truncate">Create · Connect · Conduct · Analyze</span>
                  <span className="text-[#1D4ED8] font-medium whitespace-nowrap shrink-0">4 Pillars</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive EDVIQUE Product Workspace Preview (Framed Stage) */}
          <TiltStage className="mt-10 sm:mt-14">
            <div className="rounded-2xl bg-[#F1F4F9] border border-[#E3E8F0] p-2.5 sm:p-4 shadow-[var(--edv-shadow-stage)]">
              <div className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden">
                {/* Preview Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-[#E3E8F0] bg-[#FFFFFF]">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-xs font-bold tracking-[0.08em] text-[#0B1324]">
                      EDVIQUE WORKSPACE
                    </span>
                    <span className="text-xs text-[#64748B] hidden sm:inline">
                      · Northstar Learning (Interactive preview)
                    </span>
                  </div>

                  <SegmentedTabs
                    ariaLabel="Workspace preview modes"
                    value={previewTab}
                    onChange={setPreviewTab}
                    options={[
                      { value: 'create', label: 'Test Creator' },
                      { value: 'conduct', label: 'Live Session' },
                      { value: 'analyze', label: 'Analytics' },
                    ]}
                  />
                </div>

                {/* Preview Body */}
                <div className="p-5 sm:p-7">
                  {previewTab === 'create' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-5 space-y-4">
                        <div>
                          <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                            AI TEST CREATOR
                          </span>
                          <h2 className="mt-1 text-lg font-semibold text-[#0B1324]">
                            Turn chapter notes into topic-mapped exams
                          </h2>
                          <p className="mt-1.5 text-sm text-[#42526B] leading-relaxed">
                            Upload PDFs, images, Markdown, plain text, or YouTube scripts. Review
                            every question, marks allocation, and syllabus tag before exporting or
                            hosting.
                          </p>
                        </div>
                        <div className="border-t border-[#E3E8F0] pt-3 space-y-2 text-xs text-[#42526B]">
                          <div className="flex items-center justify-between py-1.5 gap-2">
                            <span className="font-medium text-[#0B1324] truncate">
                              Chapter_01_Algebra_Notes.pdf
                            </span>
                            <span className="font-mono text-[#64748B] shrink-0">
                              1.8 MB · Extracted
                            </span>
                          </div>
                          <div className="flex items-center justify-between py-1.5 border-t border-[#F1F4F9] gap-2">
                            <span>Selected formats</span>
                            <span className="text-[#0B1324] font-medium text-right">
                              MCQ · Short answer · True/False
                            </span>
                          </div>
                          <div className="flex items-center justify-between py-1.5 border-t border-[#F1F4F9] gap-2">
                            <span>Topics mapped</span>
                            <span className="font-mono text-[#0B1324] text-right">
                              Algebra · Geometry · Statistics
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-7 rounded-xl bg-[#F6F8FB] p-4 sm:p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#0B1324]">
                            Draft Review · Mathematics — Chapter 1
                          </span>
                          <span className="font-mono text-xs text-[#42526B]">
                            25 questions · 50 marks
                          </span>
                        </div>
                        <div className="rounded-lg bg-white border border-[#E3E8F0] p-4 space-y-3">
                          <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                            <span>Question 01 · MCQ · Algebra</span>
                            <span className="font-mono text-[#0B1324]">2 marks</span>
                          </div>
                          <p className="text-sm font-medium text-[#0B1324]">
                            Which statement best describes a variable in an algebraic expression?
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5 text-xs">
                            <button
                              type="button"
                              onClick={() => setSelectedSampleOption('A')}
                              className={`text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                                selectedSampleOption === 'A'
                                  ? 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] font-medium'
                                  : 'border-[#E3E8F0] bg-white text-[#42526B] hover:border-[#CBD5E1]'
                              }`}
                            >
                              A. A fixed constant
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedSampleOption('B')}
                              className={`text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                                selectedSampleOption === 'B'
                                  ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                                  : 'border-[#E3E8F0] bg-white text-[#42526B] hover:border-[#CBD5E1]'
                              }`}
                            >
                              B. A symbol representing a varying value
                            </button>
                          </div>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                          <span>Teacher review required prior to publish</span>
                          <Link
                            to="/teacher/create-test"
                            className="text-[#1D4ED8] font-medium hover:underline"
                          >
                            Open creator workspace →
                          </Link>
                        </div>
                      </div>
                    </div>
                  ) : previewTab === 'conduct' ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-5 space-y-3">
                        <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                          LIVE SESSION · EDV-7K4P2
                        </span>
                        <h2 className="text-lg font-semibold text-[#0B1324]">
                          Schedule and monitor examinations with clear rules
                        </h2>
                        <p className="text-sm text-[#42526B] leading-relaxed">
                          Set public or private access, configure late-entry windows, and track
                          joined, in-progress, and submitted participants calmly.
                        </p>
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div className="rounded-lg border border-[#E3E8F0] p-3">
                            <p className="text-xs text-[#64748B]">Joined</p>
                            <p className="mt-1 text-xl font-bold text-[#0B1324]">
                              <SlidingNumber value={86} />
                            </p>
                          </div>
                          <div className="rounded-lg border border-[#E3E8F0] p-3">
                            <p className="text-xs text-[#64748B]">Submitted</p>
                            <p className="mt-1 text-xl font-bold text-[#15803D]">
                              <SlidingNumber value={32} />
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="lg:col-span-7 rounded-xl border border-[#E3E8F0] overflow-x-auto">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#F6F8FB] text-[#64748B] border-b border-[#E3E8F0]">
                            <tr>
                              <th className="px-4 py-2.5 font-medium">Student</th>
                              <th className="px-4 py-2.5 font-medium">Join state</th>
                              <th className="px-4 py-2.5 font-medium">Attempt</th>
                              <th className="px-4 py-2.5 font-medium text-right">Duration</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E3E8F0]">
                            <tr>
                              <td className="px-4 py-3 font-medium text-[#0B1324]">Aarav Mehta</td>
                              <td className="px-4 py-3 text-[#42526B]">Joined on time</td>
                              <td className="px-4 py-3">
                                <StatusLabel tone="success" label="Submitted" />
                              </td>
                              <td className="px-4 py-3 text-right font-mono tabular-nums">39 min</td>
                            </tr>
                            <tr>
                              <td className="px-4 py-3 font-medium text-[#0B1324]">
                                Rohan Kulkarni
                              </td>
                              <td className="px-4 py-3 text-[#42526B]">Late entry</td>
                              <td className="px-4 py-3">
                                <StatusLabel tone="info" label="In progress" />
                              </td>
                              <td className="px-4 py-3 text-right font-mono tabular-nums">24 min</td>
                            </tr>
                            <tr>
                              <td className="px-4 py-3 font-medium text-[#0B1324]">Kabir Sharma</td>
                              <td className="px-4 py-3 text-[#42526B]">Not joined</td>
                              <td className="px-4 py-3">
                                <StatusLabel tone="warning" label="Pending" />
                              </td>
                              <td className="px-4 py-3 text-right font-mono tabular-nums">—</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                      <div className="lg:col-span-5 space-y-3">
                        <span className="font-mono text-[11px] font-semibold text-[#1D4ED8]">
                          PRIVACY-FIRST ANALYTICS
                        </span>
                        <h2 className="text-lg font-semibold text-[#0B1324]">
                          Topic clarity for students, full class visibility for teachers
                        </h2>
                        <p className="text-sm text-[#42526B] leading-relaxed">
                          Every student receives a private question-level review and topic
                          breakdown. Peers only see permitted shared scores—never another student’s
                          mistakes.
                        </p>
                        <div className="flex items-center gap-2 text-xs text-[#42526B] pt-1">
                          <Lock className="w-4 h-4 text-[#15803D]" />
                          <span>Private answers &amp; weak topics stay isolated per student</span>
                        </div>
                      </div>
                      <div className="lg:col-span-7 rounded-xl bg-[#F6F8FB] p-5 space-y-3.5">
                        {[
                          { topic: 'Statistics', pct: 95, tone: 'bg-[#15803D]' },
                          { topic: 'Geometry', pct: 68, tone: 'bg-[#1D4ED8]' },
                          { topic: 'Algebra', pct: 44, tone: 'bg-[#B45309]' },
                        ].map((row) => (
                          <div key={row.topic} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-[#0B1324]">{row.topic}</span>
                              <span className="font-mono tabular-nums text-[#42526B]">
                                {row.pct}% accuracy
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-[#E3E8F0] overflow-hidden">
                              <div
                                className={`h-full rounded-full ${row.tone}`}
                                style={{ width: `${row.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TiltStage>
        </div>
      </section>

      {/* Connected Ecosystem Flow (Adapted from Magic UI AnimatedBeam) */}
      <section className="border-b border-[#E3E8F0] bg-[#F6F8FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1324]">
              One source paper powers papers, live sessions, and diagnostics
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#42526B]">
              Instead of juggling separate quiz makers, messaging apps, and spreadsheets, EDVIQUE
              connects authoring directly to delivery and analysis.
            </p>
          </div>

          <div
            ref={beamContainerRef}
            className="relative mt-10 rounded-2xl bg-white border border-[#E3E8F0] p-6 sm:p-8 overflow-hidden"
          >
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Source Node */}
              <div className="flex justify-center md:justify-start">
                <div
                  ref={beamSourceRef}
                  className="w-full max-w-[260px] rounded-xl bg-[#F6F8FB] border border-[#E3E8F0] p-4 space-y-2"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1324]">
                    <FileText className="w-4 h-4 text-[#1D4ED8]" strokeWidth={1.75} />
                    <span>Study Material Input</span>
                  </div>
                  <p className="text-xs text-[#42526B]">
                    PDFs, images, Markdown, plain text, or lecture scripts.
                  </p>
                </div>
              </div>

              {/* Center Engine Hub */}
              <div className="flex justify-center">
                <div
                  ref={beamHubRef}
                  className="relative w-full max-w-[260px] rounded-xl bg-[#0B1324] text-white p-5 space-y-2 shadow-[var(--edv-shadow-stage)]"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                    <Sparkles className="w-4 h-4" strokeWidth={1.75} />
                    <span>EDVIQUE Engine</span>
                  </div>
                  <p className="text-xs text-white/85 leading-relaxed">
                    Topic extraction, 6 question formats, and mandatory Teacher review.
                  </p>
                </div>
              </div>

              {/* 3 Connected Output Nodes */}
              <div className="space-y-3 flex flex-col items-center md:items-end">
                <div
                  ref={beamPaperRef}
                  className="w-full max-w-[260px] rounded-xl bg-white border border-[#E3E8F0] px-4 py-3 flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-[#0B1324]">
                    Branded HTML / PDF Paper
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B]">Export</span>
                </div>
                <div
                  ref={beamLiveRef}
                  className="w-full max-w-[260px] rounded-xl bg-white border border-[#BFDBFE] px-4 py-3 flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-[#1D4ED8]">
                    Live Exam Room (EDV-7K4P2)
                  </span>
                  <span className="font-mono text-[11px] text-[#1D4ED8]">Conduct</span>
                </div>
                <div
                  ref={beamAnalyticsRef}
                  className="w-full max-w-[260px] rounded-xl bg-white border border-[#E3E8F0] px-4 py-3 flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-[#0B1324]">
                    Private Student Reports
                  </span>
                  <span className="font-mono text-[11px] text-[#15803D]">Analyze</span>
                </div>
              </div>
            </div>

            {/* Desktop SVG Animated Beams */}
            <div className="hidden md:block">
              <AnimatedBeam
                containerRef={beamContainerRef}
                fromRef={beamSourceRef}
                toRef={beamHubRef}
                duration={3.8}
              />
              <AnimatedBeam
                containerRef={beamContainerRef}
                fromRef={beamHubRef}
                toRef={beamPaperRef}
                curvature={36}
                duration={4.0}
              />
              <AnimatedBeam
                containerRef={beamContainerRef}
                fromRef={beamHubRef}
                toRef={beamLiveRef}
                duration={3.6}
              />
              <AnimatedBeam
                containerRef={beamContainerRef}
                fromRef={beamHubRef}
                toRef={beamAnalyticsRef}
                curvature={-36}
                duration={4.2}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars — Asymmetric Bento Grid (Adapted from Magic UI BentoGrid + React Bits SpotlightCard) */}
      <section className="border-b border-[#E3E8F0] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1324]">
              Four integrated pillars for connected assessments
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#42526B]">
              Every tool shares one clean data model—from syllabus drafting to batch groups and
              topic-level reports.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Create (Wide Card 7 cols) */}
            <SpotlightCard className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">CREATE</span>
                  <FileText className="w-4 h-4 text-[#42526B]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[#0B1324]">
                  AI-assisted test creation with explicit teacher control
                </h3>
                <p className="text-sm text-[#42526B] leading-relaxed">
                  Generate MCQ, short answer, long answer, matching, puzzles, and true/false
                  questions mapped to syllabus topics—then edit marks and confirm before publishing.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E3E8F0] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#64748B]">
                  6 question formats · HTML &amp; print-ready export
                </span>
                <Link to="/teacher/create-test" className="font-medium text-[#1D4ED8] hover:underline">
                  Try Test Creator →
                </Link>
              </div>
            </SpotlightCard>

            {/* Connect (5 cols) */}
            <SpotlightCard className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">CONNECT</span>
                  <Users className="w-4 h-4 text-[#42526B]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[#0B1324]">
                  Digital institute pages and focused batches
                </h3>
                <p className="text-sm text-[#42526B] leading-relaxed">
                  Build a public @handle, keep Followers separate from approved Joined Students,
                  and share updates in batch spaces without noisy 1-to-1 messaging.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E3E8F0] flex items-center justify-between text-xs">
                <span className="font-mono text-[#64748B]">Follow ≠ Membership</span>
                <Link to="/@northstarlearn" className="font-medium text-[#1D4ED8] hover:underline">
                  Sample Institute →
                </Link>
              </div>
            </SpotlightCard>

            {/* Conduct (5 cols) */}
            <SpotlightCard className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">CONDUCT</span>
                  <Radio className="w-4 h-4 text-[#42526B]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[#0B1324]">
                  Scheduled and live examination hosting
                </h3>
                <p className="text-sm text-[#42526B] leading-relaxed">
                  Configure public or private entry, late-entry grace windows, and calm live
                  participant monitoring without invasive camera or microphone prompts.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E3E8F0] flex items-center justify-between text-xs">
                <span className="font-mono text-[#64748B]">Join code: EDV-7K4P2</span>
                <Link to="/join/EDV-7K4P2" className="font-medium text-[#1D4ED8] hover:underline">
                  Test Exam Gate →
                </Link>
              </div>
            </SpotlightCard>

            {/* Analyze (Wide Card 7 cols) */}
            <SpotlightCard className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#1D4ED8]">ANALYZE</span>
                  <BarChart3 className="w-4 h-4 text-[#42526B]" strokeWidth={1.75} />
                </div>
                <h3 className="text-lg font-semibold text-[#0B1324]">
                  Private student diagnostics &amp; authorized class insights
                </h3>
                <p className="text-sm text-[#42526B] leading-relaxed">
                  Students inspect private question-by-question answers and topic mastery—with
                  constructive encouragement on strong runs—while teachers access authorized class
                  distributions and CSV exports.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E3E8F0] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#64748B]">
                  Strict role boundary · Zero peer mistake exposure
                </span>
                <Link to="/student/reports/123" className="font-medium text-[#1D4ED8] hover:underline">
                  Inspect Sample Report →
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Workflow Sequence (GSAP ScrollTrigger Orchestrated) */}
      <section ref={workflowSectionRef} className="border-b border-[#E3E8F0] bg-[#F6F8FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1324]">
                From study material to actionable academic insight
              </h2>
              <p className="mt-2 text-sm text-[#42526B]">
                Four clear steps from source notes to question-level reflection.
              </p>
            </div>
            <Link
              to="/get-started"
              className="text-sm font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
            >
              Choose your role →
            </Link>
          </div>

          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: 'Step 1 · Create',
                title: 'Extract & structure',
                copy: 'Upload notes or scripts, pick formats, and review generated questions with topic tags.',
              },
              {
                step: 'Step 2 · Publish',
                title: 'Export or schedule',
                copy: 'Download formatted HTML papers, copy share links, or configure a scheduled live exam.',
              },
              {
                step: 'Step 3 · Attempt',
                title: 'Distraction-free exam',
                copy: 'Eligible students join via session code and answer in a keyboard-friendly room.',
              },
              {
                step: 'Step 4 · Analyze',
                title: 'Private clarity',
                copy: 'Students inspect private topic reports while teachers review authorized class records.',
              },
            ].map((item) => (
              <li
                key={item.step}
                data-wf-step
                className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-2"
              >
                <p className="font-mono text-xs font-semibold text-[#1D4ED8]">{item.step}</p>
                <h3 className="text-base font-semibold text-[#0B1324]">{item.title}</h3>
                <p className="text-sm text-[#42526B] leading-relaxed">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Role Value Split: Teachers vs Students */}
      <section className="border-b border-[#E3E8F0] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <SpotlightCard className="p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#0B1324]">
                  For Teachers &amp; Coaching Institutes
                </h2>
                <p className="mt-2 text-sm text-[#42526B] leading-relaxed">
                  Create your public Institute identity, generate structured papers faster, approve
                  batch join requests, host live tests, and analyze class-wide topic gaps.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#42526B]">
                  {[
                    'Dedicated Institute profile with banner, subjects, and public test previews',
                    'Multi-format AI test creator with teacher review before finalizing',
                    'Live hosting monitor and complete authorized student reports',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" strokeWidth={2} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-5 border-t border-[#E3E8F0] flex flex-wrap gap-3">
                <Link to="/teacher/signup">
                  <Button variant="primary" size="md">
                    Create Teacher Account
                  </Button>
                </Link>
                <Link to="/teacher/login">
                  <Button variant="secondary" size="md">
                    Teacher Login
                  </Button>
                </Link>
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-lg bg-[#F1F4F9] border border-[#E3E8F0] text-[#0B1324] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <h2 className="mt-5 text-xl font-bold text-[#0B1324]">For Students</h2>
                <p className="mt-2 text-sm text-[#42526B] leading-relaxed">
                  Discover educators and coaching institutes, follow updates or request batch
                  membership, take calm online exams, and keep your mistakes strictly private.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-[#42526B]">
                  {[
                    'Follow institutes and join batches through clean educational groups',
                    'Calm examination room with keyboard controls and review marking',
                    'Private question-level diagnostics and privacy-respecting leaderboards',
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#15803D] mt-0.5 shrink-0"
                        strokeWidth={2}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-5 border-t border-[#E3E8F0] flex flex-wrap gap-3">
                <Link
                  to="/student/signup"
                  className="inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] rounded-lg text-sm font-medium bg-[#0B1324] text-white hover:bg-[#1E293B] transition-colors"
                >
                  Create Student Account
                </Link>
                <Link to="/student/login">
                  <Button variant="secondary" size="md">
                    Student Login
                  </Button>
                </Link>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="border-b border-[#E3E8F0] bg-[#F6F8FB]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1324]">
                Plans that scale with your teaching
              </h2>
              <p className="mt-1.5 text-sm text-[#42526B]">
                Start with AI test creation, then unlock live exam hosting and class analytics.
              </p>
            </div>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
            >
              Compare all plans
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {PRICING_PLANS.map((plan) => {
              const { annualSavings } = computeAnnualSavings(plan);
              return (
                <article
                  key={plan.id}
                  className={`relative rounded-xl p-6 flex flex-col justify-between border transition-colors ${
                    plan.featured
                      ? 'border-[#1D4ED8] bg-white shadow-[var(--edv-shadow-stage)]'
                      : 'border-[#E3E8F0] bg-white'
                  }`}
                >
                  {plan.featured ? <BorderBeam /> : null}
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs text-[#64748B]">{plan.tag}</p>
                      {plan.featured ? (
                        <span className="text-[11px] font-semibold text-[#1D4ED8] bg-[#EFF6FF] px-2 py-0.5 rounded">
                          Recommended
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-[#0B1324]">{plan.name}</h3>
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-3xl font-bold font-mono tabular-nums text-[#0B1324]">
                        {formatInr(plan.monthly)}
                      </span>
                      <span className="text-xs text-[#64748B]">/ month</span>
                    </div>
                    <p className="mt-1 text-xs text-[#42526B] tabular-nums">
                      or {formatInr(plan.yearly)} / year · Save {formatInr(annualSavings)}
                    </p>
                    <ul className="mt-5 space-y-2 text-xs text-[#42526B] border-t border-[#E3E8F0] pt-4">
                      {plan.features.slice(0, 4).map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#1D4ED8] mt-0.5 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to="/teacher/signup"
                    className={`mt-6 w-full text-center px-4 py-2.5 min-h-[40px] inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                      plan.featured
                        ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
                        : 'bg-white text-[#0B1324] border border-[#CBD5E1] hover:bg-[#F6F8FB]'
                    }`}
                  >
                    Start 5-day free trial
                  </Link>
                </article>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-[#64748B]">
            5-day free trial includes 3 AI generation credits and one practice live session for up
            to 25 participants. Proposed launch pricing only—no active checkout in this prototype.
          </p>
        </div>
      </section>

      {/* Featured Institutes Discovery Preview */}
      <section className="border-b border-[#E3E8F0] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1324]">
                Discover education communities
              </h2>
              <p className="mt-1.5 text-sm text-[#42526B]">
                Browse sample public Institute profiles, subjects, and published test previews.
              </p>
            </div>
            <Link
              to="/explore"
              className="text-sm font-medium text-[#1D4ED8] hover:underline whitespace-nowrap"
            >
              Open Explore →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredInstitutes.map((inst) => (
              <SpotlightCard key={inst.id} className="p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-display font-bold text-sm flex items-center justify-center shrink-0">
                      {inst.monogram}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#0B1324] truncate">{inst.name}</h3>
                      <p className="text-xs text-[#64748B] truncate">
                        {inst.handle} · {inst.location}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-[#42526B] leading-relaxed">{inst.bio}</p>
                  <p className="mt-3 text-xs text-[#64748B] tabular-nums">
                    {inst.followers.toLocaleString('en-IN')} followers · {inst.joinedStudents} joined ·{' '}
                    {inst.profileViews.toLocaleString('en-IN')} views
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-[#E3E8F0] flex items-center justify-between">
                  <span className="text-xs text-[#64748B]">
                    {inst.subjects.slice(0, 2).join(' · ')}
                  </span>
                  <Link
                    to="/@northstarlearn"
                    className="text-xs font-medium text-[#1D4ED8] hover:underline"
                  >
                    View profile →
                  </Link>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Band */}
      <section className="bg-[#0B1324] text-white">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Build better assessments. Learn from every attempt.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#CBD5E1] max-w-xl mx-auto">
            Select your role to explore the Teacher workspace, Student examination room, or public
            Institute discovery across all 32 interactive screens.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/teacher/signup"
              className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-lg text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#2563EB] transition-colors"
            >
              Create Teacher Account
            </Link>
            <Link
              to="/student/signup"
              className="px-5 py-3 min-h-[44px] inline-flex items-center rounded-lg text-sm font-medium border border-white/25 text-white hover:bg-white/10 transition-colors"
            >
              Create Student Account
            </Link>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
