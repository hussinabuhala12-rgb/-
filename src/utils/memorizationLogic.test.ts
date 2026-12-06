import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRecallQuestions,
  computeSurahProgress,
  formatAyahCount,
  getDueReviews,
  maskAyahText,
  scheduleNextReview,
  stripTashkeel,
  toArabicNumerals,
  updateStreak,
} from './memorizationLogic';
import { getLocalSurahIfAvailable } from '../data/surahTexts';

test('toArabicNumerals converts Western digits to Eastern Arabic numerals', () => {
  assert.equal(toArabicNumerals(1), '١');
  assert.equal(toArabicNumerals(114), '١١٤');
  assert.equal(toArabicNumerals(0), '٠');
});

test('formatAyahCount uses proper Arabic pluralization rules', () => {
  assert.equal(formatAyahCount(1), 'آية واحدة');
  assert.equal(formatAyahCount(2), 'آيتان');
  assert.equal(formatAyahCount(3), '٣ آيات');
  assert.equal(formatAyahCount(7), '٧ آيات');
  assert.equal(formatAyahCount(11), '١١ آية');
  assert.equal(formatAyahCount(105), '١٠٥ آيات');
});

test('stripTashkeel removes Arabic diacritics and normalizes alef', () => {
  assert.equal(stripTashkeel('بِسْمِ اللَّهِ'), 'بسم الله');
  assert.equal(stripTashkeel('أَعُوذُ'), 'اعوذ');
});

test('maskAyahText supports full, first-word, keywords, and hidden modes', () => {
  const sample = 'قُلْ هُوَ اللَّهُ أَحَدٌ';

  const full = maskAyahText(sample, 'full');
  assert.equal(full.every((t) => !t.isHidden), true);

  const firstWord = maskAyahText(sample, 'first-word');
  assert.equal(firstWord[0].isHidden, false);
  assert.equal(firstWord.slice(1).every((t) => t.isHidden), true);

  const keywords = maskAyahText(sample, 'keywords');
  assert.equal(keywords[0].isHidden, false);
  assert.equal(keywords[1].isHidden, true);
  assert.equal(keywords[2].isHidden, false);
  assert.equal(keywords[3].isHidden, true);

  const hiddenWithPeek = maskAyahText(sample, 'hidden', new Set([2]), false);
  assert.equal(hiddenWithPeek[0].isHidden, true);
  assert.equal(hiddenWithPeek[2].isHidden, false);

  const fullyRevealed = maskAyahText(sample, 'hidden', new Set(), true);
  assert.equal(fullyRevealed.every((t) => !t.isHidden), true);
});

test('computeSurahProgress calculates memorized count, percentage, and status', () => {
  const empty = computeSurahProgress(112, 4, {});
  assert.equal(empty.status, 'new');
  assert.equal(empty.percentage, 0);

  const partial = computeSurahProgress(112, 4, {
    '112:1': { repetitions: 3, memorized: true },
    '112:2': { repetitions: 1, memorized: false },
  });
  assert.equal(partial.status, 'in_progress');
  assert.equal(partial.memorizedCount, 1);
  assert.equal(partial.percentage, 25);
  assert.equal(partial.totalRepetitions, 4);

  const complete = computeSurahProgress(112, 4, {
    '112:1': { repetitions: 3, memorized: true },
    '112:2': { repetitions: 3, memorized: true },
    '112:3': { repetitions: 3, memorized: true },
    '112:4': { repetitions: 3, memorized: true },
  });
  assert.equal(complete.status, 'memorized');
  assert.equal(complete.percentage, 100);
});

test('scheduleNextReview applies spaced repetition intervals correctly', () => {
  const now = 1_700_000_000_000;
  const firstGood = scheduleNextReview(93, undefined, 'good', now);
  assert.equal(firstGood.intervalDays, 1);
  assert.equal(firstGood.repetitions, 1);

  const secondGood = scheduleNextReview(93, firstGood, 'good', now);
  assert.equal(secondGood.intervalDays, 3);
  assert.equal(secondGood.repetitions, 2);

  const hardReset = scheduleNextReview(93, secondGood, 'hard', now);
  assert.equal(hardReset.intervalDays, 1);
  assert.equal(hardReset.repetitions, 0);
  assert.ok(hardReset.easeFactor < secondGood.easeFactor);

  const easyFirst = scheduleNextReview(112, undefined, 'easy', now);
  assert.equal(easyFirst.intervalDays, 3);
});

test('getDueReviews filters and sorts items due by nowTimestamp', () => {
  const now = 1_700_000_000_000;
  const due = getDueReviews(
    {
      1: {
        surahNumber: 1,
        intervalDays: 1,
        easeFactor: 2.5,
        repetitions: 1,
        lastReviewedAt: now - 100000,
        nextReviewAt: now - 5000,
      },
      112: {
        surahNumber: 112,
        intervalDays: 3,
        easeFactor: 2.5,
        repetitions: 2,
        lastReviewedAt: now,
        nextReviewAt: now + 100000,
      },
    },
    now
  );
  assert.equal(due.length, 1);
  assert.equal(due[0].surahNumber, 1);
});

test('updateStreak increments consecutive days and resets after gap', () => {
  assert.deepEqual(updateStreak(null, 0, '2026-12-06'), {
    lastActiveDate: '2026-12-06',
    currentStreak: 1,
  });
  assert.deepEqual(updateStreak('2026-12-05', 4, '2026-12-06'), {
    lastActiveDate: '2026-12-06',
    currentStreak: 5,
  });
  assert.deepEqual(updateStreak('2026-12-06', 5, '2026-12-06'), {
    lastActiveDate: '2026-12-06',
    currentStreak: 5,
  });
  assert.deepEqual(updateStreak('2026-12-01', 5, '2026-12-06'), {
    lastActiveDate: '2026-12-06',
    currentStreak: 1,
  });
});

test('buildRecallQuestions generates valid options containing correctAnswer without leaking prompt words', () => {
  const surah = getLocalSurahIfAvailable(93);
  assert.ok(surah);
  const questions = buildRecallQuestions(surah, 6);
  assert.equal(questions.length, 6);
  for (const q of questions) {
    assert.ok(q.options.includes(q.correctAnswer));
    assert.ok(q.options.length >= 3);
    if (q.type === 'missing-word') {
      const visibleWords = new Set(
        q.promptText
          .split(/\s+/)
          .filter((w) => w !== '________')
          .map((w) => stripTashkeel(w))
      );
      for (const opt of q.options) {
        if (opt !== q.correctAnswer) {
          assert.equal(visibleWords.has(stripTashkeel(opt)), false);
        }
      }
    }
  }
});
