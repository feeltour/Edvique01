import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AppNotification,
  CommunityPost,
  DraftTest,
  ExamAnswerRecord,
  InstituteProfile,
  JoinRequestItem,
  LiveSessionConfig,
  LocalHistoryEntry,
  SessionRole,
  StudentAttemptReport,
  TestQuestion,
  ToastItem,
} from '@/types/edvique';
import {
  SEED_DRAFT_QUESTIONS,
  SEED_DRAFT_TEST,
  SEED_INSTITUTES,
  SEED_JOIN_REQUESTS,
  SEED_LIVE_SESSION,
  SEED_LOCAL_HISTORY,
  SEED_NOTIFICATIONS,
  SEED_POSTS,
} from '@/data/mockSeed';
import { evaluateExamAttempt } from '@/lib/domain';

interface StudentProfileData {
  displayName: string;
  username: string;
  bio: string;
  avatarInitials: string;
}

interface EdviqueState {
  // Demo session state (non-authoritative UI prototype)
  demoRole: SessionRole;
  billingCycle: 'monthly' | 'yearly';
  activeUserName: string;
  activeUserEmail: string;

  // Institute & Discovery
  institutes: InstituteProfile[];
  myInstitute: InstituteProfile;
  followedHandles: string[];
  joinRequestedHandles: string[];

  // Teacher Workflows
  draftTest: DraftTest;
  joinRequests: JoinRequestItem[];
  liveSession: LiveSessionConfig;
  posts: CommunityPost[];

  // Shared Notifications
  notifications: AppNotification[];

  // Student Workflows
  studentProfile: StudentProfileData;
  examAnswers: Record<string, ExamAnswerRecord>;
  latestReport: StudentAttemptReport;
  localHistory: LocalHistoryEntry[];

  // Transient UI Toast
  toasts: ToastItem[];

