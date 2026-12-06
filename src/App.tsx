import { useEffect, useState } from 'react';
import { MushafCanvas } from './components/MushafCanvas';
import { RecallQuizView } from './components/RecallQuizView';
import { ReviewPlanView } from './components/ReviewPlanView';
import { SurahNavigator } from './components/SurahNavigator';
import { TopBar } from './components/TopBar';
import { fetchSurahDetail, getLocalSurahIfAvailable } from './data/surahTexts';
import type {
  AppTab,
  AyahProgress,
  ReviewQuality,
  ReviewScheduleItem,
  SurahDetail,
} from './types/quran';
import {
  ayahKey,
  getDueReviews,
  scheduleNextReview,
  updateStreak,
} from './utils/memorizationLogic';

interface PersistedState {
  selectedSurahNumber: number;
  progressMap: Record<string, AyahProgress>;
  reviews: Record<number, ReviewScheduleItem>;
  dailyGoal: number;
  todayDate: string;
  todayMemorizedCount: number;
  streakDays: number;
  lastActiveDate: string | null;
  isDark: boolean;
}

const STORAGE_KEY = 'mihrab_quran_state_v1';

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function createInitialState(): PersistedState {
  const today = getTodayDateString();
  const now = Date.now();
  return {
    selectedSurahNumber: 93, // سورة الضحى as calm default opening surah
    progressMap: {
      '1:1': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '1:2': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '1:3': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '1:4': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '1:5': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '1:6': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '1:7': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '112:1': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '112:2': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '112:3': { repetitions: 3, memorized: true, lastPracticedAt: now },
      '112:4': { repetitions: 3, memorized: true, lastPracticedAt: now },
    },
    reviews: {
      1: {
        surahNumber: 1,
        intervalDays: 1,
        easeFactor: 2.5,
        repetitions: 1,
        lastReviewedAt: now - 2 * 24 * 60 * 60 * 1000,
        nextReviewAt: now - 1000,
      },
      112: {
        surahNumber: 112,
        intervalDays: 3,
        easeFactor: 2.5,
        repetitions: 2,
        lastReviewedAt: now,
        nextReviewAt: now + 3 * 24 * 60 * 60 * 1000,
      },
    },
    dailyGoal: 5,
    todayDate: today,
    todayMemorizedCount: 2,
    streakDays: 3,
    lastActiveDate: today,
    isDark: false,
  };
}

