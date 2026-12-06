import type { AppTab } from '../types/quran';
import { toArabicNumerals } from '../utils/memorizationLogic';

interface TopBarProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  dueCount: number;
}

export function TopBar({ activeTab, onSelectTab, dueCount }: TopBarProps) {
  const navItems: Array<{ id: AppTab; label: string }> = [
    { id: 'memorize', label: 'الحفظ والتلاوة' },
    { id: 'quiz', label: 'اختبار التسميع' },
    {
      id: 'review',
      label:
        dueCount > 0
          ? `المراجعة (${toArabicNumerals(dueCount)})`
          : 'المراجعة والخطة',
    },
  ];

  const primaryActionTarget: AppTab =
    activeTab === 'quiz' ? 'memorize' : 'quiz';
  const primaryActionLabel =
    activeTab === 'quiz' ? 'العودة للمصحف' : 'ابدأ التسميع';

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DEC9] bg-[#FAF8F3]/95 backdrop-blur-sm dark:border-[#24342F] dark:bg-[#0F1715]/95">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('memorize')}
          className="font-quran text-2xl font-bold tracking-tight text-[#0F5E47] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5E47] dark:text-[#6EE7B7]"
        >
          محراب
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5E47] ${
                  isActive
                    ? 'border-[#0F5E47] text-[#0F5E47] dark:border-[#6EE7B7] dark:text-[#6EE7B7]'
                    : 'border-transparent text-[#52605A] hover:text-[#1A2420] dark:text-[#9CAEA6] dark:hover:text-[#F3EFE6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab(primaryActionTarget)}
            className="rounded-lg bg-[#0F5E47] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0B4A37] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5E47] dark:bg-[#157A5C] dark:hover:bg-[#0F5E47]"
          >
            {primaryActionLabel}
          </button>
        </div>
      </div>

      {/* Mobile navigation row (non-sticky excess, compact) */}
      <nav
        aria-label="التنقل على الجوال"
        className="flex md:hidden items-center justify-around border-t border-[#E5DEC9] px-2 py-1.5 dark:border-[#24342F]"
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0F5E47]/10 text-[#0F5E47] dark:bg-[#6EE7B7]/15 dark:text-[#6EE7B7]'
                  : 'text-[#52605A] dark:text-[#9CAEA6]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
