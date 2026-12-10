import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Pencil,
  Plus,
  Printer,
  Radio,
  RefreshCw,
  Share2,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { WorkspaceShell } from '@/components/layout/WorkspaceShell';
import {
  Button,
  Modal,
  NoticeBanner,
  SegmentedTabs,
  StatTile,
} from '@/components/ui/Primitives';
import { TextShimmer } from '@/components/motion/MotionPrimitives';
import { useEdviqueStore } from '@/stores/useEdviqueStore';
import { calculateTestTotals } from '@/lib/domain';
import type { DifficultyLevel, QuestionType, TestQuestion } from '@/types/edvique';

const ALL_FORMATS: QuestionType[] = [
  'MCQ',
  'Short answer',
  'Long answer',
  'Matching',
  'Puzzles',
  'True / False',
];

const PIPELINE_STEPS = [
  'Uploading source material',
  'Extracting concepts & definitions',
  'Identifying syllabus topics',
  'Generating demo draft questions',
  'Ready for Teacher review',
];

function CreatorStepper({ activeStep }: { activeStep: 1 | 2 | 3 | 4 | 5 }) {
  const steps = [
    { num: 1, label: 'Content' },
    { num: 2, label: 'Generate' },
    { num: 3, label: 'Structure' },
    { num: 4, label: 'Personalize' },
    { num: 5, label: 'Review' },
  ];

  return (
    <ol
      aria-label="Test creation workflow steps"
      className="grid grid-cols-5 gap-2 rounded-xl bg-white border border-[#E3E8F0] p-2.5 mb-6"
    >
      {steps.map((step) => {
        const isCurrent = step.num === activeStep;
        const isDone = step.num < activeStep;
        return (
          <li
            key={step.num}
            className={`flex items-center justify-center sm:justify-start gap-2 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors ${
              isCurrent
                ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                : isDone
                  ? 'text-[#0B1324]'
                  : 'text-[#64748B]'
            }`}
          >
            <span className="font-mono tabular-nums font-semibold">{step.num}.</span>
            <span className="truncate hidden sm:inline">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function CreateTestPage() {
  const navigate = useNavigate();
  const draftTest = useEdviqueStore((s) => s.draftTest);
  const updateDraftTest = useEdviqueStore((s) => s.updateDraftTest);
  const pushToast = useEdviqueStore((s) => s.pushToast);

  const [subject, setSubject] = useState(draftTest.subject);
  const [topic, setTopic] = useState(draftTest.topic);
  const [pastedContent, setPastedContent] = useState(draftTest.pastedContent);
  const [selectedFormats, setSelectedFormats] = useState<QuestionType[]>(
    draftTest.selectedFormats
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(draftTest.difficulty);
  const [files, setFiles] = useState(draftTest.sourceFiles);
  const [processingIndex, setProcessingIndex] = useState<number>(-1);
  const [simulateError, setSimulateError] = useState(false);
  const [pipelineError, setPipelineError] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const toggleFormat = (fmt: QuestionType) => {
    setSelectedFormats((prev) =>
      prev.includes(fmt) ? prev.filter((item) => item !== fmt) : [...prev, fmt]
    );
  };

  const attachFileList = (picked: FileList | null) => {
    if (!picked || picked.length === 0) return;
    const additions = Array.from(picked).map((f) => ({
      name: f.name,
      sizeLabel: `${Math.max(1, Math.round(f.size / 1024))} KB`,
      kind: f.name.split('.').pop()?.toUpperCase() || 'FILE',
    }));
    setFiles((prev) => {
      const existingNames = new Set(prev.map((p) => p.name));
      const unique = additions.filter((a) => !existingNames.has(a.name));
      return [...prev, ...unique];
    });
    pushToast(`Attached ${additions.length} local file(s) to UI demo queue.`, 'info');
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    attachFileList(e.target.files);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    attachFileList(e.dataTransfer.files);
  };

  const addSampleFile = () => {
    const samples = [
      { name: 'Geometry_Theorems_Summary.md', sizeLabel: '42 KB', kind: 'MD' },
      { name: 'Board_Diagram_Triangle.png', sizeLabel: '640 KB', kind: 'IMAGE' },
      { name: 'YouTube_Lecture_Transcript.txt', sizeLabel: '28 KB', kind: 'TXT' },
    ];
    const next = samples.find((s) => !files.some((f) => f.name === s.name)) ?? samples[0];
    if (!files.some((f) => f.name === next.name)) {
      setFiles((prev) => [...prev, next]);
      pushToast(`Attached sample ${next.kind} file: ${next.name}`, 'info');
    }
  };

  const removeFile = (name: string) => {
    setFiles((prev) => prev.filter((f) => f.name !== name));
  };

  const runSimulatedGeneration = () => {
    if (files.length === 0 && pastedContent.trim().length < 20) {
      setValidationError(
        'Attach at least one study file or paste at least 20 characters of source content.'
      );
      return;
    }
    if (selectedFormats.length === 0) {
      setValidationError('Select at least one question format to generate.');
      return;
    }
    setValidationError(null);
    setPipelineError(null);

    updateDraftTest({
      subject: subject.trim() || 'Mathematics',
      topic: topic.trim() || 'General Foundations',
      pastedContent,
      selectedFormats,
      difficulty,
      sourceFiles: files,
    });

    setProcessingIndex(0);
    PIPELINE_STEPS.forEach((_, idx) => {
      window.setTimeout(() => {
        if (simulateError && idx === 2) {
          setPipelineError(
            'Simulated extraction failure: one scanned page had low legibility. Retry or adjust pasted text.'
          );
          setProcessingIndex(-1);
          return;
        }
        if (!simulateError || idx < 2) {
          setProcessingIndex(idx);
        }
      }, idx * 420);
    });
  };

  const isComplete = processingIndex === PIPELINE_STEPS.length - 1;
  const isRunning = processingIndex >= 0 && !isComplete;
  const progressPct =
    processingIndex < 0 ? 0 : Math.round(((processingIndex + 1) / PIPELINE_STEPS.length) * 100);

  return (
    <WorkspaceShell
      portal="teacher"
      title="Create Test"
      subtitle="Upload notes or paste study content to prepare a structured examination draft. Generated drafts always require Teacher review."
      actions={
        <Link to="/teacher/create-test/review">
          <Button variant="secondary" size="sm">
            Open Current Draft ({draftTest.questions.length} Qs)
          </Button>
        </Link>
      }
    >
      <CreatorStepper activeStep={isComplete ? 3 : isRunning ? 2 : 1} />

      <div className="space-y-6">
        <NoticeBanner
          tone="info"
          title="Demo simulation notice"
          description="Live AI extraction and server-side document parsing are not connected in this UI prototype. Running generation below walks through the exact multi-stage UX using illustrative seeded questions."
        />

        {validationError ? <NoticeBanner tone="danger" title={validationError} /> : null}
        {pipelineError ? (
          <NoticeBanner
            tone="danger"
            title="Extraction step interrupted (simulated error state)"
            description={pipelineError}
            action={
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSimulateError(false);
                  setPipelineError(null);
                  runSimulatedGeneration();
                }}
              >
                <RefreshCw className="w-3.5 h-3.5" strokeWidth={1.75} />
                Retry Generation
              </Button>
            }
          />
        ) : null}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Source Content Inputs */}
          <section className="lg:col-span-7 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#0B1324]">1. Source material</h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Accepts PDF, Images, Markdown (.md), Plain Text (.txt), or pasted lecture/YouTube
                scripts.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="ct-subject" className="block text-xs font-medium text-[#0B1324]">
                  Subject
                </label>
                <input
                  id="ct-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="ct-topic" className="block text-xs font-medium text-[#0B1324]">
                  Chapter / Topic scope
                </label>
                <input
                  id="ct-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
                />
              </div>
            </div>

            {/* Drag-and-drop File Upload Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`rounded-xl border border-dashed p-5 space-y-3 transition-colors ${
                isDragging
                  ? 'border-[#1D4ED8] bg-[#EFF6FF]/60'
                  : 'border-[#CBD5E1] bg-[#F6F8FB]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E3E8F0] flex items-center justify-center text-[#1D4ED8]">
                    <Upload className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#0B1324]">
                      {isDragging ? 'Drop study files to attach' : 'Attach or drop study documents'}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      PDF · PNG/JPG · Markdown (.md) · Text (.txt)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <label className="inline-flex items-center justify-center gap-1.5 text-xs font-medium px-3 py-2 min-h-[36px] rounded-lg bg-white text-[#0B1324] border border-[#CBD5E1] hover:bg-[#F1F4F9] cursor-pointer transition-colors">
                    <span>Choose file</span>
                    <input
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg,.md,.txt"
                      multiple
                      onChange={handleFileInput}
                      className="sr-only"
                    />
                  </label>
                  <Button variant="ghost" size="sm" onClick={addSampleFile}>
                    + Add sample file
                  </Button>
                </div>
              </div>

              {files.length > 0 ? (
                <ul className="divide-y divide-[#E3E8F0] rounded-lg bg-white border border-[#E3E8F0]">
                  {files.map((file) => (
                    <li
                      key={file.name}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <FileText className="w-4 h-4 text-[#64748B] shrink-0" strokeWidth={1.75} />
                        <span className="font-medium text-[#0B1324] truncate">{file.name}</span>
                        <span className="text-[#64748B] font-mono shrink-0">
                          {file.kind} · {file.sizeLabel}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFile(file.name)}
                        aria-label={`Remove ${file.name}`}
                        className="text-[#64748B] hover:text-[#B91C1C] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-[#64748B]">No files attached yet.</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="ct-paste" className="block text-xs font-medium text-[#0B1324]">
                Or paste chapter notes / YouTube transcript
              </label>
              <textarea
                id="ct-paste"
                rows={4}
                value={pastedContent}
                onChange={(e) => setPastedContent(e.target.value)}
                placeholder="Paste textbook paragraphs, key theorems, or lecture scripts..."
                className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
              />
            </div>
          </section>

          {/* Generation Controls & Status */}
          <section className="lg:col-span-5 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="text-base font-semibold text-[#0B1324]">2. Question configuration</h2>
              <p className="text-xs text-[#64748B] mt-0.5">
                Starter supports MCQ only; Plus and Pro unlock all six formats.
              </p>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-xs font-medium text-[#0B1324]">Question formats</legend>
              <div className="grid grid-cols-2 gap-2">
                {ALL_FORMATS.map((fmt) => {
                  const checked = selectedFormats.includes(fmt);
                  return (
                    <label
                      key={fmt}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium cursor-pointer transition-colors ${
                        checked
                          ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                          : 'border-[#E3E8F0] bg-white text-[#42526B] hover:bg-[#F6F8FB]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFormat(fmt)}
                        className="accent-[#1D4ED8]"
                      />
                      <span>{fmt}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="space-y-1.5">
              <label htmlFor="ct-difficulty" className="block text-xs font-medium text-[#0B1324]">
                Target difficulty
              </label>
              <select
                id="ct-difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1324]"
              >
                <option value="Easy">Easy — Conceptual foundation</option>
                <option value="Medium">Medium — Standard chapter level</option>
                <option value="Hard">Hard — Competitive exam rigor</option>
              </select>
            </div>

            <label className="flex items-center gap-2 text-xs text-[#64748B] cursor-pointer">
              <input
                type="checkbox"
                checked={simulateError}
                onChange={(e) => setSimulateError(e.target.checked)}
                className="accent-[#1D4ED8]"
              />
              <span>Demo toggle: simulate extraction error &amp; retry path</span>
            </label>

            <Button
              variant="primary"
              className="w-full justify-center"
              loading={isRunning}
              onClick={runSimulatedGeneration}
            >
              <Sparkles className="w-4 h-4" strokeWidth={1.75} />
              {isRunning ? 'Running simulated pipeline...' : 'Generate Draft Questions (Demo)'}
            </Button>

            {/* Pipeline progress readout */}
            {processingIndex >= 0 ? (
              <div className="pt-4 border-t border-[#E3E8F0] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <p className="font-semibold text-[#0B1324]">Pipeline state</p>
                  <span className="font-mono tabular-nums text-[#1D4ED8] font-semibold">
                    {progressPct}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[#EEF2F7] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#1D4ED8] transition-[width] duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <ol className="space-y-1.5">
                  {PIPELINE_STEPS.map((label, idx) => {
                    const done = idx <= processingIndex;
                    const activeStep = isRunning && idx === processingIndex;
                    return (
                      <li
                        key={label}
                        className={`flex items-center gap-2 text-xs ${
                          done ? 'text-[#0B1324] font-medium' : 'text-[#94A3B8]'
                        }`}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            done ? 'text-[#15803D]' : 'text-[#CBD5E1]'
                          }`}
                          strokeWidth={1.75}
                        />
                        {activeStep ? <TextShimmer>{label}</TextShimmer> : <span>{label}</span>}
                      </li>
                    );
                  })}
                </ol>
                {isComplete ? (
                  <div className="pt-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full justify-center"
                      onClick={() => navigate('/teacher/create-test/review')}
                    >
                      Continue to Structure &amp; Review
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </Button>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>
        </div>
      </div>
    </WorkspaceShell>
  );
}

export function TestReviewPage() {
  const navigate = useNavigate();
  const draftTest = useEdviqueStore((s) => s.draftTest);
  const updateQuestion = useEdviqueStore((s) => s.updateQuestion);
  const addQuestion = useEdviqueStore((s) => s.addQuestion);
  const duplicateQuestion = useEdviqueStore((s) => s.duplicateQuestion);
  const deleteQuestion = useEdviqueStore((s) => s.deleteQuestion);

  const [teacherReviewed, setTeacherReviewed] = useState(false);
  const [typeFilter, setTypeFilter] = useState<'All' | QuestionType>('All');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editPrompt, setEditPrompt] = useState('');
  const [editMarks, setEditMarks] = useState(2);
  const [editTopic, setEditTopic] = useState('');

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newPrompt, setNewPrompt] = useState('');
  const [newType, setNewType] = useState<QuestionType>('MCQ');
  const [newTopic, setNewTopic] = useState('Algebra');
  const [newMarks, setNewMarks] = useState(2);
  const [newAnswer, setNewAnswer] = useState('Option A');

  const totals = calculateTestTotals(draftTest.questions);
  const visibleQuestions =
    typeFilter === 'All'
      ? draftTest.questions
      : draftTest.questions.filter((q) => q.type === typeFilter);

  const startEdit = (q: TestQuestion) => {
    setEditingId(q.id);
    setEditPrompt(q.prompt);
    setEditMarks(q.marks);
    setEditTopic(q.topic);
  };

  const commitEdit = (id: string) => {
    updateQuestion(id, {
      prompt: editPrompt.trim() || 'Untitled question',
      marks: Math.max(1, Number(editMarks) || 1),
      topic: editTopic.trim() || 'General',
    });
    setEditingId(null);
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrompt.trim()) return;
    const isSubj = newType === 'Short answer' || newType === 'Long answer';
    addQuestion({
      id: `q-${Date.now()}`,
      prompt: newPrompt.trim(),
      type: newType,
      topic: newTopic.trim() || 'General',
      difficulty: draftTest.difficulty,
      marks: Math.max(1, Number(newMarks) || 2),
      options:
        newType === 'MCQ'
          ? ['A. Option A', 'B. Option B', 'C. Option C', 'D. Option D']
          : newType === 'True / False'
            ? ['True', 'False']
            : undefined,
      correctAnswer: newAnswer.trim() || 'A. Option A',
      isSubjective: isSubj,
    });
    setNewPrompt('');
    setAddModalOpen(false);
  };

  const uniqueTypesInTest = Array.from(new Set(draftTest.questions.map((q) => q.type)));

  return (
    <WorkspaceShell
      portal="teacher"
      title="Review & Edit Test"
      subtitle={`${draftTest.title} · Verify every question, topic tag, and mark allocation before finalizing.`}
      actions={
        <>
          <Button variant="secondary" size="sm" onClick={() => setAddModalOpen(true)}>
            <Plus className="w-4 h-4" strokeWidth={1.75} />
            Add Question
          </Button>
          <Button
            variant="primary"
            size="sm"
            disabled={draftTest.questions.length === 0}
            onClick={() => navigate('/teacher/test/finalize')}
          >
            Continue to Personalize &amp; Export
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Button>
        </>
      }
    >
      <CreatorStepper activeStep={3} />

      <section aria-label="Test metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatTile label="Questions" value={totals.questionCount} note="Live draft total" />
        <StatTile label="Total Marks" value={totals.totalMarks} note="Auto-calculated" accent />
        <StatTile label="Topics Tagged" value={totals.topicCount} note="Used in weak-topic reports" />
        <StatTile label="Difficulty" value={draftTest.difficulty} note={draftTest.subject} />
      </section>

      {/* Question Distribution */}
      <section className="rounded-xl bg-white border border-[#E3E8F0] overflow-hidden mb-6">
        <div className="px-5 py-3.5 border-b border-[#E3E8F0] flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-[#0B1324]">
            Question distribution by format
          </h2>
          <span className="text-xs text-[#64748B]">Updates live as you edit</span>
        </div>

        {/* Stacked Mark Share Strip */}
        {totals.totalMarks > 0 ? (
          <div className="px-5 pt-4 pb-2">
            <div className="h-2.5 w-full rounded-full bg-[#EEF2F7] overflow-hidden flex">
              {totals.byType.map((row, idx) => {
                const widthPct = (row.totalMarks / totals.totalMarks) * 100;
                const colors = ['bg-[#1D4ED8]', 'bg-[#0369A1]', 'bg-[#15803D]', 'bg-[#64748B]'];
                return (
                  <div
                    key={row.type}
                    title={`${row.type}: ${row.totalMarks} marks`}
                    className={`h-full ${colors[idx % colors.length]} transition-[width] duration-300`}
                    style={{ width: `${widthPct}%` }}
                  />
                );
              })}
            </div>
          </div>
        ) : null}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E3E8F0] bg-[#F6F8FB] text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
                <th className="py-2.5 px-4">Format</th>
                <th className="py-2.5 px-4">Count</th>
                <th className="py-2.5 px-4">Marks</th>
                <th className="py-2.5 px-4">Evaluation Mode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3E8F0] text-sm">
              {totals.byType.map((row) => (
                <tr key={row.type}>
                  <td className="py-2.5 px-4 font-medium text-[#0B1324]">{row.type}</td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-[#0B1324]">{row.count}</td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-[#0B1324]">
                    {row.totalMarks}
                  </td>
                  <td className="py-2.5 px-4 text-xs text-[#42526B]">
                    {row.type === 'Short answer' || row.type === 'Long answer'
                      ? 'Manual Teacher review (provisional rubric)'
                      : 'Objective auto-evaluation'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Editable Question List */}
      <section className="space-y-4 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-[#0B1324]">
              Question bank ({visibleQuestions.length} of {draftTest.questions.length})
            </h2>
            <p className="text-xs text-[#64748B]">Edit inline, duplicate, or remove questions</p>
          </div>
          <SegmentedTabs
            ariaLabel="Filter question bank by format"
            value={typeFilter}
            onChange={setTypeFilter}
            options={[
              { value: 'All', label: 'All', count: draftTest.questions.length },
              ...uniqueTypesInTest.map((t) => ({
                value: t,
                label: t,
                count: draftTest.questions.filter((q) => q.type === t).length,
              })),
            ]}
          />
        </div>

        {visibleQuestions.map((q, index) => {
          const isEditing = editingId === q.id;
          return (
            <article
              key={q.id}
              className="rounded-xl bg-white border border-[#E3E8F0] p-5 space-y-3 hover:border-[#CBD5E1] transition-colors"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="text-xs text-[#64748B] flex flex-wrap items-center gap-1.5">
                  <span className="font-mono font-semibold text-[#0B1324]">Q{index + 1}</span>
                  <span>·</span>
                  <span>{q.type}</span>
                  <span>·</span>
                  <span>{q.topic}</span>
                  <span>·</span>
                  <span>{q.difficulty}</span>
                  <span>·</span>
                  <span className="font-mono text-[#0B1324]">{q.marks} marks</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => startEdit(q)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#42526B] hover:text-[#0B1324] px-2.5 py-1.5 rounded-md hover:bg-[#F1F4F9] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" strokeWidth={1.75} />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => duplicateQuestion(q.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#42526B] hover:text-[#0B1324] px-2.5 py-1.5 rounded-md hover:bg-[#F1F4F9] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />
                    Duplicate
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteQuestion(q.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] px-2.5 py-1.5 rounded-md cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                    Delete
                  </button>
                </div>
              </div>

              {isEditing ? (
                <div className="space-y-3 pt-2 border-t border-[#E3E8F0]">
                  <textarea
                    rows={2}
                    value={editPrompt}
                    onChange={(e) => setEditPrompt(e.target.value)}
                    className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0B1324]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={editTopic}
                      onChange={(e) => setEditTopic(e.target.value)}
                      placeholder="Topic"
                      className="rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0B1324]"
                    />
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={editMarks}
                      onChange={(e) => setEditMarks(Number(e.target.value))}
                      className="rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm font-mono text-[#0B1324]"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="primary" size="sm" onClick={() => commitEdit(q.id)}>
                      Save Question
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => setEditingId(null)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-sm font-medium text-[#0B1324] leading-relaxed">{q.prompt}</p>
                  {q.options ? (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#42526B]">
                      {q.options.map((opt) => (
                        <li
                          key={opt}
                          className={`rounded-md px-3 py-1.5 border ${
                            opt === q.correctAnswer
                              ? 'border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D] font-medium'
                              : 'border-[#E3E8F0] bg-[#F6F8FB]'
                          }`}
                        >
                          {opt}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-[#42526B] bg-[#F6F8FB] rounded-md px-3 py-2 border border-[#E3E8F0]">
                      Model guidance: {q.correctAnswer}
                    </p>
                  )}
                </>
              )}
            </article>
          );
        })}
      </section>

      {/* Teacher Review Safeguard */}
      <div className="rounded-xl bg-white border border-[#E3E8F0] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <label className="flex items-start gap-3 text-sm text-[#0B1324] cursor-pointer">
          <input
            type="checkbox"
            checked={teacherReviewed}
            onChange={(e) => setTeacherReviewed(e.target.checked)}
            className="mt-1 accent-[#1D4ED8]"
          />
          <span>
            <span className="font-semibold block">Teacher review confirmation</span>
            <span className="text-xs text-[#64748B]">
              I have verified question wording, answer keys, and syllabus accuracy before finalizing
              or publishing.
            </span>
          </span>
        </label>
        <Button
          variant="primary"
          disabled={!teacherReviewed || draftTest.questions.length === 0}
          onClick={() => navigate('/teacher/test/finalize')}
        >
          Proceed to Finalize
          <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
        </Button>
      </div>

      {/* Add Question Modal */}
      <Modal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        title="Add Question to Draft"
        description="Questions added here immediately update the live test marks and distribution."
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleAddQuestion}>
              Add to Test
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddQuestion} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="nq-prompt" className="block text-xs font-medium text-[#0B1324]">
              Question prompt
            </label>
            <textarea
              id="nq-prompt"
              rows={3}
              value={newPrompt}
              onChange={(e) => setNewPrompt(e.target.value)}
              placeholder="Write the question statement..."
              className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm text-[#0B1324]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="nq-type" className="block text-xs font-medium text-[#0B1324]">
                Format
              </label>
              <select
                id="nq-type"
                value={newType}
                onChange={(e) => setNewType(e.target.value as QuestionType)}
                className="w-full rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-sm"
              >
                {ALL_FORMATS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="nq-marks" className="block text-xs font-medium text-[#0B1324]">
                Marks
              </label>
              <input
                id="nq-marks"
                type="number"
                min={1}
                max={20}
                value={newMarks}
                onChange={(e) => setNewMarks(Number(e.target.value))}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm font-mono"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="nq-topic" className="block text-xs font-medium text-[#0B1324]">
                Topic tag
              </label>
              <input
                id="nq-topic"
                type="text"
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="nq-ans" className="block text-xs font-medium text-[#0B1324]">
                Expected answer
              </label>
              <input
                id="nq-ans"
                type="text"
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                className="w-full rounded-lg border border-[#CBD5E1] px-3 py-2 text-sm"
              />
            </div>
          </div>
        </form>
      </Modal>
    </WorkspaceShell>
  );
}

export function TestExportPage() {
  const navigate = useNavigate();
  const draftTest = useEdviqueStore((s) => s.draftTest);
  const myInstitute = useEdviqueStore((s) => s.myInstitute);
  const updateDraftTest = useEdviqueStore((s) => s.updateDraftTest);
  const pushToast = useEdviqueStore((s) => s.pushToast);

  const [title, setTitle] = useState(draftTest.title);
  const [instructions, setInstructions] = useState(draftTest.instructions);
  const [theme, setTheme] = useState(draftTest.theme);
  const [includeInstituteHeader, setIncludeInstituteHeader] = useState(true);

  const totals = calculateTestTotals(draftTest.questions);

  const syncChanges = (patch?: Partial<typeof draftTest>) => {
    updateDraftTest({
      title: title.trim() || draftTest.title,
      instructions: instructions.trim(),
      theme,
      instituteName: myInstitute.name,
      ...patch,
    });
  };

  const handleExportHtml = () => {
    syncChanges();
    const htmlDoc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${title}</title>
<style>
  body { font-family: Georgia, serif; max-width: 780px; margin: 40px auto; color: #0f172a; line-height: 1.6; }
  header { border-bottom: 2px solid #0f172a; padding-bottom: 12px; margin-bottom: 24px; }
  h1 { margin: 0 0 6px; font-size: 22px; }
  .meta { font-size: 13px; color: #475569; }
  .q { margin-bottom: 18px; }
</style>
</head>
<body>
  <header>
    ${includeInstituteHeader ? `<div><strong>${myInstitute.name}</strong> (${myInstitute.handle})</div>` : ''}
    <h1>${title}</h1>
    <div class="meta">Theme: ${theme} · Questions: ${totals.questionCount} · Total Marks: ${totals.totalMarks}</div>
    <p>${instructions}</p>
  </header>
  ${draftTest.questions
    .map(
      (q, i) =>
        `<div class="q"><strong>Q${i + 1}.</strong> (${q.marks} marks · ${q.type}) ${q.prompt}${
          q.options ? `<ul>${q.options.map((o) => `<li>${o}</li>`).join('')}</ul>` : ''
        }</div>`
    )
    .join('\n')}
</body>
</html>`;
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48)}.html`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Exported formatted HTML examination paper (demo artifact).', 'success');
  };

  const handleExportPdfDemo = () => {
    syncChanges();
    pushToast(
      'Server PDF rendering is not connected; opening print-formatted dialog or use Export HTML.',
      'info'
    );
    window.print?.();
  };

  const handleCopyShareLink = () => {
    const link = `${window.location.origin}/@northstarlearn`;
    navigator.clipboard?.writeText(link).catch(() => {});
    pushToast(`Copied public preview link: ${link}`, 'success');
  };

  const paperStyles =
    theme === 'Classic examination paper'
      ? 'font-serif border-[#0B1324]/25 bg-[#FFFEFA]'
      : theme === 'Institute branded'
        ? 'border-[#1D4ED8]/35 bg-white'
        : 'border-[#E3E8F0] bg-white';

  return (
    <WorkspaceShell
      portal="teacher"
      title="Personalize & Export"
      subtitle="Style the examination paper, export offline artifacts, or launch a separate Live Examination Session."
      actions={
        <Link to="/teacher/create-test/review">
          <Button variant="secondary" size="sm">
            Back to Review
          </Button>
        </Link>
      }
    >
      <CreatorStepper activeStep={5} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Controls */}
        <section className="lg:col-span-5 rounded-xl bg-white border border-[#E3E8F0] p-5 sm:p-6 space-y-5 no-print">
          <h2 className="text-base font-semibold text-[#0B1324]">Paper settings</h2>

          <div className="space-y-1.5">
            <label htmlFor="exp-title" className="block text-xs font-medium text-[#0B1324]">
              Examination title
            </label>
            <input
              id="exp-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => syncChanges()}
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="exp-inst" className="block text-xs font-medium text-[#0B1324]">
              Student instructions
            </label>
            <textarea
              id="exp-inst"
              rows={3}
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              onBlur={() => syncChanges()}
              className="w-full rounded-lg border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0B1324]"
            />
          </div>

          <fieldset className="space-y-2">
            <legend className="text-xs font-medium text-[#0B1324]">Paper theme</legend>
            {(['Clean / Minimal', 'Classic examination paper', 'Institute branded'] as const).map(
              (option) => (
                <label
                  key={option}
                  className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                    theme === option
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8] font-medium'
                      : 'border-[#E3E8F0] text-[#42526B] hover:bg-[#F6F8FB]'
                  }`}
                >
                  <span>{option}</span>
                  <input
                    type="radio"
                    name="paper-theme"
                    checked={theme === option}
                    onChange={() => {
                      setTheme(option);
                      syncChanges({ theme: option });
                    }}
                    className="accent-[#1D4ED8]"
                  />
                </label>
              )
            )}
          </fieldset>

          <label className="flex items-center gap-2 text-xs text-[#42526B] cursor-pointer">
            <input
              type="checkbox"
              checked={includeInstituteHeader}
              onChange={(e) => setIncludeInstituteHeader(e.target.checked)}
              className="accent-[#1D4ED8]"
            />
            <span>Include {myInstitute.name} header &amp; monogram on exported paper</span>
          </label>

          <div className="pt-4 border-t border-[#E3E8F0] space-y-2.5">
            <div className="grid grid-cols-2 gap-2.5">
              <Button variant="secondary" size="sm" onClick={handleExportPdfDemo}>
                <Printer className="w-4 h-4" strokeWidth={1.75} />
                Print / PDF
              </Button>
              <Button variant="secondary" size="sm" onClick={handleExportHtml}>
                <Download className="w-4 h-4" strokeWidth={1.75} />
                Export HTML
              </Button>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-center"
              onClick={handleCopyShareLink}
            >
              <Share2 className="w-4 h-4" strokeWidth={1.75} />
              Copy Share Link
            </Button>
          </div>

          <div className="pt-4 border-t border-[#E3E8F0] space-y-2.5">
            <p className="text-xs text-[#64748B]">
              Generated test papers and live examination sessions are separate entities—host this
              test whenever your batch is ready.
            </p>
            <Button
              variant="primary"
              className="w-full justify-center"
              onClick={() => {
                syncChanges();
                navigate('/teacher/host/create');
              }}
            >
              <Radio className="w-4 h-4" strokeWidth={1.75} />
              Host as Live Test
            </Button>
            <Button
              variant="secondary"
              className="w-full justify-center"
              onClick={() => {
                syncChanges();
                pushToast('Draft queued for community publication.', 'info');
                navigate('/teacher/community');
              }}
            >
              Publish to Community
            </Button>
          </div>
        </section>

        {/* Right column: Live Paper Preview */}
        <section className="lg:col-span-7">
          <div className={`rounded-xl border p-6 sm:p-8 shadow-[var(--edv-shadow-stage)] ${paperStyles}`}>
            <div
              className={`pb-5 mb-6 border-b ${
                theme === 'Institute branded' ? 'border-[#1D4ED8]/25' : 'border-[#CBD5E1]'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  {includeInstituteHeader ? (
                    <p
                      className={`text-xs font-semibold uppercase tracking-wide ${
                        theme === 'Institute branded' ? 'text-[#1D4ED8]' : 'text-[#42526B]'
                      }`}
                    >
                      {myInstitute.name} · {myInstitute.handle}
                    </p>
                  ) : null}
                  <h2 className="mt-1 text-xl font-bold text-[#0B1324]">{title}</h2>
                  <p className="mt-1.5 text-xs text-[#64748B] font-mono tabular-nums">
                    {totals.questionCount} Questions · {totals.totalMarks} Total Marks ·{' '}
                    {draftTest.difficulty} Difficulty
                  </p>
                </div>
                {includeInstituteHeader ? (
                  <div className="w-11 h-11 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] flex items-center justify-center font-bold text-sm shrink-0">
                    {myInstitute.monogram}
                  </div>
                ) : null}
              </div>
              {instructions ? (
                <p className="mt-4 text-xs text-[#42526B] leading-relaxed bg-[#F6F8FB] rounded-lg p-3 border border-[#E3E8F0]">
                  <strong className="text-[#0B1324]">Instructions:</strong> {instructions}
                </p>
              ) : null}
            </div>

            <ol className="space-y-5">
              {draftTest.questions.slice(0, 5).map((q, idx) => (
                <li key={q.id} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-sm font-medium text-[#0B1324]">
                      <span className="font-mono font-semibold mr-2">Q{idx + 1}.</span>
                      {q.prompt}
                    </p>
                    <span className="text-xs font-mono text-[#64748B] shrink-0">[{q.marks}m]</span>
                  </div>
                  {q.options ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-6 text-xs text-[#42526B]">
                      {q.options.map((o) => (
                        <p key={o}>{o}</p>
                      ))}
                    </div>
                  ) : (
                    <div className="ml-6 h-10 rounded border border-dashed border-[#CBD5E1] bg-[#F6F8FB]/60" />
                  )}
                </li>
              ))}
            </ol>

            {draftTest.questions.length > 5 ? (
              <p className="mt-6 pt-4 border-t border-[#E3E8F0] text-xs text-[#64748B] flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>
                  Showing first 5 of {draftTest.questions.length} questions in preview. Full paper
                  is included in HTML export.
                </span>
              </p>
            ) : null}
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}
