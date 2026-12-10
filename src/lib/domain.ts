import type {
  ExamAnswerRecord,
  InstituteProfile,
  PricingPlan,
  ScreenDefinition,
  StudentAttemptReport,
  TestQuestion,
  TopicPerformance,
} from '@/types/edvique';

export function formatInr(amount: number): string {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function computeAnnualSavings(plan: PricingPlan): {
  annualSavings: number;
  savingsPercent: number;
  monthlyEquivalent: number;
} {
  const fullMonthlyTotal = plan.monthly * 12;
  const annualSavings = Math.max(0, fullMonthlyTotal - plan.yearly);
  const savingsPercent = fullMonthlyTotal > 0 ? Math.round((annualSavings / fullMonthlyTotal) * 100) : 0;
  const monthlyEquivalent = Math.round(plan.yearly / 12);
  return { annualSavings, savingsPercent, monthlyEquivalent };
}

export function validateScreenRegistryCounts(registry: ScreenDefinition[]): {
  total: number;
  byGroup: Record<string, number>;
  groupDetailValid: boolean;
  uniqueIds: boolean;
  uniquePaths: boolean;
} {
  const byGroup: Record<string, number> = {};
  const idSet = new Set<string>();
  const pathSet = new Set<string>();

  for (const s of registry) {
    byGroup[s.group] = (byGroup[s.group] ?? 0) + 1;
    idSet.add(s.id);
    pathSet.add(s.path);
  }

  const groupDetail = registry.find((s) => s.id === 'group-detail');
  const groupDetailValid =
    Boolean(groupDetail) &&
    groupDetail?.group === 'Teacher Portal' &&
    groupDetail?.role === 'shared';

  return {
    total: registry.length,
    byGroup,
    groupDetailValid,
    uniqueIds: idSet.size === registry.length,
    uniquePaths: pathSet.size === registry.length,
  };
}

export function calculateTestTotals(questions: TestQuestion[]): {
  questionCount: number;
  totalMarks: number;
  topicCount: number;
  byType: { type: string; count: number; totalMarks: number }[];
} {
  const topics = new Set<string>();
  const typeMap = new Map<string, { count: number; totalMarks: number }>();
  let totalMarks = 0;

  for (const q of questions) {
    totalMarks += q.marks;
    if (q.topic.trim()) topics.add(q.topic.trim());
    const entry = typeMap.get(q.type) ?? { count: 0, totalMarks: 0 };
    entry.count += 1;
    entry.totalMarks += q.marks;
    typeMap.set(q.type, entry);
  }

  const byType = Array.from(typeMap.entries()).map(([type, v]) => ({
    type,
    count: v.count,
    totalMarks: v.totalMarks,
  }));

  return {
    questionCount: questions.length,
    totalMarks,
    topicCount: topics.size,
    byType,
  };
}

export interface ExploreFilters {
  query: string;
  location: string;
  subject: string;
  category: 'All' | 'Institute' | 'Teacher';
}

export function filterExploreProfiles(
  profiles: InstituteProfile[],
  filters: ExploreFilters
): InstituteProfile[] {
  const q = filters.query.trim().toLowerCase();
  return profiles.filter((profile) => {
    if (filters.category !== 'All' && profile.category !== filters.category) {
      return false;
    }
    if (filters.location !== 'All' && !profile.location.toLowerCase().includes(filters.location.toLowerCase())) {
      return false;
    }
    if (
      filters.subject !== 'All' &&
      !profile.subjects.some((s) => s.toLowerCase() === filters.subject.toLowerCase())
    ) {
      return false;
    }
    if (!q) return true;
    return (
      profile.name.toLowerCase().includes(q) ||
      profile.handle.toLowerCase().includes(q) ||
      profile.bio.toLowerCase().includes(q) ||
      profile.location.toLowerCase().includes(q) ||
      profile.subjects.some((s) => s.toLowerCase().includes(q))
    );
  });
}

export function evaluateExamAttempt(
  questions: TestQuestion[],
  answers: Record<string, ExamAnswerRecord>,
  meta: {
    attemptId: string;
    testTitle: string;
    instituteName: string;
    durationLabel: string;
  }
): StudentAttemptReport {
  let score = 0;
  let maxScore = 0;
  let objectiveGradedCount = 0;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  let pendingReviewCount = 0;

  const topicStats = new Map<string, { correct: number; total: number }>();

  const formatQuestionTime = (index: number, offsetSeconds: number) => {
    const total = 72 + index * 17 + offsetSeconds;
    const mins = Math.floor(total / 60);
    const secs = String(total % 60).padStart(2, '0');
    return `${mins}m ${secs}s`;
  };

  const questionResults = questions.map((q, index) => {
    maxScore += q.marks;
    const record = answers[q.id];
    const selected = record?.selectedAnswer?.trim() || null;

    if (!selected) {
      unansweredCount += 1;
      if (!q.isSubjective) {
        objectiveGradedCount += 1;
        const t = topicStats.get(q.topic) ?? { correct: 0, total: 0 };
        t.total += 1;
        topicStats.set(q.topic, t);
      }
      return {
        questionId: q.id,
        prompt: q.prompt,
        type: q.type,
        topic: q.topic,
        marks: q.marks,
        marksEarned: 0,
        selectedAnswer: null,
        correctAnswer: q.correctAnswer,
        status: 'unanswered' as const,
        timeSpentLabel: formatQuestionTime(index, 0),
      };
    }

    if (q.isSubjective) {
      pendingReviewCount += 1;
      return {
        questionId: q.id,
        prompt: q.prompt,
        type: q.type,
        topic: q.topic,
        marks: q.marks,
        marksEarned: 0,
        selectedAnswer: selected,
        correctAnswer: q.correctAnswer,
        status: 'pending-review' as const,
        timeSpentLabel: formatQuestionTime(index, 25),
      };
    }

    objectiveGradedCount += 1;
    const isCorrect = selected.toLowerCase() === q.correctAnswer.trim().toLowerCase();
    const t = topicStats.get(q.topic) ?? { correct: 0, total: 0 };
    t.total += 1;
    if (isCorrect) {
      t.correct += 1;
      correctCount += 1;
      score += q.marks;
    } else {
      incorrectCount += 1;
    }
    topicStats.set(q.topic, t);

    return {
      questionId: q.id,
      prompt: q.prompt,
      type: q.type,
      topic: q.topic,
      marks: q.marks,
      marksEarned: isCorrect ? q.marks : 0,
      selectedAnswer: selected,
      correctAnswer: q.correctAnswer,
      status: isCorrect ? ('correct' as const) : ('incorrect' as const),
      timeSpentLabel: formatQuestionTime(index, 6),
    };
  });

  const objectiveMaxScore = questions
    .filter((q) => !q.isSubjective)
    .reduce((sum, q) => sum + q.marks, 0);
  const percentage =
    objectiveMaxScore > 0 ? Math.round((score / objectiveMaxScore) * 100) : 0;
  const accuracyPct =
    objectiveGradedCount > 0 ? Math.round((correctCount / objectiveGradedCount) * 100) : 0;

  const topicBreakdown: TopicPerformance[] = Array.from(topicStats.entries()).map(
    ([topic, stat]) => {
      const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      const tier = pct >= 80 ? 'strong' : pct >= 60 ? 'moderate' : 'needs-attention';
      return {
        topic,
        correct: stat.correct,
        total: stat.total,
        accuracyPct: pct,
        tier,
      };
    }
  );

  // Per edvique-context.md Section 13.3: if excellent / no weak topics, show positive motivation without inventing weak topics
  const hasWeakTopics = topicBreakdown.some((t) => t.tier === 'needs-attention') || incorrectCount > 0;
  const motivationMode = !hasWeakTopics && correctCount > 0 ? 'encouraging-mastery' : 'topic-focus';
  const motivationMessage =
    motivationMode === 'encouraging-mastery'
      ? 'Outstanding accuracy across every evaluated topic. Your steady preparation is paying off—keep building on this momentum.'
      : 'Review the topics marked as needing attention below using your question-wise breakdown. Every attempt clarifies where to focus next.';

  return {
    attemptId: meta.attemptId,
    testTitle: meta.testTitle,
    instituteName: meta.instituteName,
    submittedAt: 'Just now (demo evaluation)',
    durationLabel: meta.durationLabel,
    score,
    maxScore: objectiveMaxScore > 0 ? objectiveMaxScore : maxScore,
    percentage,
    accuracyPct,
    correctCount,
    incorrectCount,
    unansweredCount,
    pendingReviewCount,
    topicBreakdown,
    questionResults,
    motivationMode,
    motivationMessage,
  };
}

export function validateEmailOrUsername(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return 'Please enter your email address or username.';
  if (trimmed.length < 3) return 'Must be at least 3 characters.';
  return null;
}

export function validatePassword(value: string): string | null {
  if (!value) return 'Please enter a password.';
  if (value.length < 6) return 'Password must be at least 6 characters.';
  return null;
}

export function evaluateJoinCodeEligibility(
  code: string,
  simulatedRule: 'eligible' | 'late-allowed' | 'late-denied' | 'private-restricted'
): {
  allowed: boolean;
  headline: string;
  detail: string;
} {
  const normalized = code.trim().toUpperCase();
  if (!normalized || normalized.length < 4) {
    return {
      allowed: false,
      headline: 'Invalid session code format',
      detail: 'Enter a valid EDVIQUE session code such as EDV-7K4P2.',
    };
  }
  if (simulatedRule === 'late-denied') {
    return {
      allowed: false,
      headline: 'Late entry window has closed',
      detail:
        'The configured grace period for this session has expired. In production, the server enforces this deadline authoritatively.',
    };
  }
  if (simulatedRule === 'private-restricted') {
    return {
      allowed: false,
      headline: 'Private Institute session — membership required',
      detail:
        'This session is restricted to approved Institute members. Request to join Northstar Learning or sign in with an authorized account.',
    };
  }
  if (simulatedRule === 'late-allowed') {
    return {
      allowed: true,
      headline: 'Eligible via late-entry grace window (demo state)',
      detail:
        'Late joining is enabled for this session. Note: whether late entrants receive full duration or remaining time is still a configurable product decision.',
    };
  }
  return {
    allowed: true,
    headline: 'Eligible to enter examination (demo state)',
    detail:
      'Session EDV-7K4P2 is open. Production eligibility and timer start are enforced server-side.',
  };
}
