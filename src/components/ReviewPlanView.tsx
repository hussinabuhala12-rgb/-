import { BookOpen, CalendarClock, CheckCircle2, Plus } from 'lucide-react';
import { useState } from 'react';
import { SURAH_CATALOG } from '../data/quranCatalog';
import type {
  AyahProgress,
  ReviewQuality,
  ReviewScheduleItem,
} from '../types/quran';
import {
  computeSurahProgress,
  formatAyahCount,
  getDueReviews,
  toArabicNumerals,
} from '../utils/memorizationLogic';

interface ReviewPlanViewProps {
  progressMap: Record<string, AyahProgress>;
  reviews: Record<number, ReviewScheduleItem>;
  dailyGoal: number;
  todayMemorizedCount: number;
  streakDays: number;
  onChangeDailyGoal: (goal: number) => void;
  onRecordReview: (surahNumber: number, quality: ReviewQuality) => void;
  onAddSurahToReview: (surahNumber: number) => void;
  onOpenSurahInMushaf: (surahNumber: number) => void;
}

export function ReviewPlanView({
  progressMap,
  reviews,
  dailyGoal,
  todayMemorizedCount,
  streakDays,
  onChangeDailyGoal,
  onRecordReview,
  onAddSurahToReview,
  onOpenSurahInMushaf,
}: ReviewPlanViewProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [stillImgFailed, setStillImgFailed] = useState(false);
  const [selectedAddSurah, setSelectedAddSurah] = useState<number>(93);

  const now = Date.now();
  const dueReviews = getDueReviews(reviews, now);
  const upcomingReviews = Object.values(reviews)
    .filter((item) => item.nextReviewAt > now)
    .sort((a, b) => a.nextReviewAt - b.nextReviewAt);

  // Compute global KPIs
  let totalMemorizedAyahs = 0;
  let totalRepetitions = 0;
  for (const entry of Object.values(progressMap)) {
    if (entry.memorized) totalMemorizedAyahs++;
    totalRepetitions += entry.repetitions;
  }

  const dailyPct = Math.min(
    100,
    Math.round((todayMemorizedCount / Math.max(1, dailyGoal)) * 100)
  );

  const formatDaysUntil = (timestamp: number): string => {
    const diffDays = Math.max(
      1,
      Math.ceil((timestamp - now) / (24 * 60 * 60 * 1000))
    );
    if (diffDays === 1) return 'غدًا';
    if (diffDays === 2) return 'بعد يومين';
    return `بعد ${toArabicNumerals(diffDays)} أيام`;
  };

  return (
    <section aria-label="المراجعة والخطة" className="space-y-6">
      {/* Editorial Sanctuary Header */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
        <div className="relative overflow-hidden rounded-xl border border-[#E5DEC9] lg:col-span-8 min-h-[240px] dark:border-[#24342F]">
          {!heroImgFailed ? (
            <img
              src="/src/assets/images/quran_illuminated_arch_1796588205113.jpg"
              alt="تفصيل معماري هادئ لضوء الصباح في رواق أندلسي"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#0F5E47] to-[#1A2420]" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/15" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white">
            <h1 className="font-quran text-3xl sm:text-4xl font-bold leading-snug max-w-xl">
              خطة الحفظ والمراجعة المتباعدة
            </h1>
            <p className="mt-2 max-w-xl text-sm text-white/85 leading-relaxed">
              تتبع وردك اليومي وثبّت السور المحفوظة عبر فترات مراجعة مدروسة تمنع التفلت وتضاعف الإتقان.
            </p>
          </div>
        </div>

        {/* Daily Goal & Rehal Visual Card */}
        <div className="flex flex-col overflow-hidden rounded-xl border border-[#E5DEC9] bg-white dark:border-[#24342F] dark:bg-[#15201D] lg:col-span-4">
          <div className="relative flex-1 min-h-[168px] w-full overflow-hidden bg-[#F3EFE6] dark:bg-[#111B18]">
            {!stillImgFailed ? (
              <img
                src="/src/assets/images/rehal_mushaf_still_life_1796588204268.jpg"
                alt="مصحف مفتوح على حامل خشبي في ضوء هادئ"
                referrerPolicy="no-referrer"
                onError={() => setStillImgFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <BookOpen className="h-8 w-8 text-[#0F5E47]" aria-hidden="true" />
              </div>
            )}
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#1A2420] dark:text-[#F3EFE6]">
                هدف الحفظ اليومي
              </span>
              <span className="text-xs font-semibold text-[#0F5E47] tabular-nums dark:text-[#6EE7B7]">
                {toArabicNumerals(todayMemorizedCount)} /{' '}
                {formatAyahCount(dailyGoal)}
              </span>
            </div>

            <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEAD8] dark:bg-[#24342F]">
              <div
                className="h-full rounded-full bg-[#0F5E47] transition-all duration-200 dark:bg-[#6EE7B7]"
                style={{ width: `${dailyPct}%` }}
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
              <span className="text-xs text-[#52605A] dark:text-[#9CAEA6]">
                تعديل الهدف:
              </span>
              <div className="flex items-center gap-1">
                {[3, 5, 10, 15].map((goalOpt) => (
                  <button
                    key={goalOpt}
                    type="button"
                    onClick={() => onChangeDailyGoal(goalOpt)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium tabular-nums cursor-pointer transition-colors ${
                      dailyGoal === goalOpt
                        ? 'bg-[#0F5E47] text-white dark:bg-[#157A5C]'
                        : 'bg-[#FAF8F3] text-[#52605A] hover:bg-[#EFEAD8] dark:bg-[#0F1715] dark:text-[#9CAEA6]'
                    }`}
                  >
                    {toArabicNumerals(goalOpt)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 dark:border-[#24342F] dark:bg-[#15201D]">
          <p className="text-xs text-[#64726C] dark:text-[#9CAEA6]">
            الآيات المحفوظة
          </p>
          <p className="mt-1.5 text-2xl font-bold text-[#1A2420] tabular-nums dark:text-[#F3EFE6]">
            {toArabicNumerals(totalMemorizedAyahs)}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 dark:border-[#24342F] dark:bg-[#15201D]">
          <p className="text-xs text-[#64726C] dark:text-[#9CAEA6]">
            إجمالي التكرارات
          </p>
          <p className="mt-1.5 text-2xl font-bold text-[#1A2420] tabular-nums dark:text-[#F3EFE6]">
            {toArabicNumerals(totalRepetitions)}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 dark:border-[#24342F] dark:bg-[#15201D]">
          <p className="text-xs text-[#64726C] dark:text-[#9CAEA6]">
            أيام المواظبة
          </p>
          <p className="mt-1.5 text-2xl font-bold text-[#B78B36] tabular-nums dark:text-[#D4A64A]">
            {toArabicNumerals(streakDays)}
          </p>
        </div>
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-4 dark:border-[#24342F] dark:bg-[#15201D]">
          <p className="text-xs text-[#64726C] dark:text-[#9CAEA6]">
            مستحق للمراجعة
          </p>
          <p className="mt-1.5 text-2xl font-bold text-[#0F5E47] tabular-nums dark:text-[#6EE7B7]">
            {toArabicNumerals(dueReviews.length)}
          </p>
        </div>
      </div>

      {/* Due Review Queue + Add Surah */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 sm:p-6 lg:col-span-8 dark:border-[#24342F] dark:bg-[#15201D]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFEAD8] pb-4 dark:border-[#24342F]">
            <div>
              <h2 className="text-lg font-semibold text-[#1A2420] dark:text-[#F3EFE6]">
                المراجعة المستحقة اليوم
              </h2>
              <p className="text-xs text-[#64726C] dark:text-[#9CAEA6]">
                قيّم جودة استحضارك للسورة لتحديد موعد مراجعتها القادم تلقائيًا
              </p>
            </div>
            <span className="text-xs font-semibold text-[#0F5E47] tabular-nums dark:text-[#6EE7B7]">
              {toArabicNumerals(dueReviews.length)} سور مستحقة
            </span>
          </div>

          {dueReviews.length === 0 ? (
            <div className="py-10 text-center">
              <CheckCircle2
                className="mx-auto h-8 w-8 text-[#0F5E47] dark:text-[#6EE7B7]"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-medium text-[#1A2420] dark:text-[#F3EFE6]">
                أتممت جميع مراجعاتك المستحقة لليوم
              </p>
              <p className="mt-1 text-xs text-[#64726C] dark:text-[#9CAEA6]">
                يمكنك إضافة سورة جديدة إلى جدول المراجعة من القائمة المجاورة.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#EFEAD8] dark:divide-[#24342F]">
              {dueReviews.map((item) => {
                const meta = SURAH_CATALOG.find(
                  (s) => s.number === item.surahNumber
                );
                if (!meta) return null;
                const summary = computeSurahProgress(
                  meta.number,
                  meta.ayahCount,
                  progressMap
                );

                return (
                  <div
                    key={item.surahNumber}
                    className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h3 className="font-quran text-2xl font-bold text-[#1A2420] dark:text-[#F3EFE6]">
                          سورة {meta.name}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-[#64726C] tabular-nums dark:text-[#9CAEA6]">
                        {formatAyahCount(meta.ayahCount)} · نسبة الحفظ{' '}
                        {toArabicNumerals(summary.percentage)}٪
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenSurahInMushaf(meta.number)}
                        className="rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-1.5 text-xs font-medium text-[#1A2420] hover:bg-[#EFEAD8] cursor-pointer dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6]"
                      >
                        فتح السورة
                      </button>

                      <button
                        type="button"
                        onClick={() => onRecordReview(meta.number, 'hard')}
                        className="rounded-lg border border-[#E5DEC9] bg-white px-3 py-1.5 text-xs font-medium text-[#92400E] hover:bg-[#FEF3C7]/50 cursor-pointer dark:border-[#2A3B35] dark:bg-[#111B18] dark:text-[#FCD34D]"
                      >
                        صعب · غدًا
                      </button>
                      <button
                        type="button"
                        onClick={() => onRecordReview(meta.number, 'good')}
                        className="rounded-lg border border-[#0F5E47]/40 bg-[#0F5E47]/10 px-3 py-1.5 text-xs font-semibold text-[#0F5E47] hover:bg-[#0F5E47]/20 cursor-pointer dark:border-[#6EE7B7]/40 dark:bg-[#6EE7B7]/15 dark:text-[#6EE7B7]"
                      >
                        جيد
                      </button>
                      <button
                        type="button"
                        onClick={() => onRecordReview(meta.number, 'easy')}
                        className="rounded-lg bg-[#0F5E47] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B4A37] cursor-pointer dark:bg-[#157A5C]"
                      >
                        متقن
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Upcoming & Add Surah Panel */}
        <div className="space-y-5 lg:col-span-4">
          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 dark:border-[#24342F] dark:bg-[#15201D]">
            <h2 className="text-base font-semibold text-[#1A2420] dark:text-[#F3EFE6]">
              إضافة سورة للمراجعة
            </h2>
            <p className="mt-1 text-xs text-[#64726C] dark:text-[#9CAEA6]">
              جدوِل أي سورة لتظهر لك ضمن الورد المستحق
            </p>
            <div className="mt-3 flex items-center gap-2">
              <label htmlFor="add-review-surah" className="sr-only">
                اختر سورة لإضافتها للمراجعة
              </label>
              <select
                id="add-review-surah"
                value={selectedAddSurah}
                onChange={(e) => setSelectedAddSurah(Number(e.target.value))}
                className="flex-1 rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-2 text-sm text-[#1A2420] focus:border-[#0F5E47] focus:outline-none dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6]"
              >
                {SURAH_CATALOG.map((s) => (
                  <option key={s.number} value={s.number}>
                    {toArabicNumerals(s.number)}. سورة {s.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => onAddSurahToReview(selectedAddSurah)}
                aria-label="إضافة السورة المختارة للمراجعة"
                className="inline-flex items-center gap-1 rounded-lg bg-[#0F5E47] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B4A37] whitespace-nowrap shrink-0 cursor-pointer dark:bg-[#157A5C]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>إضافة</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[#E5DEC9] bg-white p-5 dark:border-[#24342F] dark:bg-[#15201D]">
            <div className="flex items-center gap-2 mb-3">
              <CalendarClock
                className="h-4 w-4 text-[#64726C] dark:text-[#9CAEA6]"
                aria-hidden="true"
              />
              <h2 className="text-base font-semibold text-[#1A2420] dark:text-[#F3EFE6]">
                المراجعات القادمة
              </h2>
            </div>

            {upcomingReviews.length === 0 ? (
              <p className="text-xs text-[#64726C] dark:text-[#9CAEA6]">
                لا توجد مراجعات مجدولة لأيام قادمة بعد.
              </p>
            ) : (
              <ul className="divide-y divide-[#EFEAD8] dark:divide-[#24342F]">
                {upcomingReviews.map((item) => {
                  const meta = SURAH_CATALOG.find(
                    (s) => s.number === item.surahNumber
                  );
                  if (!meta) return null;
                  return (
                    <li
                      key={item.surahNumber}
                      className="flex items-center justify-between py-2.5 text-sm"
                    >
                      <button
                        type="button"
                        onClick={() => onOpenSurahInMushaf(meta.number)}
                        className="font-quran text-lg font-bold text-[#1A2420] hover:text-[#0F5E47] cursor-pointer dark:text-[#F3EFE6] dark:hover:text-[#6EE7B7]"
                      >
                        سورة {meta.name}
                      </button>
                      <span className="text-xs text-[#64726C] tabular-nums dark:text-[#9CAEA6]">
                        {formatDaysUntil(item.nextReviewAt)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