  // Actions
  loginDemo: (role: 'teacher' | 'student', email: string, name?: string) => void;
  logoutDemo: () => void;
  setBillingCycle: (cycle: 'monthly' | 'yearly') => void;
  updateMyInstitute: (patch: Partial<InstituteProfile>) => void;
  toggleFollow: (handle: string, displayName: string) => void;
  requestJoinInstitute: (handle: string, displayName: string) => void;
  resolveJoinRequest: (id: string, decision: 'accepted' | 'rejected') => void;
  updateDraftTest: (patch: Partial<DraftTest>) => void;
  updateQuestion: (id: string, patch: Partial<TestQuestion>) => void;
  addQuestion: (question: TestQuestion) => void;
  duplicateQuestion: (id: string) => void;
  deleteQuestion: (id: string) => void;
  updateLiveSession: (patch: Partial<LiveSessionConfig>) => void;
  refreshLiveParticipants: () => void;
  closeLiveSession: () => void;
  addCommunityPost: (title: string, body: string, groupId?: string) => void;
  togglePostLike: (postId: string) => void;
  togglePostReact: (postId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  setExamAnswer: (questionId: string, selectedAnswer: string) => void;
  toggleMarkForReview: (questionId: string) => void;
  submitExamAttempt: (elapsedLabel: string) => void;
  resetExamAttempt: () => void;
  updateStudentProfile: (patch: Partial<StudentProfileData>) => void;
  clearLocalHistory: () => void;
  pushToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
}

const DEFAULT_SEED_ANSWERS: Record<string, ExamAnswerRecord> = {
  q1: { questionId: 'q1', selectedAnswer: 'B. A symbol representing a value that can vary', markedForReview: false, saved: true },
  q2: { questionId: 'q2', selectedAnswer: 'B. 7', markedForReview: false, saved: true },
  q3: { questionId: 'q3', selectedAnswer: 'True', markedForReview: false, saved: true },
  q4: { questionId: 'q4', selectedAnswer: 'A. 10 cm', markedForReview: false, saved: true },
  q5: { questionId: 'q5', selectedAnswer: 'B. 15', markedForReview: false, saved: true },
  q6: { questionId: 'q6', selectedAnswer: 'False', markedForReview: false, saved: true },
  q7: { questionId: 'q7', selectedAnswer: 'Dividing by a negative flips the direction on the number line.', markedForReview: false, saved: true },
  q8: { questionId: 'q8', selectedAnswer: 'B. 3', markedForReview: false, saved: true },
};

const INITIAL_REPORT = evaluateExamAttempt(SEED_DRAFT_QUESTIONS, DEFAULT_SEED_ANSWERS, {
  attemptId: '123',
  testTitle: SEED_DRAFT_TEST.title,
  instituteName: 'Northstar Learning',
  durationLabel: '42:35',
});

export const useEdviqueStore = create<EdviqueState>()(
  persist(
    (set, get) => ({
      demoRole: null,
      billingCycle: 'monthly',
      activeUserName: 'Demo User',
      activeUserEmail: 'demo@edvique.edu',
      institutes: SEED_INSTITUTES,
      myInstitute: SEED_INSTITUTES[0],
      followedHandles: ['@northstarlearn', '@apexcircle'],
      joinRequestedHandles: [],
      draftTest: SEED_DRAFT_TEST,
      joinRequests: SEED_JOIN_REQUESTS,
      liveSession: SEED_LIVE_SESSION,
      posts: SEED_POSTS,
      notifications: SEED_NOTIFICATIONS,
      studentProfile: {
        displayName: 'Riya Verma',
        username: '@riya_verma',
        bio: 'Class 10 student preparing for Mathematics and Physics foundation assessments.',
        avatarInitials: 'RV',
      },
      examAnswers: {
        q1: { questionId: 'q1', selectedAnswer: 'B. A symbol representing a value that can vary', markedForReview: false, saved: true },
        q2: { questionId: 'q2', selectedAnswer: 'C. 9', markedForReview: false, saved: true },
        q3: { questionId: 'q3', selectedAnswer: 'True', markedForReview: true, saved: true },
      },
      latestReport: INITIAL_REPORT,
      localHistory: SEED_LOCAL_HISTORY,
      toasts: [],

      loginDemo: (role, email, name) => {
        const resolvedName =
          name?.trim() || (role === 'teacher' ? 'Ananya Deshmukh' : 'Riya Verma');
        set({
          demoRole: role,
          activeUserEmail: email.trim() || `${role}@edvique.edu`,
          activeUserName: resolvedName,
        });
        get().pushToast(
          `Signed into ${role === 'teacher' ? 'Teacher' : 'Student'} demo session (prototype only).`,
          'success'
        );
      },

      logoutDemo: () => {
        set({ demoRole: null });
        get().pushToast('Signed out of demo portal.', 'info');
      },

      setBillingCycle: (cycle) => set({ billingCycle: cycle }),

      updateMyInstitute: (patch) => {
        set((state) => {
          const updated = { ...state.myInstitute, ...patch };
          return {
            myInstitute: updated,
            institutes: state.institutes.map((inst) =>
              inst.id === updated.id ? updated : inst
            ),
          };
        });
        get().pushToast('Institute profile updated in demo state.', 'success');
      },

      toggleFollow: (handle, displayName) => {
        const { demoRole, followedHandles } = get();
        if (!demoRole) {
          get().pushToast(
            `Sign in as a Student or Teacher to follow ${displayName}.`,
            'warning'
          );
          return;
        }
        const already = followedHandles.includes(handle);
        set((state) => ({
          followedHandles: already
            ? state.followedHandles.filter((h) => h !== handle)
            : [...state.followedHandles, handle],
          institutes: state.institutes.map((inst) =>
            inst.handle === handle
              ? { ...inst, followers: inst.followers + (already ? -1 : 1) }
              : inst
          ),
        }));
        get().pushToast(
          already ? `Unfollowed ${displayName}.` : `Now following ${displayName}.`,
          'info'
        );
      },

      requestJoinInstitute: (handle, displayName) => {
        const { demoRole, joinRequestedHandles } = get();
        if (!demoRole) {
          get().pushToast(
            `Sign in with a Student account to request membership at ${displayName}.`,
            'warning'
          );
          return;
        }
        if (demoRole === 'teacher') {
          get().pushToast(
            'Join requests are submitted by Student accounts. Teachers manage incoming requests.',
            'info'
          );
          return;
        }
        if (joinRequestedHandles.includes(handle)) {
          get().pushToast(`Membership request to ${displayName} is already pending.`, 'info');
          return;
        }
        set((state) => ({
          joinRequestedHandles: [...state.joinRequestedHandles, handle],
        }));
        get().pushToast(
          `Join request sent to ${displayName} (separate from Following).`,
          'success'
        );
      },

      resolveJoinRequest: (id, decision) => {
        const target = get().joinRequests.find((r) => r.id === id);
        if (!target) return;
        set((state) => ({
          joinRequests: state.joinRequests.map((r) =>
            r.id === id ? { ...r, status: decision } : r
          ),
          myInstitute:
            decision === 'accepted'
              ? {
                  ...state.myInstitute,
                  joinedStudents: (state.myInstitute.joinedStudents ?? 0) + 1,
                }
              : state.myInstitute,
        }));
        get().pushToast(
          decision === 'accepted'
            ? `Accepted ${target.studentName} as an Institute member.`
            : `Declined join request from ${target.studentName}.`,
          decision === 'accepted' ? 'success' : 'info'
        );
      },

      updateDraftTest: (patch) =>
        set((state) => ({ draftTest: { ...state.draftTest, ...patch } })),

      updateQuestion: (id, patch) =>
        set((state) => ({
          draftTest: {
            ...state.draftTest,
            questions: state.draftTest.questions.map((q) =>
              q.id === id ? { ...q, ...patch } : q
            ),
          },
        })),

      addQuestion: (question) => {
        set((state) => ({
          draftTest: {
            ...state.draftTest,
            questions: [...state.draftTest.questions, question],
          },
        }));
        get().pushToast('Added question to test draft.', 'success');
      },

      duplicateQuestion: (id) => {
        const source = get().draftTest.questions.find((q) => q.id === id);
        if (!source) return;
        const copy: TestQuestion = {
          ...source,
          id: `q-${Date.now()}`,
          prompt: `${source.prompt} (Copy)`,
        };
        set((state) => ({
          draftTest: {
            ...state.draftTest,
            questions: [...state.draftTest.questions, copy],
          },
        }));
        get().pushToast('Duplicated question.', 'info');
      },

      deleteQuestion: (id) => {
        set((state) => ({
          draftTest: {
            ...state.draftTest,
            questions: state.draftTest.questions.filter((q) => q.id !== id),
          },
        }));
        get().pushToast('Removed question from draft.', 'info');
      },

      updateLiveSession: (patch) =>
        set((state) => ({
          liveSession: { ...state.liveSession, ...patch },
        })),

      refreshLiveParticipants: () => {
        set((state) => ({
          liveSession: {
            ...state.liveSession,
            participants: state.liveSession.participants.map((p) => {
              if (p.attemptStatus === 'In progress') {
                const nextPct = Math.min(100, p.progressPct + 16);
                return {
                  ...p,
                  progressPct: nextPct,
                  attemptStatus: nextPct >= 100 ? 'Submitted' : 'In progress',
                  timeSpent: nextPct >= 100 ? '44 min' : '35 min',
                };
              }
              if (p.attemptStatus === 'Pending') {
                return {
                  ...p,
                  joinStatus: 'Late entry',
                  attemptStatus: 'In progress',
                  timeSpent: '5 min',
                  progressPct: 18,
                };
              }
              return p;
            }),
          },
        }));
        get().pushToast('Participant statuses refreshed (simulated live demo).', 'info');
      },

      closeLiveSession: () => {
        set((state) => ({
          liveSession: { ...state.liveSession, state: 'Closed' },
        }));
        get().pushToast('Live session marked closed in demo state.', 'warning');
      },

      addCommunityPost: (title, body, groupId) => {
        const { myInstitute } = get();
        const newPost: CommunityPost = {
          id: `post-${Date.now()}`,
          authorName: myInstitute.name,
          authorHandle: myInstitute.handle,
          authorInitial: myInstitute.monogram,
          timestamp: 'Just now',
          title: title.trim(),
          body: body.trim(),
          kind: groupId ? 'group-post' : 'announcement',
          groupId,
          likes: 0,
          likedByMe: false,
          reactions: 0,
          reactedByMe: false,
        };
        set((state) => ({ posts: [newPost, ...state.posts] }));
        get().pushToast('Educational update published to demo feed.', 'success');
      },

      togglePostLike: (postId) => {
        set((state) => ({
          posts: state.posts.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  likedByMe: !p.likedByMe,
                  likes: p.likes + (p.likedByMe ? -1 : 1),
                }
              : p
          ),
        }));
      },

      togglePostReact: (postId) => {
        set((state) => ({
          posts: state.posts.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  reactedByMe: !p.reactedByMe,
                  reactions: p.reactions + (p.reactedByMe ? -1 : 1),
                }
              : p
          ),
        }));
      },

      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markAllNotificationsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        }));
        get().pushToast('All notifications marked as read.', 'info');
      },

      setExamAnswer: (questionId, selectedAnswer) =>
        set((state) => ({
          examAnswers: {
            ...state.examAnswers,
            [questionId]: {
              questionId,
              selectedAnswer,
              markedForReview: state.examAnswers[questionId]?.markedForReview ?? false,
              saved: true,
            },
          },
        })),

      toggleMarkForReview: (questionId) =>
        set((state) => {
          const existing = state.examAnswers[questionId];
          return {
            examAnswers: {
              ...state.examAnswers,
              [questionId]: {
                questionId,
                selectedAnswer: existing?.selectedAnswer ?? '',
                markedForReview: !(existing?.markedForReview ?? false),
                saved: existing?.saved ?? false,
              },
            },
          };
        }),

      submitExamAttempt: (elapsedLabel) => {
        const { draftTest, examAnswers, localHistory } = get();
        const evaluated = evaluateExamAttempt(draftTest.questions, examAnswers, {
          attemptId: '123',
          testTitle: draftTest.title,
          instituteName: draftTest.instituteName,
          durationLabel: elapsedLabel,
        });
        const newEntry: LocalHistoryEntry = {
          id: `hist-${Date.now()}`,
          testTitle: draftTest.title,
          instituteName: draftTest.instituteName,
          dateLabel: 'Just now',
          scoreLabel: `${evaluated.score} / ${evaluated.maxScore}`,
          percentage: evaluated.percentage,
          reportPath: '/student/reports/123',
        };
        set({
          latestReport: evaluated,
          localHistory: [newEntry, ...localHistory],
        });
        get().pushToast('Examination submitted. Private report generated (demo).', 'success');
      },

      resetExamAttempt: () => set({ examAnswers: {} }),

      updateStudentProfile: (patch) => {
        set((state) => ({
          studentProfile: { ...state.studentProfile, ...patch },
        }));
        get().pushToast('Student profile saved in local demo state.', 'success');
      },

      clearLocalHistory: () => {
        set({ localHistory: [] });
        get().pushToast(
          'Browser-local history cleared. Authoritative server exam records are unaffected.',
          'info'
        );
      },

      pushToast: (message, tone = 'info') => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({
          toasts: [...state.toasts.slice(-2), { id, message, tone }],
        }));
        setTimeout(() => {
          set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id),
          }));
        }, 3400);
      },

      dismissToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),
    }),
    {
      name: 'edvique-ui-demo-v1',
      partialize: (state) => ({
        demoRole: state.demoRole,
        billingCycle: state.billingCycle,
        activeUserName: state.activeUserName,
        activeUserEmail: state.activeUserEmail,
        followedHandles: state.followedHandles,
        joinRequestedHandles: state.joinRequestedHandles,
        joinRequests: state.joinRequests,
        localHistory: state.localHistory,
        studentProfile: state.studentProfile,
      }),
    }
  )
);
