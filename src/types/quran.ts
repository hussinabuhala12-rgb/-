export type RevelationType = 'مكية' | 'مدنية';

export interface SurahMeta {
  number: number;
  name: string;
  ayahCount: number;
  revelationType: RevelationType;
  juz: number;
}

export interface AyahItem {
  numberInSurah: number;
  text: string;
}

export interface SurahDetail extends SurahMeta {
  ayahs: AyahItem[];
  source: 'local' | 'api';
}

export type MaskMode = 'full' | 'first-word' | 'keywords' | 'hidden';

export interface AyahProgress {
  repetitions: number;
  memorized: boolean;
  lastPracticedAt?: number;
}

export type ReviewQuality = 'hard' | 'good' | 'easy';

export interface ReviewScheduleItem {
  surahNumber: number;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  lastReviewedAt: number;
  nextReviewAt: number;
}

export type QuizQuestionType = 'missing-word' | 'next-ayah';

export interface QuizQuestion {
  id: string;
  type: QuizQuestionType;
  ayahNumber: number;
  promptText: string;
  contextLabel: string;
  options: string[];
  correctAnswer: string;
}

export type ReciterGranularity = 'ayah' | 'surah';

export interface ReciterOption {
  id: string;
  name: string;
  style: string;
  granularity: ReciterGranularity;
  folder?: string;
  mp3QuranServer?: string;
  archiveItem?: string;
  availableSurahs?: number[];
  surahFilenameMap?: Record<number, string>;
  availabilityNote?: string;
}

export type AppTab = 'memorize' | 'quiz' | 'review';
