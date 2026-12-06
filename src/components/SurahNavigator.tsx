import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SURAH_CATALOG } from '../data/quranCatalog';
import { LOCAL_SURAHS } from '../data/surahTexts';
import type { AyahProgress } from '../types/quran';
import {
  computeSurahProgress,
  formatAyahCount,
  stripTashkeel,
  toArabicNumerals,
} from '../utils/memorizationLogic';

type SurahFilter = 'all' | 'juz-amma' | 'in-progress' | 'memorized';

interface SurahNavigatorProps {
  selectedSurahNumber: number;
  onSelectSurah: (surahNumber: number) => void;
  progressMap: Record<string, AyahProgress>;
}

export function SurahNavigator({
  selectedSurahNumber,
  onSelectSurah,
  progressMap,
}: SurahNavigatorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<SurahFilter>('all');

  const filteredSurahs = useMemo(() => {
    const normalizedQuery = stripTashkeel(searchQuery);

    return SURAH_CATALOG.filter((surah) => {
      if (normalizedQuery) {
        const nameMatch = stripTashkeel(surah.name).includes(normalizedQuery);
        const numMatch =
          String(surah.number).includes(normalizedQuery) ||
          toArabicNumerals(surah.number).includes(normalizedQuery);
        if (!nameMatch && !numMatch) {
          return false;
        }
      }

      if (filter === 'juz-amma') {
        return surah.juz === 30 || surah.number === 1;
      }

      const summary = computeSurahProgress(
        surah.number,
        surah.ayahCount,
        progressMap
      );
      if (filter === 'in-progress') {
        return summary.status === 'in_progress';
      }
      if (filter === 'memorized') {
        return summary.status === 'memorized';
      }

      return true;
    });
  }, [searchQuery, filter, progressMap]);

  const filterButtons: Array<{ id: SurahFilter; label: string }> = [
    { id: 'all', label: 'الكل' },
    { id: 'juz-amma', label: 'جزء عمّ' },
    { id: 'in-progress', label: 'قيد الحفظ' },
    { id: 'memorized', label: 'محفوظة' },
  ];

  return (
    <aside
      aria-label="فهرس السور"
      className="flex flex-col rounded-xl border border-[#E5DEC9] bg-white dark:border-[#24342F] dark:bg-[#15201D]"
    >
      <div className="border-b border-[#E5DEC9] p-4 dark:border-[#24342F]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-base font-semibold text-[#1A2420] dark:text-[#F3EFE6]">
            فهرس السور
          </h2>
          <span className="text-xs text-[#64726C] tabular-nums dark:text-[#9CAEA6]">
            {toArabicNumerals(filteredSurahs.length)} سورة
          </span>
        </div>

        {/* Search input */}
        <div className="relative mb-3">
          <label htmlFor="surah-search-input" className="sr-only">
            ابحث عن سورة بالاسم أو الرقم
          </label>
          <Search
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64726C] dark:text-[#9CAEA6]"
            aria-hidden="true"
          />
          <input
            id="surah-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث باسم السورة أو رقمها..."
            className="w-full rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] py-2 pr-9 pl-8 text-sm text-[#1A2420] placeholder:text-[#7A8680] focus:border-[#0F5E47] focus:outline-none dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6] dark:placeholder:text-[#7B8D86]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="مسح البحث"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#64726C] hover:text-[#1A2420] cursor-pointer dark:text-[#9CAEA6] dark:hover:text-[#F3EFE6]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Filter segmented tabs */}
        <div
          role="tablist"
          aria-label="تصفية السور"
          className="grid grid-cols-4 gap-1 rounded-lg bg-[#F3EFE6] p-1 dark:bg-[#0F1715]"
        >
          {filterButtons.map((btn) => {
            const active = filter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(btn.id)}
                className={`rounded-md px-1.5 py-1.5 text-xs font-medium whitespace-nowrap truncate transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0F5E47] shadow-xs dark:bg-[#1E2D28] dark:text-[#6EE7B7]'
                    : 'text-[#52605A] hover:text-[#1A2420] dark:text-[#9CAEA6] dark:hover:text-[#F3EFE6]'
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Surah List */}
      <div className="max-h-[420px] lg:max-h-[640px] overflow-y-auto divide-y divide-[#EFEAD8] dark:divide-[#202F2A]">
        {filteredSurahs.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
            <p className="text-sm text-[#52605A] dark:text-[#9CAEA6] mb-3">
              لا توجد سور مطابقة للخيارات الحالية.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFilter('all');
              }}
              className="rounded-lg border border-[#E5DEC9] px-4 py-1.5 text-xs font-medium text-[#0F5E47] hover:bg-[#FAF8F3] cursor-pointer dark:border-[#2A3B35] dark:text-[#6EE7B7] dark:hover:bg-[#1E2D28]"
            >
              عرض كل السور
            </button>
          </div>
        ) : (
          filteredSurahs.map((surah) => {
            const isSelected = surah.number === selectedSurahNumber;
            const summary = computeSurahProgress(
              surah.number,
              surah.ayahCount,
              progressMap
            );
            const hasLocal = Boolean(LOCAL_SURAHS[surah.number]);

            return (
              <button
                key={surah.number}
                type="button"
                onClick={() => onSelectSurah(surah.number)}
                aria-current={isSelected ? 'true' : undefined}
                className={`w-full px-4 py-3 text-right transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0F5E47] ${
                  isSelected
                    ? 'bg-[#0F5E47]/[0.07] dark:bg-[#6EE7B7]/10'
                    : 'hover:bg-[#FAF8F3] dark:hover:bg-[#1A2824]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border text-xs font-semibold tabular-nums ${
                        isSelected
                          ? 'border-[#0F5E47] bg-[#0F5E47] text-white dark:border-[#6EE7B7] dark:bg-[#157A5C]'
                          : 'border-[#E5DEC9] bg-[#FAF8F3] text-[#3F4D47] dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#C5D1CB]'
                      }`}
                    >
                      {toArabicNumerals(surah.number)}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-quran text-lg font-bold truncate ${
                            isSelected
                              ? 'text-[#0F5E47] dark:text-[#6EE7B7]'
                              : 'text-[#1A2420] dark:text-[#F3EFE6]'
                          }`}
                        >
                          سورة {surah.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#64726C] tabular-nums dark:text-[#9CAEA6]">
                        <span>{surah.revelationType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatAyahCount(surah.ayahCount)}</span>
                        {!hasLocal && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>سحابي</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-left shrink-0">
                    {summary.memorizedCount > 0 ? (
                      <span className="text-xs font-semibold text-[#0F5E47] tabular-nums dark:text-[#6EE7B7]">
                        {toArabicNumerals(summary.percentage)}٪
                      </span>
                    ) : (
                      <span className="text-xs text-[#8C9892] tabular-nums dark:text-[#6D7E77]">
                        ج {toArabicNumerals(surah.juz)}
                      </span>
                    )}
                  </div>
                </div>

                {summary.percentage > 0 && (
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#EFEAD8] dark:bg-[#24342F]">
                    <div
                      className="h-full rounded-full bg-[#0F5E47] transition-all duration-200 dark:bg-[#6EE7B7]"
                      style={{ width: `${summary.percentage}%` }}
                    />
                  </div>
                )}
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}
