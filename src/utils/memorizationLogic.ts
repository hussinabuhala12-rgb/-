import type {
  AyahProgress,
  MaskMode,
  QuizQuestion,
  ReviewQuality,
  ReviewScheduleItem,
  SurahDetail,
} from '../types/quran';

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function toArabicNumerals(value: number): string {
  return String(Math.max(0, Math.floor(value)))
    .split('')
    .map((ch) => ARABIC_DIGITS[Number(ch)] ?? ch)
    .join('');
}

export function formatAyahCount(count: number): string {
  const num = toArabicNumerals(count);
  const mod100 = count % 100;
  if (count === 1) return 'آية واحدة';
  if (count === 2) return 'آيتان';
  if (mod100 >= 3 && mod100 <= 10) return `${num} آيات`;
  return `${num} آية`;
}

export function stripTashkeel(text: string): string {
  return text
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim();
}

export function ayahKey(surahNumber: number, ayahNumber: number): string {
  return `${surahNumber}:${ayahNumber}`;
}

export interface MaskedWordToken {
  index: number;
  text: string;
  isHidden: boolean;
}

const STOP_SYMBOLS = new Set(['ۚ', 'ۖ', 'ۗ', 'ۘ', 'ۙ', 'ۛ', '۩']);

export function maskAyahText(
  text: string,
  mode: MaskMode,
  revealedWordIndices: Set<number> = new Set(),
  isAyahFullyRevealed = false
): MaskedWordToken[] {
  const words = text.split(/\s+/).filter(Boolean);

  return words.map((word, index) => {
    if (STOP_SYMBOLS.has(word)) {
      return { index, text: word, isHidden: false };
    }

    if (mode === 'full' || isAyahFullyRevealed || revealedWordIndices.has(index)) {
      return { index, text: word, isHidden: false };
    }

    if (mode === 'first-word') {
      return { index, text: word, isHidden: index > 0 };
    }

    if (mode === 'keywords') {
      // Keep the first word and every odd-indexed short connector visible; hide alternating key words
      const isHidden = index > 0 && index % 2 === 1;
      return { index, text: word, isHidden };
    }

    // mode === 'hidden'
    return { index, text: word, isHidden: true };
  });
}

export interface SurahProgressSummary {
  memorizedCount: number;
  totalCount: number;
  percentage: number;
  totalRepetitions: number;
  status: 'new' | 'in_progress' | 'memorized';
}

export function computeSurahProgress(
  surahNumber: number,
  ayahCount: number,
  progressMap: Record<string, AyahProgress>
): SurahProgressSummary {
  let memorizedCount = 0;
  let totalRepetitions = 0;
  let practicedCount = 0;

  for (let i = 1; i <= ayahCount; i++) {
    const entry = progressMap[ayahKey(surahNumber, i)];
    if (entry) {
      totalRepetitions += entry.repetitions;
      if (entry.memorized) {
        memorizedCount++;
      }
      if (entry.repetitions > 0 || entry.memorized) {
        practicedCount++;
      }
    }
  }

  const percentage =
    ayahCount > 0 ? Math.round((memorizedCount / ayahCount) * 100) : 0;

  let status: 'new' | 'in_progress' | 'memorized' = 'new';
  if (ayahCount > 0 && memorizedCount >= ayahCount) {
    status = 'memorized';
  } else if (practicedCount > 0) {
    status = 'in_progress';
  }

  return {
    memorizedCount,
    totalCount: ayahCount,
    percentage,
    totalRepetitions,
    status,
  };
}

const DAY_MS = 24 * 60 * 60 * 1000;

export function scheduleNextReview(
  surahNumber: number,
  current: ReviewScheduleItem | undefined,
  quality: ReviewQuality,
  nowTimestamp: number
): ReviewScheduleItem {
  const prevEase = current?.easeFactor ?? 2.5;
  const prevInterval = current?.intervalDays ?? 0;
  const prevReps = current?.repetitions ?? 0;

  let nextIntervalDays = 1;
  let nextReps = prevReps + 1;
  let nextEase = prevEase;

  if (quality === 'hard') {
    nextIntervalDays = 1;
    nextReps = 0;
    nextEase = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
  } else if (quality === 'good') {
    if (prevReps === 0) {
      nextIntervalDays = 1;
    } else if (prevReps === 1) {
      nextIntervalDays = 3;
    } else {
      nextIntervalDays = Math.max(4, Math.round(prevInterval * prevEase));
    }
    nextEase = Math.max(1.3, Number(prevEase.toFixed(2)));
  } else {
    // easy
    if (prevReps === 0) {
      nextIntervalDays = 3;
    } else if (prevReps === 1) {
      nextIntervalDays = 7;
    } else {
      nextIntervalDays = Math.max(7, Math.round(prevInterval * (prevEase + 0.3)));
    }
    nextEase = Math.min(3.0, Number((prevEase + 0.15).toFixed(2)));
  }

  return {
    surahNumber,
    intervalDays: nextIntervalDays,
    easeFactor: nextEase,
    repetitions: nextReps,
    lastReviewedAt: nowTimestamp,
    nextReviewAt: nowTimestamp + nextIntervalDays * DAY_MS,
  };
}

export function getDueReviews(
  reviews: Record<number, ReviewScheduleItem>,
  nowTimestamp: number
): ReviewScheduleItem[] {
  return Object.values(reviews)
    .filter((item) => item.nextReviewAt <= nowTimestamp)
    .sort((a, b) => a.nextReviewAt - b.nextReviewAt);
}