function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const fallback = createInitialState();
    const today = getTodayDateString();
    const isSameDay = parsed.todayDate === today;

    return {
      selectedSurahNumber:
        parsed.selectedSurahNumber ?? fallback.selectedSurahNumber,
      progressMap: parsed.progressMap ?? fallback.progressMap,
      reviews: parsed.reviews ?? fallback.reviews,
      dailyGoal: parsed.dailyGoal ?? fallback.dailyGoal,
      todayDate: today,
      todayMemorizedCount: isSameDay ? (parsed.todayMemorizedCount ?? 0) : 0,
      streakDays: parsed.streakDays ?? fallback.streakDays,
      lastActiveDate: parsed.lastActiveDate ?? fallback.lastActiveDate,
      isDark: Boolean(parsed.isDark),
    };
  } catch {
    return createInitialState();
  }
}

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [activeTab, setActiveTab] = useState<AppTab>('memorize');
  const [activeSurah, setActiveSurah] = useState<SurahDetail | null>(() =>
    getLocalSurahIfAvailable(state.selectedSurahNumber)
  );
  const [loadingSurah, setLoadingSurah] = useState(false);
  const [surahError, setSurahError] = useState<string | null>(null);
  const [loadNonce, setLoadNonce] = useState(0);

  // Sync dark class to documentElement
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.isDark);
  }, [state.isDark]);

  // Persist state to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [state]);

  // Load selected Surah (instant if local, async if API)
  useEffect(() => {
    let cancelled = false;
    const local = getLocalSurahIfAvailable(state.selectedSurahNumber);
    if (local) {
      setActiveSurah(local);
      setLoadingSurah(false);
      setSurahError(null);
      return;
    }

    setLoadingSurah(true);
    setSurahError(null);
    fetchSurahDetail(state.selectedSurahNumber)
      .then((detail) => {
        if (!cancelled) {
          setActiveSurah(detail);
          setLoadingSurah(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadingSurah(false);
          setActiveSurah(null);
          setSurahError(
            err instanceof Error ? err.message : 'تعذر تحميل السورة'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [state.selectedSurahNumber, loadNonce]);

  const recordActivity = (prev: PersistedState, newlyMemorizedDelta = 0) => {
    const today = getTodayDateString();
    const streakInfo = updateStreak(
      prev.lastActiveDate,
      prev.streakDays,
      today
    );
    const sameDay = prev.todayDate === today;
    const baseTodayCount = sameDay ? prev.todayMemorizedCount : 0;
    return {
      todayDate: today,
      todayMemorizedCount: Math.max(0, baseTodayCount + newlyMemorizedDelta),
      streakDays: streakInfo.currentStreak,
      lastActiveDate: streakInfo.lastActiveDate,
    };
  };

  const handleSelectSurah = (surahNumber: number) => {
    setState((prev) => ({
      ...prev,
      selectedSurahNumber: surahNumber,
    }));
  };

  const handleIncrementRepetition = (
    surahNumber: number,
    ayahNumber: number,
    targetReps: number
  ) => {
    const key = ayahKey(surahNumber, ayahNumber);
    setState((prev) => {
      const existing = prev.progressMap[key] ?? {
        repetitions: 0,
        memorized: false,
      };
      const nextReps = existing.repetitions + 1;
      const reachedTarget = nextReps >= targetReps;
      const becomesMemorized = existing.memorized || reachedTarget;
      const memorizedDelta = !existing.memorized && becomesMemorized ? 1 : 0;
      const activity = recordActivity(prev, memorizedDelta);

      return {
        ...prev,
        ...activity,
        progressMap: {
          ...prev.progressMap,
          [key]: {
            repetitions: nextReps,
            memorized: becomesMemorized,
            lastPracticedAt: Date.now(),
          },
        },
      };
    });
  };

  const handleToggleMemorized = (surahNumber: number, ayahNumber: number) => {
    const key = ayahKey(surahNumber, ayahNumber);
    setState((prev) => {
      const existing = prev.progressMap[key] ?? {
        repetitions: 0,
        memorized: false,
      };
      const nextMemorized = !existing.memorized;
      const memorizedDelta = nextMemorized ? 1 : -1;
      const activity = recordActivity(prev, memorizedDelta);

      return {
        ...prev,
        ...activity,
        progressMap: {
          ...prev.progressMap,
          [key]: {
            repetitions: existing.repetitions,
            memorized: nextMemorized,
            lastPracticedAt: Date.now(),
          },
        },
      };
    });
  };

  const handleResetSurahProgress = (surahNumber: number, ayahCount: number) => {
    setState((prev) => {
      const nextMap = { ...prev.progressMap };
      for (let i = 1; i <= ayahCount; i++) {
        delete nextMap[ayahKey(surahNumber, i)];
      }
      return {
        ...prev,
        progressMap: nextMap,
      };
    });
  };

  const handleAddSurahToReview = (surahNumber: number) => {
    setState((prev) => {
      if (prev.reviews[surahNumber]) {
        // Bring it due now if user explicitly re-adds it
        return {
          ...prev,
          reviews: {
            ...prev.reviews,
            [surahNumber]: {
              ...prev.reviews[surahNumber],
              nextReviewAt: Date.now() - 1000,
            },
          },
        };
      }
      return {
        ...prev,
        reviews: {
          ...prev.reviews,
          [surahNumber]: {
            surahNumber,
            intervalDays: 1,
            easeFactor: 2.5,
            repetitions: 0,
            lastReviewedAt: Date.now(),
            nextReviewAt: Date.now() - 1000,
          },
        },
      };
    });
  };

  const handleRecordReview = (surahNumber: number, quality: ReviewQuality) => {
    setState((prev) => {
      const nextItem = scheduleNextReview(
        surahNumber,
        prev.reviews[surahNumber],
        quality,
        Date.now()
      );
      const activity = recordActivity(prev, 0);
      return {
        ...prev,
        ...activity,
        reviews: {
          ...prev.reviews,
          [surahNumber]: nextItem,
        },
      };
    });
  };

  const dueCount = getDueReviews(state.reviews, Date.now()).length;

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A2420] transition-colors dark:bg-[#0F1715] dark:text-[#F3EFE6]">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        dueCount={dueCount}
      />

      <main className="mx-auto max-w-[1320px] px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === 'memorize' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="order-1 lg:order-2 lg:col-span-8 xl:col-span-8">
              <MushafCanvas
                surah={activeSurah}
                loading={loadingSurah}
                error={surahError}
                onRetryLoad={() => setLoadNonce((n) => n + 1)}
                progressMap={state.progressMap}
                onIncrementRepetition={handleIncrementRepetition}
                onToggleMemorized={handleToggleMemorized}
                onResetSurahProgress={handleResetSurahProgress}
                onScheduleReview={handleAddSurahToReview}
                isScheduledForReview={Boolean(
                  state.reviews[state.selectedSurahNumber]
                )}
                onStartQuiz={() => setActiveTab('quiz')}
                isDark={state.isDark}
                onToggleDark={() =>
                  setState((prev) => ({ ...prev, isDark: !prev.isDark }))
                }
              />
            </div>

            <div
              id="surah-index"
              className="order-2 lg:order-1 lg:col-span-4 xl:col-span-4"
            >
              <SurahNavigator
                selectedSurahNumber={state.selectedSurahNumber}
                onSelectSurah={handleSelectSurah}
                progressMap={state.progressMap}
              />
            </div>
          </div>
        )}

        {activeTab === 'quiz' && (
          <RecallQuizView
            activeSurah={activeSurah}
            onSelectSurahForStudy={handleSelectSurah}
            onScheduleReview={handleAddSurahToReview}
            onBackToMushaf={() => setActiveTab('memorize')}
          />
        )}

        {activeTab === 'review' && (
          <ReviewPlanView
            progressMap={state.progressMap}
            reviews={state.reviews}
            dailyGoal={state.dailyGoal}
            todayMemorizedCount={state.todayMemorizedCount}
            streakDays={state.streakDays}
            onChangeDailyGoal={(goal) =>
              setState((prev) => ({ ...prev, dailyGoal: goal }))
            }
            onRecordReview={handleRecordReview}
            onAddSurahToReview={handleAddSurahToReview}
            onOpenSurahInMushaf={(surahNumber) => {
              handleSelectSurah(surahNumber);
              setActiveTab('memorize');
            }}
          />
        )}
      </main>
    </div>
  );
}
