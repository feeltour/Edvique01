export type UserRole = 'teacher' | 'student';
export type SessionRole = UserRole | null;
export type ScreenGroup =
  | 'Public & Entry'
  | 'Teacher Portal'
  | 'Shared Discovery & Community'
  | 'Student Portal';

export type ScreenRoleMeta = 'public' | 'teacher' | 'student' | 'shared';

export type ScreenId =
  | 'landing'
  | 'pricing'
  | 'choose-role'
  | 'teacher-login'
  | 'student-login'
  | 'teacher-signup'
  | 'student-signup'
  | 'institute-setup'
  | 'teacher-home'
  | 'create-test'
  | 'test-review'
  | 'test-export'
  | 'host-setup'
  | 'host-live'
  | 'teacher-community'
  | 'group-detail'
  | 'join-requests'
  | 'teacher-reports'
  | 'teacher-report-detail'
  | 'institute-manage'
  | 'explore'
  | 'institute-public'
  | 'teacher-public'
  | 'notifications'
  | 'student-home'
  | 'student-community'
  | 'student-tests'
  | 'join-exam'
  | 'exam-room'
  | 'student-report'
  | 'leaderboard'
  | 'student-profile';

export interface ScreenDefinition {
  id: ScreenId;
  group: ScreenGroup;
  role: ScreenRoleMeta;
  title: string;
  path: string;
  v2Url: string;
  desc: string;
}

export interface PricingPlan {
  id: 'starter' | 'plus' | 'pro';
  name: string;
  monthly: number;
  yearly: number;
  credits: number;
  tag: string;
  featured?: boolean;
  features: string[];
  hosting: string;
  analytics: string;
}

export type QuestionType =
  | 'MCQ'
  | 'Short answer'
  | 'Long answer'
  | 'Matching'
  | 'Puzzles'
  | 'True / False';

export type DifficultyLevel = 'Easy' | 'Medium' | 'Hard';

export interface TestQuestion {
  id: string;
  prompt: string;
  type: QuestionType;
  topic: string;
  difficulty: DifficultyLevel;
  marks: number;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
  isSubjective?: boolean;
}

export interface DraftTest {
  id: string;
  title: string;
  subject: string;
  topic: string;
  instructions: string;
  theme: 'Clean / Minimal' | 'Classic examination paper' | 'Institute branded';
  instituteName: string;
  selectedFormats: QuestionType[];
  difficulty: DifficultyLevel;
  sourceFiles: { name: string; sizeLabel: string; kind: string }[];
  pastedContent: string;
  questions: TestQuestion[];
}

export interface InstituteProfile {
  id: string;
  name: string;
  handle: string;
  category: 'Institute' | 'Teacher';
  location: string;
  subjects: string[];
  bio: string;
  website: string;
  followers: number;
  joinedStudents: number | null;
  profileViews: number;
  publishedTestsCount: number;
  monogram: string;
  accentTone: 'cobalt' | 'slate' | 'emerald' | 'indigo';
  provisionalVerificationNote: string;
}

export interface JoinRequestItem {
  id: string;
  studentName: string;
  handle: string;
  requestedAt: string;
  targetBatch: string;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorHandle: string;
  authorInitial: string;
  timestamp: string;
  title: string;
  body: string;
  kind: 'announcement' | 'test-published' | 'upcoming-exam' | 'group-post';
  groupId?: string;
  linkedRoute?: string;
  linkedLabel?: string;
  likes: number;
  likedByMe: boolean;
  reactions: number;
  reactedByMe: boolean;
}

export interface LiveParticipant {
  id: string;
  name: string;
  handle: string;
  joinStatus: 'Joined on time' | 'Late entry' | 'Not joined';
  attemptStatus: 'Submitted' | 'In progress' | 'Pending';
  timeSpent: string;
  progressPct: number;
}

export interface LiveSessionConfig {
  id: string;
  sessionCode: string;
  testId: string;
  testTitle: string;
  sessionName: string;
  access: 'Public' | 'Private';
  startMode: 'Schedule for later' | 'Publish / start now';
  startDate: string;
  startTime: string;
  allowOnTimeJoin: boolean;
  allowLateJoining: boolean;
  lateGracePeriod: string;
  lateDurationPolicy: 'Pending product decision (configurable)' | 'Full duration' | 'Remaining session time';
  timeMode: 'Time-limited' | 'No time limit';
  durationMinutes: number;
  state: 'Active' | 'Scheduled' | 'Closed';
  participants: LiveParticipant[];
}

export type NotificationCategory =
  | 'Test'
  | 'Reminder'
  | 'Institute'
  | 'Result'
  | 'Social'
  | 'Group';

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  category: NotificationCategory;
  timestamp: string;
  read: boolean;
  targetRoute: string;
}

export interface ExamAnswerRecord {
  questionId: string;
  selectedAnswer: string;
  markedForReview: boolean;
  saved: boolean;
}

export interface EvaluatedQuestionResult {
  questionId: string;
  prompt: string;
  type: QuestionType;
  topic: string;
  marks: number;
  marksEarned: number;
  selectedAnswer: string | null;
  correctAnswer: string;
  status: 'correct' | 'incorrect' | 'unanswered' | 'pending-review';
  timeSpentLabel: string;
}

export interface TopicPerformance {
  topic: string;
  correct: number;
  total: number;
  accuracyPct: number;
  tier: 'strong' | 'moderate' | 'needs-attention';
}

export interface StudentAttemptReport {
  attemptId: string;
  testTitle: string;
  instituteName: string;
  submittedAt: string;
  durationLabel: string;
  score: number;
  maxScore: number;
  percentage: number;
  accuracyPct: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  pendingReviewCount: number;
  topicBreakdown: TopicPerformance[];
  questionResults: EvaluatedQuestionResult[];
  motivationMode: 'encouraging-mastery' | 'topic-focus';
  motivationMessage: string;
}

export interface LocalHistoryEntry {
  id: string;
  testTitle: string;
  instituteName: string;
  dateLabel: string;
  scoreLabel: string;
  percentage: number;
  reportPath: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'info' | 'success' | 'warning' | 'error';
}