export function updateStreak(
  lastActiveDate: string | null,
  currentStreak: number,
  todayDateStr: string
): { lastActiveDate: string; currentStreak: number } {
  if (!lastActiveDate) {
    return { lastActiveDate: todayDateStr, currentStreak: 1 };
  }
  if (lastActiveDate === todayDateStr) {
    return {
      lastActiveDate,
      currentStreak: Math.max(1, currentStreak),
    };
  }

  const lastMs = Date.parse(`${lastActiveDate}T00:00:00Z`);
  const todayMs = Date.parse(`${todayDateStr}T00:00:00Z`);
  const diffDays = Math.round((todayMs - lastMs) / DAY_MS);

  if (diffDays === 1) {
    return {
      lastActiveDate: todayDateStr,
      currentStreak: currentStreak + 1,
    };
  }

  return {
    lastActiveDate: todayDateStr,
    currentStreak: 1,
  };
}

const FALLBACK_WORD_POOL = [
  'الرَّحِيمِ',
  'الْحَكِيمِ',
  'الْعَلِيمِ',
  'الصَّمَدُ',
  'الْأَعْلَىٰ',
  'الْكَوْثَرَ',
  'الصَّالِحَاتِ',
  'بِالصَّبْرِ',
  'الْيَقِينِ',
  'رَبِّكَ',
  'النَّاسِ',
  'الْفَلَقِ',
];

export function buildRecallQuestions(
  surah: SurahDetail,
  maxQuestions = 6
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];
  const allSurahWords = Array.from(
    new Set(
      surah.ayahs.flatMap((ayah) =>
        ayah.text
          .split(/\s+/)
          .filter((w) => w.length >= 3 && !STOP_SYMBOLS.has(w))
      )
    )
  );

  const usableAyahs = surah.ayahs.filter(
    (a) => a.text.split(/\s+/).filter((w) => !STOP_SYMBOLS.has(w)).length >= 2
  );

  // 1. Missing-word questions
  for (let i = 0; i < usableAyahs.length && questions.length < maxQuestions; i++) {
    const ayah = usableAyahs[i];
    const rawWords = ayah.text.split(/\s+/).filter(Boolean);
    const candidateIndices = rawWords
      .map((w, idx) => ({ w, idx }))
      .filter(({ w, idx }) => idx > 0 && !STOP_SYMBOLS.has(w) && stripTashkeel(w).length >= 3);

    const chosen =
      candidateIndices.length > 0
        ? candidateIndices[candidateIndices.length - 1]
        : { w: rawWords[rawWords.length - 1], idx: rawWords.length - 1 };

    const promptWords = rawWords.map((w, idx) =>
      idx === chosen.idx ? '________' : w
    );

    const wordsInCurrentAyah = new Set(
      rawWords.map((w) => stripTashkeel(w)).filter(Boolean)
    );

    const distractorCandidates = [
      ...allSurahWords.filter(
        (w) => !wordsInCurrentAyah.has(stripTashkeel(w))
      ),
      ...FALLBACK_WORD_POOL.filter(
        (w) => !wordsInCurrentAyah.has(stripTashkeel(w))
      ),
    ];

    const uniqueDistractors: string[] = [];
    const seen = new Set<string>(wordsInCurrentAyah);
    for (const cand of distractorCandidates) {
      const normalized = stripTashkeel(cand);
      if (!seen.has(normalized)) {
        seen.add(normalized);
        uniqueDistractors.push(cand);
      }
      if (uniqueDistractors.length === 3) break;
    }

    const options = insertAtDeterministicPosition(
      uniqueDistractors,
      chosen.w,
      (surah.number + ayah.numberInSurah) % 4
    );

    questions.push({
      id: `mw-${surah.number}-${ayah.numberInSurah}`,
      type: 'missing-word',
      ayahNumber: ayah.numberInSurah,
      contextLabel: `أكمل الكلمة الناقصة في الآية ${toArabicNumerals(ayah.numberInSurah)} من سورة ${surah.name}`,
      promptText: promptWords.join(' '),
      options,
      correctAnswer: chosen.w,
    });
  }

  // 2. Interleave or add next-ayah questions if Surah has >= 3 ayahs
  if (surah.ayahs.length >= 3) {
    const nextAyahQuestions: QuizQuestion[] = [];
    for (let i = 0; i < surah.ayahs.length - 1 && nextAyahQuestions.length < 3; i++) {
      const current = surah.ayahs[i];
      const next = surah.ayahs[i + 1];
      const otherAyahs = surah.ayahs
        .filter((a) => a.numberInSurah !== next.numberInSurah && a.numberInSurah !== current.numberInSurah)
        .map((a) => a.text);

      if (otherAyahs.length >= 2) {
        const distractors = otherAyahs.slice(0, 3);
        const options = insertAtDeterministicPosition(
          distractors,
          next.text,
          (surah.number + i + 1) % (distractors.length + 1)
        );
        nextAyahQuestions.push({
          id: `na-${surah.number}-${current.numberInSurah}`,
          type: 'next-ayah',
          ayahNumber: current.numberInSurah,
          contextLabel: `ما الآية التي تلي الآية ${toArabicNumerals(current.numberInSurah)} مباشرة؟`,
          promptText: current.text,
          options,
          correctAnswer: next.text,
        });
      }
    }

    if (nextAyahQuestions.length > 0) {
      const half = Math.max(1, Math.floor(maxQuestions / 2));
      return [
        ...questions.slice(0, half),
        ...nextAyahQuestions,
      ].slice(0, maxQuestions);
    }
  }

  return questions.slice(0, maxQuestions);
}

function insertAtDeterministicPosition(
  items: string[],
  target: string,
  pos: number
): string[] {
  const clamped = Math.max(0, Math.min(items.length, pos));
  const copy = [...items];
  copy.splice(clamped, 0, target);
  return copy;
}
