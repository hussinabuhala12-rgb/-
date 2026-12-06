import {
  BookmarkCheck,
  Check,
  Eye,
  EyeOff,
  Minus,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sun,
  Volume2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BISMILLAH_TEXT } from '../data/surahTexts';
import type {
  AyahProgress,
  MaskMode,
  SurahDetail,
} from '../types/quran';
import {
  isSurahAvailableForReciter,
  RECITERS,
  resolveAudioPlaybackTarget,
} from '../utils/audioService';
import {
  ayahKey,
  computeSurahProgress,
  formatAyahCount,
  maskAyahText,
  toArabicNumerals,
} from '../utils/memorizationLogic';

interface MushafCanvasProps {
  surah: SurahDetail | null;
  loading: boolean;
  error: string | null;
  onRetryLoad: () => void;
  progressMap: Record<string, AyahProgress>;
  onIncrementRepetition: (surahNumber: number, ayahNumber: number, targetReps: number) => void;
  onToggleMemorized: (surahNumber: number, ayahNumber: number) => void;
  onResetSurahProgress: (surahNumber: number, ayahCount: number) => void;
  onScheduleReview: (surahNumber: number) => void;
  isScheduledForReview: boolean;
  onStartQuiz: () => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export function MushafCanvas({
  surah,
  loading,
  error,
  onRetryLoad,
  progressMap,
  onIncrementRepetition,
  onToggleMemorized,
  onResetSurahProgress,
  onScheduleReview,
  isScheduledForReview,
  onStartQuiz,
  isDark,
  onToggleDark,
}: MushafCanvasProps) {
  const [maskMode, setMaskMode] = useState<MaskMode>('full');
  const [targetReps, setTargetReps] = useState<number>(3);
  const [fontSizeLevel, setFontSizeLevel] = useState<number>(2); // 1=normal, 2=large, 3=xlarge
  const [revealedWordsByAyah, setRevealedWordsByAyah] = useState<
    Record<number, Set<number>>
  >({});
  const [fullyRevealedAyahs, setFullyRevealedAyahs] = useState<Set<number>>(
    new Set()
  );

  // Audio playback state
  const [reciterId, setReciterId] = useState<string>(RECITERS[0].id);
  const [audioLoopCount, setAudioLoopCount] = useState<number>(1);
  const [activeAudioAyah, setActiveAudioAyah] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentLoopDone, setCurrentLoopDone] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const selectedReciter =
    RECITERS.find((r) => r.id === reciterId) ?? RECITERS[0];
  const isReciterSurahAvailable = surah
    ? isSurahAvailableForReciter(selectedReciter, surah.number)
    : true;

