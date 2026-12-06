import { AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SURAH_CATALOG } from '../data/quranCatalog';
import { getLocalSurahIfAvailable, LOCAL_SURAHS } from '../data/surahTexts';
import type { SurahDetail } from '../types/quran';
import {
  buildRecallQuestions,
  toArabicNumerals,
} from '../utils/memorizationLogic';

interface RecallQuizViewProps {
  activeSurah: SurahDetail | null;
  onSelectSurahForStudy: (surahNumber: number) => void;
  onScheduleReview: (surahNumber: number) => void;
  onBackToMushaf: () => void;
}

export function RecallQuizView({
  activeSurah,
  onSelectSurahForStudy,
  onScheduleReview,
  onBackToMushaf,
}: RecallQuizViewProps) {
  const availableSurahNumbers = useMemo(() => {
    const localNums = Object.keys(LOCAL_SURAHS).map(Number);
    if (activeSurah && !localNums.includes(activeSurah.number)) {
      return [activeSurah.number, ...localNums];
    }
    return localNums;
  }, [activeSurah]);

  const [quizSurahNumber, setQuizSurahNumber] = useState<number>(
    activeSurah?.number ?? 93
  );
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (activeSurah) {
      setQuizSurahNumber(activeSurah.number);
    }
  }, [activeSurah?.number]);

  const quizSurah: SurahDetail | null = useMemo(() => {
    if (activeSurah && activeSurah.number === quizSurahNumber) {
      return activeSurah;
    }
    return getLocalSurahIfAvailable(quizSurahNumber);
  }, [activeSurah, quizSurahNumber]);

  const questions = useMemo(() => {
    if (!quizSurah) return [];
    return buildRecallQuestions(quizSurah, 6);
  }, [quizSurah]);

  const resetQuiz = (nextSurahNumber?: number) => {
    if (typeof nextSurahNumber === 'number') {
      setQuizSurahNumber(nextSurahNumber);
      onSelectSurahForStudy(nextSurahNumber);
    }
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setFinished(false);
  };

  if (!quizSurah || questions.length === 0) {
    return (
      <section className="mx-auto max-w-3xl rounded-xl border border-[#E5DEC9] bg-white p-8 text-center dark:border-[#24342F] dark:bg-[#15201D]">
        <h1 className="font-quran text-2xl font-bold text-[#1A2420] dark:text-[#F3EFE6]">
          اختبار التسميع
        </h1>
        <p className="mt-2 text-sm text-[#52605A] dark:text-[#9CAEA6]">
          اختر سورة تحتوي على ثلاث آيات على الأقل لبدء اختبار الحفظ.
        </p>
        <button
          type="button"
          onClick={onBackToMushaf}
          className="mt-5 rounded-lg bg-[#0F5E47] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0B4A37] cursor-pointer"
        >
          العودة للمصحف
        </button>
      </section>
    );
  }

  const currentQuestion = questions[questionIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctAnswer;

  const handleChooseOption = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    if (option === currentQuestion.correctAnswer) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex + 1 >= questions.length) {
      setFinished(true);
    } else {
      setQuestionIndex((idx) => idx + 1);
      setSelectedOption(null);
    }
  };

  const accuracy = Math.round((correctCount / questions.length) * 100);

  return (
    <section
      aria-label="اختبار التسميع"
      className="mx-auto max-w-3xl space-y-6"
    >
      {/* Top Quiz Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E5DEC9] bg-white px-5 py-4 dark:border-[#24342F] dark:bg-[#15201D]">
        <div>
          <h1 className="font-quran text-2xl font-bold text-[#1A2420] dark:text-[#F3EFE6]">
            اختبار التسميع — سورة {quizSurah.name}
          </h1>
          <p className="mt-0.5 text-xs text-[#52605A] dark:text-[#9CAEA6]">
            تحقق من تثبيت الكلمات وتسلسل الآيات دون مساعدة
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="quiz-surah-select"
            className="text-xs text-[#52605A] whitespace-nowrap dark:text-[#9CAEA6]"
          >
            السورة:
          </label>
          <select
            id="quiz-surah-select"
            value={quizSurahNumber}
            onChange={(e) => resetQuiz(Number(e.target.value))}
            className="rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-3 py-1.5 text-sm font-medium text-[#1A2420] focus:border-[#0F5E47] focus:outline-none dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6]"
          >
            {availableSurahNumbers.map((num) => {
              const meta = SURAH_CATALOG.find((s) => s.number === num);
              if (!meta) return null;
              return (
                <option key={num} value={num}>
                  {toArabicNumerals(num)}. سورة {meta.name}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {finished ? (
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-7 text-center dark:border-[#24342F] dark:bg-[#15201D]">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#0F5E47]/10 text-[#0F5E47] dark:bg-[#6EE7B7]/15 dark:text-[#6EE7B7]">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-quran text-2xl font-bold text-[#1A2420] dark:text-[#F3EFE6]">
            أتممت اختبار سورة {quizSurah.name}
          </h2>
          <p className="mt-2 text-sm text-[#52605A] tabular-nums dark:text-[#9CAEA6]">
            النتيجة: {toArabicNumerals(correctCount)} من{' '}
            {toArabicNumerals(questions.length)} إجابات صحيحة (
            {toArabicNumerals(accuracy)}٪)
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => resetQuiz()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5DEC9] bg-[#FAF8F3] px-4 py-2.5 text-sm font-medium text-[#1A2420] hover:bg-[#EFEAD8] cursor-pointer dark:border-[#2A3B35] dark:bg-[#0F1715] dark:text-[#F3EFE6]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>إعادة الاختبار</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onScheduleReview(quizSurah.number);
                onBackToMushaf();
              }}
              className="rounded-lg bg-[#0F5E47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4A37] cursor-pointer dark:bg-[#157A5C]"
            >
              اعتماد في جدول المراجعة
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[#E5DEC9] bg-white p-6 sm:p-8 dark:border-[#24342F] dark:bg-[#15201D]">
          {/* Progress & Score Metadata */}
          <div className="flex items-center justify-between gap-4 border-b border-[#EFEAD8] pb-4 text-xs text-[#52605A] tabular-nums dark:border-[#24342F] dark:text-[#9CAEA6]">
            <span>
              السؤال {toArabicNumerals(questionIndex + 1)} من{' '}
              {toArabicNumerals(questions.length)}
            </span>
            <span>
              الإجابات الصحيحة: {toArabicNumerals(correctCount)}
            </span>
          </div>

          {/* Question Prompt */}
          <div className="mt-5">
            <p className="text-sm font-medium text-[#0F5E47] dark:text-[#6EE7B7]">
              {currentQuestion.contextLabel}
            </p>
            <p className="font-quran mt-4 rounded-lg border border-[#EFEAD8] bg-[#FAF8F3] p-5 text-2xl sm:text-3xl leading-[2.2] text-[#1A2420] dark:border-[#24342F] dark:bg-[#0F1715] dark:text-[#F3EFE6]">
              {currentQuestion.promptText}
            </p>
          </div>

          {/* Answer Options */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOption === option;
              const isOptionCorrect = option === currentQuestion.correctAnswer;

              let buttonStyle =
                'border-[#E5DEC9] bg-white text-[#1A2420] hover:border-[#0F5E47]/60 hover:bg-[#FAF8F3] dark:border-[#2A3B35] dark:bg-[#111B18] dark:text-[#F3EFE6] dark:hover:bg-[#1B2A25]';

              if (isAnswered) {
                if (isOptionCorrect) {
                  buttonStyle =
                    'border-[#0F5E47] bg-[#0F5E47]/10 text-[#0F5E47] dark:border-[#6EE7B7] dark:bg-[#6EE7B7]/15 dark:text-[#6EE7B7]';
                } else if (isSelected && !isOptionCorrect) {
                  buttonStyle =
                    'border-[#B45309] bg-[#FEF3C7]/60 text-[#92400E] dark:border-[#D97706] dark:bg-[#451A03]/40 dark:text-[#FCD34D]';
                } else {
                  buttonStyle =
                    'border-[#EFEAD8] bg-white/60 text-[#7A8680] opacity-70 dark:border-[#202F2A] dark:bg-[#111B18] dark:text-[#6D7E77]';
                }
              }

              return (
                <button
                  key={`${currentQuestion.id}-${idx}`}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleChooseOption(option)}
                  className={`font-quran min-h-[54px] rounded-lg border px-4 py-3 text-right text-xl leading-relaxed transition-colors cursor-pointer disabled:cursor-default ${buttonStyle}`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Feedback & Next Step */}
          {isAnswered && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#EFEAD8] pt-5 dark:border-[#24342F]">
              <div className="flex items-center gap-2 text-sm font-medium">
                {isCorrect ? (
                  <>
                    <CheckCircle2
                      className="h-5 w-5 text-[#0F5E47] dark:text-[#6EE7B7]"
                      aria-hidden="true"
                    />
                    <span className="text-[#0F5E47] dark:text-[#6EE7B7]">
                      إجابة صحيحة — أحسنت!
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle
                      className="h-5 w-5 text-[#B45309] dark:text-[#FCD34D]"
                      aria-hidden="true"
                    />
                    <span className="text-[#92400E] dark:text-[#FCD34D]">
                      الإجابة الصحيحة:{' '}
                      <strong className="font-quran text-lg">
                        {currentQuestion.correctAnswer}
                      </strong>
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="rounded-lg bg-[#0F5E47] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4A37] cursor-pointer dark:bg-[#157A5C]"
              >
                {questionIndex + 1 >= questions.length
                  ? 'عرض النتيجة'
                  : 'السؤال التالي'}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
