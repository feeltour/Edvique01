import test from 'node:test';
import assert from 'node:assert/strict';
import { SCREEN_REGISTRY } from '../data/screenRegistry';
import { PRICING_PLANS, SEED_DRAFT_QUESTIONS, SEED_INSTITUTES } from '../data/mockSeed';
import {
  calculateTestTotals,
  computeAnnualSavings,
  evaluateExamAttempt,
  evaluateJoinCodeEligibility,
  filterExploreProfiles,
  formatInr,
  validateScreenRegistryCounts,
} from './domain';

test('32-screen registry preserves exact counts and group-detail metadata nuance', () => {
  const result = validateScreenRegistryCounts(SCREEN_REGISTRY);
  assert.equal(result.total, 32);
  assert.equal(result.byGroup['Public & Entry'], 7);
  assert.equal(result.byGroup['Teacher Portal'], 13);
  assert.equal(result.byGroup['Shared Discovery & Community'], 4);
  assert.equal(result.byGroup['Student Portal'], 8);
  assert.equal(result.groupDetailValid, true);
  assert.equal(result.uniqueIds, true);
  assert.equal(result.uniquePaths, true);
});

test('pricing savings calculations match V2 prototype plans', () => {
  const starter = computeAnnualSavings(PRICING_PLANS[0]);
  assert.equal(starter.annualSavings, 299 * 12 - 2999);
  assert.equal(formatInr(PRICING_PLANS[1].yearly), '₹6,999');

  const pro = computeAnnualSavings(PRICING_PLANS[2]);
  assert.equal(pro.annualSavings, 1999 * 12 - 19999);
  assert.equal(pro.savingsPercent, 17);
});

test('test totals dynamically reflect marks and question types', () => {
  const totals = calculateTestTotals(SEED_DRAFT_QUESTIONS);
  assert.equal(totals.questionCount, 8);
  assert.equal(totals.totalMarks, 18);
  assert.equal(totals.topicCount, 4);
});

test('explore search and category filters narrow results accurately', () => {
  const teachersOnly = filterExploreProfiles(SEED_INSTITUTES, {
    query: '',
    location: 'All',
    subject: 'All',
    category: 'Teacher',
  });
  assert.equal(teachersOnly.length, 1);
  assert.equal(teachersOnly[0].handle, '@teachername');

  const delhiSearch = filterExploreProfiles(SEED_INSTITUTES, {
    query: 'northstar',
    location: 'Delhi',
    subject: 'Mathematics',
    category: 'Institute',
  });
  assert.equal(delhiSearch.length, 1);
  assert.equal(delhiSearch[0].name, 'Northstar Learning');
});

test('exam evaluation computes topic accuracy and encourages perfect performance without inventing weak topics', () => {
  const perfectAnswers = Object.fromEntries(
    SEED_DRAFT_QUESTIONS.map((q) => [
      q.id,
      { questionId: q.id, selectedAnswer: q.correctAnswer, markedForReview: false, saved: true },
    ])
  );
  const report = evaluateExamAttempt(SEED_DRAFT_QUESTIONS, perfectAnswers, {
    attemptId: '123',
    testTitle: 'Test',
    instituteName: 'Northstar Learning',
    durationLabel: '30:00',
  });
  assert.equal(report.percentage, 100);
  assert.equal(report.incorrectCount, 0);
  assert.equal(report.pendingReviewCount, 1); // Short answer flagged for manual review
  assert.equal(report.motivationMode, 'encouraging-mastery');
});

test('join exam eligibility handles allowed and denied states honestly', () => {
  assert.equal(evaluateJoinCodeEligibility('EDV-7K4P2', 'eligible').allowed, true);
  assert.equal(evaluateJoinCodeEligibility('EDV-7K4P2', 'late-denied').allowed, false);
  assert.equal(evaluateJoinCodeEligibility('EDV-7K4P2', 'private-restricted').allowed, false);
  assert.equal(evaluateJoinCodeEligibility('', 'eligible').allowed, false);
});