  // Reset per-surah transient reveal and audio state when surah changes
  useEffect(() => {
    setRevealedWordsByAyah({});
    setFullyRevealedAyahs(new Set());
    setIsPlaying(false);
    setActiveAudioAyah(null);
    setCurrentLoopDone(0);
    setAudioError(null);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [surah?.number]);

  // Reset audio playback when reciter changes
  useEffect(() => {
    setIsPlaying(false);
    setActiveAudioAyah(null);
    setCurrentLoopDone(0);
    setAudioError(null);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [reciterId]);

  // Clear word peeks when switching mask mode
  useEffect(() => {
    setRevealedWordsByAyah({});
    setFullyRevealedAyahs(new Set());
  }, [maskMode]);

  const playTarget = (ayahNumber: number, loopCounter = 0) => {
    if (!surah) return;
    const reciter = RECITERS.find((r) => r.id === reciterId) ?? RECITERS[0];
    const target = resolveAudioPlaybackTarget(reciter, surah.number, ayahNumber);
    if (!target) {
      setIsPlaying(false);
      setAudioError(
        reciter.availabilityNote ??
          'هذه السورة غير متوفرة حاليًا لهذا القارئ.'
      );
      return;
    }

    setAudioError(null);
    setActiveAudioAyah(target.mode === 'ayah' ? ayahNumber : 0);
    setCurrentLoopDone(loopCounter);

    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    const audio = audioRef.current;
    audio.src = target.url;
    audio.play().then(
      () => setIsPlaying(true),
      () => {
        setIsPlaying(false);
        setAudioError(
          'تعذر تشغيل التلاوة الصوتية. تحقق من الاتصال بالإنترنت أو جرّب قارئًا آخر.'
        );
      }
    );
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      if (!surah || activeAudioAyah === null) {
        setIsPlaying(false);
        return;
      }
      if (selectedReciter.granularity === 'surah') {
        if (currentLoopDone + 1 < audioLoopCount) {
          playTarget(1, currentLoopDone + 1);
        } else {
          setIsPlaying(false);
          setCurrentLoopDone(0);
        }
        return;
      }
      if (currentLoopDone + 1 < audioLoopCount) {
        playTarget(activeAudioAyah, currentLoopDone + 1);
      } else if (activeAudioAyah < surah.ayahs.length) {
        playTarget(activeAudioAyah + 1, 0);
      } else {
        setIsPlaying(false);
        setCurrentLoopDone(0);
      }
    };

    const handleError = () => {
      setIsPlaying(false);
      setAudioError('تعذر تحميل ملف التلاوة لهذه السورة أو الآية حاليًا.');
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    return () => {
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  });

  const handleTogglePlayPause = () => {
    if (!surah || surah.ayahs.length === 0) return;
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    const startAyah =
      selectedReciter.granularity === 'surah' ? 1 : (activeAudioAyah ?? 1);
    playTarget(startAyah, currentLoopDone);
  };

  const handleStepAyah = (delta: number) => {
    if (!surah || selectedReciter.granularity === 'surah') return;
    const current = activeAudioAyah ?? 1;
    const next = Math.max(1, Math.min(surah.ayahs.length, current + delta));
    playTarget(next, 0);
  };

  const toggleWordReveal = (ayahNumber: number, wordIndex: number) => {
    setRevealedWordsByAyah((prev) => {
      const existing = new Set(prev[ayahNumber] ?? []);
      if (existing.has(wordIndex)) {
        existing.delete(wordIndex);
      } else {
        existing.add(wordIndex);
      }
      return { ...prev, [ayahNumber]: existing };
    });
  };

  const toggleAyahReveal = (ayahNumber: number) => {
    setFullyRevealedAyahs((prev) => {
      const next = new Set(prev);
      if (next.has(ayahNumber)) {
        next.delete(ayahNumber);
      } else {
        next.add(ayahNumber);
      }
      return next;
    });
  };

  const fontSizeClass =
    fontSizeLevel === 1
      ? 'text-xl sm:text-2xl leading-[2.3]'
      : fontSizeLevel === 2
        ? 'text-2xl sm:text-3xl leading-[2.4]'
        : 'text-3xl sm:text-[2.15rem] leading-[2.5]';

  if (loading) {
    return (
      <section
        aria-label="منصة الحفظ"
        className="flex min-h-[460px] flex-col items-center justify-center rounded-xl border border-[#E5DEC9] bg-white p-8 text-center dark:border-[#24342F] dark:bg-[#15201D]"
      >
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#E5DEC9] border-t-[#0F5E47] mb-4 dark:border-[#24342F] dark:border-t-[#6EE7B7]" />
        <p className="text-base font-medium text-[#1A2420] dark:text-[#F3EFE6]">
          جارٍ تحميل آيات السورة...
        </p>
        <p className="mt-1 text-xs text-[#64726C] dark:text-[#9CAEA6]">
          يتم جلب النص العثماني الموثق
        </p>
      </section>
    );
  }

  if (error || !surah) {
    return (
      <section
        aria-label="خطأ في التحميل"
        className="flex min-h-[460px] flex-col items-center justify-center rounded-xl border border-[#E5DEC9] bg-white p-8 text-center dark:border-[#24342F] dark:bg-[#15201D]"
      >
        <p className="text-base font-semibold text-[#1A2420] dark:text-[#F3EFE6]">
          {error ?? 'اختر سورة للبدء في الحفظ'}
        </p>
        <p className="mt-2 max-w-md text-sm text-[#52605A] dark:text-[#9CAEA6]">
          سور جزء عمّ وسورة الفاتحة متوفرة دائمًا دون اتصال، بينما تتطلب بقية السور اتصالًا بالإنترنت.
        </p>
        <button
          type="button"
          onClick={onRetryLoad}
          className="mt-5 rounded-lg bg-[#0F5E47] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B4A37] cursor-pointer"
        >
          إعادة المحاولة
        </button>
      </section>
    );
  }

  const summary = computeSurahProgress(
    surah.number,
    surah.ayahCount,
    progressMap
  );

  const maskModes: Array<{ id: MaskMode; label: string }> = [
    { id: 'full', label: 'إظهار كامل' },
    { id: 'first-word', label: 'بداية الآية' },
    { id: 'keywords', label: 'إخفاء الكلمات' },
    { id: 'hidden', label: 'إخفاء كامل' },
  ];

  return (
    <section
      aria-label={`سورة ${surah.name}`}
      className="flex flex-col gap-5"
    >
      {/* Main Mushaf Study Card */}
      <div className="rounded-xl border border-[#E5DEC9] bg-white dark:border-[#24342F] dark:bg-[#15201D]">
        {/* Surah Header Banner */}
        <div className="border-b border-[#E5DEC9] bg-[#FAF8F3]/70 px-5 py-5 sm:px-7 dark:border-[#24342F] dark:bg-[#111B18]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="font-quran text-3xl font-bold text-[#1A2420] dark:text-[#F3EFE6]">
                  سورة {surah.name}
                </h1>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#52605A] tabular-nums dark:text-[#9CAEA6]">
                <span>{surah.revelationType}</span>
                <span aria-hidden="true">·</span>
                <span>{formatAyahCount(surah.ayahCount)}</span>
                <span aria-hidden="true">·</span>
                <span>الجزء {toArabicNumerals(surah.juz)}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#0F5E47] dark:text-[#6EE7B7]">
                  تم حفظ {toArabicNumerals(summary.memorizedCount)} من{' '}
                  {toArabicNumerals(summary.totalCount)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#surah-index"
                className="lg:hidden rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-xs font-medium text-[#1A2420] hover:bg-[#FAF8F3] whitespace-nowrap shrink-0 dark:border-[#2A3B35] dark:bg-[#15201D] dark:text-[#F3EFE6]"
              >
                تغيير السورة
              </a>
              <button
                type="button"
                onClick={() => onScheduleReview(surah.number)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isScheduledForReview
                    ? 'border-[#0F5E47]/40 bg-[#0F5E47]/10 text-[#0F5E47] dark:border-[#6EE7B7]/40 dark:bg-[#6EE7B7]/10 dark:text-[#6EE7B7]'
                    : 'border-[#E5DEC9] bg-white text-[#1A2420] hover:bg-[#FAF8F3] dark:border-[#2A3B35] dark:bg-[#15201D] dark:text-[#F3EFE6] dark:hover:bg-[#1E2D28]'
                }`}
              >
                <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {isScheduledForReview ? 'في جدول المراجعة' : 'أضف للمراجعة'}
                </span>
              </button>

              <button
                type="button"
                onClick={onStartQuiz}
                className="rounded-lg bg-[#0F5E47] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4A37] whitespace-nowrap shrink-0 transition-colors cursor-pointer dark:bg-[#157A5C] dark:hover:bg-[#0F5E47]"
              >
                اختبار السورة
              </button>
            </div>
          </div>

          {/* Slim Progress Track */}
          <div className="mt-4 flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E5DEC9] dark:bg-[#24342F]">
              <div
                className="h-full rounded-full bg-[#0F5E47] transition-all duration-200 dark:bg-[#6EE7B7]"
                style={{ width: `${summary.percentage}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-[#0F5E47] tabular-nums dark:text-[#6EE7B7]">
              {toArabicNumerals(summary.percentage)}٪
            </span>
          </div>
        </div>

        {/* Workspace Controls Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DEC9] px-5 py-3 sm:px-7 dark:border-[#24342F]">
          {/* Mask Mode Tabs */}
          <div
            role="tablist"
            aria-label="نمط الحفظ والإخفاء"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F3EFE6] p-1 dark:bg-[#0F1715]"
          >
            {maskModes.map((mode) => {
              const active = maskMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMaskMode(mode.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F5E47] shadow-xs dark:bg-[#1E2D28] dark:text-[#6EE7B7]'
                      : 'text-[#52605A] hover:text-[#1A2420] dark:text-[#9CAEA6] dark:hover:text-[#F3EFE6]'
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>

          {/* Repetition Target, Font Size & Night Reading Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <label
                htmlFor="target-reps-select"
                className="text-xs text-[#52605A] whitespace-nowrap dark:text-[#9CAEA6]"
              >
                هدف التكرار:
              </label>
              <select
                id="target-reps-select"
                value={targetReps}
                onChange={(e) => setTargetReps(Number(e.target.value))}
                className="rounded-md border border-[#E5DEC9] bg-[#FAF8F3] px-2 py-1 text-xs font-medium text-[#1A2420] tabular-nums focus:border-[#0F5E47] focus:outline-none dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6]"
              >
                <option value={3}>٣ مرات</option>
                <option value={5}>٥ مرات</option>
                <option value={7}>٧ مرات</option>
                <option value={10}>١٠ مرات</option>
              </select>
            </div>

            <div className="flex items-center gap-1 rounded-md border border-[#E5DEC9] bg-[#FAF8F3] px-1.5 py-0.5 dark:border-[#2A3B35] dark:bg-[#0F1715]">
              <button
                type="button"
                onClick={() => setFontSizeLevel((v) => Math.max(1, v - 1))}
                disabled={fontSizeLevel <= 1}
                aria-label="تصغير خط الآيات"
                className="p-1 text-[#52605A] hover:text-[#1A2420] disabled:opacity-40 cursor-pointer dark:text-[#9CAEA6]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="px-1 text-xs text-[#52605A] whitespace-nowrap dark:text-[#9CAEA6]">
                الخط
              </span>
              <button
                type="button"
                onClick={() => setFontSizeLevel((v) => Math.min(3, v + 1))}
                disabled={fontSizeLevel >= 3}
                aria-label="تكبير خط الآيات"
                className="p-1 text-[#52605A] hover:text-[#1A2420] disabled:opacity-40 cursor-pointer dark:text-[#9CAEA6]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleDark}
              aria-label={isDark ? 'تفعيل الوضع النهاري' : 'تفعيل القراءة الليلية'}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DEC9] bg-[#FAF8F3] px-2.5 py-1.5 text-xs font-medium text-[#1A2420] hover:bg-[#EFEAD8] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6] dark:hover:bg-[#1E2D28]"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#D4A64A]" aria-hidden="true" />
                  <span>نهاري</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#52605A]" aria-hidden="true" />
                  <span>ليلي</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Audio Recitation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DEC9] bg-[#FAF8F3]/50 px-5 py-2.5 sm:px-7 dark:border-[#24342F] dark:bg-[#111B18]">
          <div className="flex items-center gap-2">
            {selectedReciter.granularity === 'ayah' && (
              <button
                type="button"
                onClick={() => handleStepAyah(-1)}
                aria-label="الآية السابقة"
                className="rounded-md p-2 text-[#52605A] hover:bg-[#EFEAD8] hover:text-[#1A2420] cursor-pointer dark:text-[#9CAEA6] dark:hover:bg-[#1E2D28]"
              >
                <SkipForward className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={handleTogglePlayPause}
              disabled={!isReciterSurahAvailable}
              aria-label={isPlaying ? 'إيقاف التلاوة' : 'تشغيل التلاوة'}
              className="inline-flex items-center gap-2 rounded-lg bg-[#1A2420] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#2A3832] disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#24342F] dark:hover:bg-[#2E423C]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>إيقاف</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {selectedReciter.granularity === 'surah'
                      ? 'استماع للسورة'
                      : 'استماع للتلاوة'}
                  </span>
                </>
              )}
            </button>
            {selectedReciter.granularity === 'ayah' && (
              <button
                type="button"
                onClick={() => handleStepAyah(1)}
                aria-label="الآية التالية"
                className="rounded-md p-2 text-[#52605A] hover:bg-[#EFEAD8] hover:text-[#1A2420] cursor-pointer dark:text-[#9CAEA6] dark:hover:bg-[#1E2D28]"
              >
                <SkipBack className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            {activeAudioAyah !== null && (
              <span className="text-xs text-[#52605A] tabular-nums dark:text-[#9CAEA6]">
                {activeAudioAyah === 0
                  ? 'تلاوة السورة كاملة'
                  : `الآية ${toArabicNumerals(activeAudioAyah)}`}
                {audioLoopCount > 1 &&
                  ` · تكرار ${toArabicNumerals(currentLoopDone + 1)}/${toArabicNumerals(audioLoopCount)}`}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <label htmlFor="reciter-select" className="sr-only">
                اختر القارئ
              </label>
              <Volume2
                className="h-3.5 w-3.5 text-[#64726C] dark:text-[#9CAEA6]"
                aria-hidden="true"
              />
              <select
                id="reciter-select"
                value={reciterId}
                onChange={(e) => setReciterId(e.target.value)}
                className="rounded-md border border-[#E5DEC9] bg-white px-2.5 py-1 text-xs text-[#1A2420] focus:border-[#0F5E47] focus:outline-none dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6]"
              >
                {RECITERS.map((reciter) => (
                  <option key={reciter.id} value={reciter.id}>
                    {reciter.name} ({reciter.style})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5">
              <label
                htmlFor="audio-loop-select"
                className="text-xs text-[#52605A] whitespace-nowrap dark:text-[#9CAEA6]"
              >
                تكرار الصوت:
              </label>
              <select
                id="audio-loop-select"
                value={audioLoopCount}
                onChange={(e) => setAudioLoopCount(Number(e.target.value))}
                className="rounded-md border border-[#E5DEC9] bg-white px-2 py-1 text-xs text-[#1A2420] tabular-nums focus:border-[#0F5E47] focus:outline-none dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6]"
              >
                <option value={1}>١×</option>
                <option value={3}>٣×</option>
                <option value={5}>٥×</option>
              </select>
            </div>
          </div>
        </div>

        {(audioError || !isReciterSurahAvailable) && (
          <div
            role="status"
            className="border-b border-[#E5DEC9] bg-[#FDF6E7] px-5 py-2 text-xs text-[#8A5A10] dark:border-[#24342F] dark:bg-[#2B2212] dark:text-[#F3C677]"
          >
            {audioError ??
              selectedReciter.availabilityNote ??
              'هذه السورة غير متوفرة حاليًا لهذا القارئ.'}
          </div>
        )}

        {/* Bismillah */}
        {surah.number !== 1 && surah.number !== 9 && (
          <div className="border-b border-[#EFEAD8] px-5 py-6 text-center dark:border-[#202F2A]">
            <p className="font-quran text-2xl sm:text-3xl text-[#1A2420] dark:text-[#F3EFE6]">
              {BISMILLAH_TEXT}
            </p>
          </div>
        )}

        {/* Ayahs Study List */}
        <div className="divide-y divide-[#EFEAD8] dark:divide-[#202F2A]">
          {surah.ayahs.map((ayah) => {
            const key = ayahKey(surah.number, ayah.numberInSurah);
            const progress = progressMap[key] ?? {
              repetitions: 0,
              memorized: false,
            };
            const isActiveAudio = activeAudioAyah === ayah.numberInSurah && isPlaying;
            const isAyahRevealed = fullyRevealedAyahs.has(ayah.numberInSurah);
            const revealedSet = revealedWordsByAyah[ayah.numberInSurah] ?? new Set<number>();
            const tokens = maskAyahText(
              ayah.text,
              maskMode,
              revealedSet,
              isAyahRevealed
            );

            return (
              <article
                key={ayah.numberInSurah}
                data-ayah={ayah.numberInSurah}
                className={`px-5 py-6 sm:px-7 transition-colors ${
                  isActiveAudio
                    ? 'bg-[#0F5E47]/[0.05] dark:bg-[#6EE7B7]/[0.07]'
                    : progress.memorized
                      ? 'bg-[#FAF8F3]/60 dark:bg-[#131E1B]'
                      : ''
                }`}
              >
                {/* Ayah Quranic Text */}
                <div
                  className={`font-quran ${fontSizeClass} text-[#1A2420] dark:text-[#F3EFE6]`}
                >
                  {tokens.map((token, idx) =>
                    token.isHidden ? (
                      <button
                        key={`${ayah.numberInSurah}-${idx}`}
                        type="button"
                        onClick={() =>
                          toggleWordReveal(ayah.numberInSurah, token.index)
                        }
                        aria-label={`كشف كلمة في الآية ${toArabicNumerals(ayah.numberInSurah)}`}
                        className="mx-1 inline-flex min-w-[3.2rem] items-center justify-center rounded border border-dashed border-[#B78B36]/60 bg-[#FAF8F3] px-2 py-0.5 text-base font-sans text-[#947028] transition-colors hover:bg-[#F3EFE6] cursor-pointer dark:border-[#D4A64A]/40 dark:bg-[#1B2823] dark:text-[#D4A64A]"
                      >
                        ••••
                      </button>
                    ) : (
                      <span key={`${ayah.numberInSurah}-${idx}`} className="mx-0.5">
                        {token.text}{' '}
                      </span>
                    )
                  )}
                  <span
                    aria-label={`نهاية الآية ${toArabicNumerals(ayah.numberInSurah)}`}
                    className="mx-1.5 inline-block text-xl sm:text-2xl text-[#B78B36] dark:text-[#D4A64A]"
                  >
                    ﴿{toArabicNumerals(ayah.numberInSurah)}﴾
                  </span>
                </div>

                {/* Ayah Action Strip */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedReciter.granularity === 'ayah' && (
                      <button
                        type="button"
                        onClick={() => playTarget(ayah.numberInSurah, 0)}
                        aria-label={`استماع للآية ${toArabicNumerals(ayah.numberInSurah)}`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-medium text-[#3F4D47] hover:bg-[#FAF8F3] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#C5D1CB] dark:hover:bg-[#1E2D28]"
                      >
                        <Play className="h-3 w-3" aria-hidden="true" />
                        <span>استماع</span>
                      </button>
                    )}

                    {maskMode !== 'full' && (
                      <button
                        type="button"
                        onClick={() => toggleAyahReveal(ayah.numberInSurah)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-medium text-[#3F4D47] hover:bg-[#FAF8F3] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#C5D1CB] dark:hover:bg-[#1E2D28]"
                      >
                        {isAyahRevealed ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>إخفاء الآية</span>
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>كشف الآية</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onIncrementRepetition(
                          surah.number,
                          ayah.numberInSurah,
                          targetReps
                        )
                      }
                      aria-label={`زيادة تكرار الآية ${toArabicNumerals(ayah.numberInSurah)}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-1.5 text-xs font-medium text-[#1A2420] hover:bg-[#EFEAD8] tabular-nums whitespace-nowrap shrink-0 cursor-pointer dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6] dark:hover:bg-[#1E2D28]"
                    >
                      <span>تكرار +١</span>
                      <span className="text-[#64726C] dark:text-[#9CAEA6]">
                        ({toArabicNumerals(progress.repetitions)}/{toArabicNumerals(targetReps)})
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onToggleMemorized(surah.number, ayah.numberInSurah)
                      }
                      aria-pressed={progress.memorized}
                      aria-label={`حالة حفظ الآية ${toArabicNumerals(ayah.numberInSurah)}`}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        progress.memorized
                          ? 'border-[#0F5E47] bg-[#0F5E47] text-white dark:border-[#157A5C] dark:bg-[#157A5C]'
                          : 'border-[#E5DEC9] bg-white text-[#52605A] hover:border-[#0F5E47]/50 hover:text-[#0F5E47] dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#9CAEA6] dark:hover:text-[#6EE7B7]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{progress.memorized ? 'تم الحفظ' : 'تحديد كمحفوظة'}</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Surah Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DEC9] bg-[#FAF8F3]/70 px-5 py-4 sm:px-7 dark:border-[#24342F] dark:bg-[#111B18]">
          <div className="text-xs text-[#52605A] tabular-nums dark:text-[#9CAEA6]">
            إجمالي التكرارات في هذه السورة:{' '}
            <strong className="font-semibold text-[#1A2420] dark:text-[#F3EFE6]">
              {toArabicNumerals(summary.totalRepetitions)}
            </strong>
          </div>

          <div className="flex items-center gap-3">
            {summary.totalRepetitions > 0 || summary.memorizedCount > 0 ? (
              <button
                type="button"
                onClick={() =>
                  onResetSurahProgress(surah.number, surah.ayahCount)
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-medium text-[#52605A] hover:text-[#1A2420] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#2A3B35] dark:bg-[#15201D] dark:text-[#9CAEA6]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>إعادة ضبط السورة</span>
              </button>
            ) : null}

            <button
              type="button"
              onClick={onStartQuiz}
              className="rounded-lg bg-[#0F5E47] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B4A37] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#157A5C] dark:hover:bg-[#0F5E47]"
            >
              ابدأ اختبار التسميع
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
