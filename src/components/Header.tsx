import { ArrowLeft, Check, Globe } from 'lucide-react';
import { formatMYR } from '../data/malaysianDefaults';
import { useLocale } from '../i18n/LocaleContext';
import { LOCALE_OPTIONS } from '../i18n/translations';
import type { Locale } from '../i18n/translations';
import type { AppView } from '../types/will';

interface HeaderProps {
  view: AppView;
  runningTotal: number;
  onNavigateLanding: () => void;
  onNavigateView: (view: AppView) => void;
  onOpenQuiz: () => void;
  onQuickStart: () => void;
}

export function Header({
  view,
  runningTotal,
  onNavigateLanding,
  onNavigateView,
  onOpenQuiz,
  onQuickStart,
}: HeaderProps) {
  const { locale, setLocale, t } = useLocale();

  const flowSteps: { key: AppView; label: string }[] = [
    { key: 'landing', label: t.header.flowPackage },
    { key: 'addons', label: t.header.flowAddOns },
    { key: 'checkout', label: t.header.flowCheckout },
    { key: 'confirmation', label: t.header.flowConfirmed },
  ];

  const renderLanguageSelect = (variant: 'light' | 'dark') => (
    <div className="relative inline-flex items-center shrink-0">
      <Globe
        className={`w-3.5 h-3.5 pointer-events-none absolute left-2.5 ${
          variant === 'dark' ? 'text-slate-400' : 'text-slate-500'
        }`}
      />
      <select
        aria-label={t.header.languageLabel}
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className={`pl-7 pr-6 py-1.5 text-xs font-semibold rounded-lg border transition-colors appearance-none cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-600 ${
          variant === 'dark'
            ? 'bg-slate-800 text-slate-100 border-slate-700 hover:border-slate-500'
            : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-slate-400'
        }`}
      >
        {LOCALE_OPTIONS.map((opt) => (
          <option key={opt.code} value={opt.code} className="text-slate-900 bg-white">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );

  if (view === 'landing') {
    return (
      <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={onNavigateLanding}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
          >
            UNEEDWILL
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-slate-600">
            <a
              href="#plans"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.navPlans}
            </a>
            <a
              href="#how-it-works"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.navHowItWorks}
            </a>
            <a
              href="#why-plan"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.header.navWhyPlan}
            </a>
            <button
              type="button"
              onClick={onOpenQuiz}
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.header.navHelpMeChoose}
            </button>
          </nav>

          {/* Zone 3: Language Switcher + Primary CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            {renderLanguageSelect('light')}
            <button
              type="button"
              onClick={onQuickStart}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              {t.header.ctaChoosePlan}
            </button>
          </div>
        </div>
      </header>
    );
  }

  const currentStepIndex = flowSteps.findIndex((s) => s.key === view);

  return (
    <header className="no-print sticky top-0 z-40 bg-slate-900 text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onNavigateLanding}
          className="inline-flex items-center gap-2 text-sm font-bold tracking-tight text-white hover:text-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-slate-400" />
          <span>UNEEDWILL</span>
        </button>

        {/* Step Flow Progress */}
        <nav aria-label="Order steps" className="hidden lg:flex items-center gap-2">
          {flowSteps.map((step, idx) => {
            const isActive = step.key === view;
            const isDone = idx < currentStepIndex;
            const canClick =
              view !== 'confirmation' &&
              idx <= currentStepIndex &&
              step.key !== 'confirmation';

            return (
              <div key={step.key} className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && onNavigateView(step.key)}
                  className={`inline-flex items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    canClick ? 'cursor-pointer hover:text-white' : 'cursor-default'
                  } ${
                    isActive
                      ? 'text-amber-400 font-semibold'
                      : isDone
                        ? 'text-slate-200'
                        : 'text-slate-500'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-mono flex items-center justify-center ${
                      isActive
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : isDone
                          ? 'bg-slate-700 text-amber-400'
                          : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                  </span>
                  <span>{step.label}</span>
                </button>
                {idx < flowSteps.length - 1 && (
                  <span className="w-5 h-px bg-slate-700" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </nav>

        {/* Language Selector + Live Bundle Total */}
        <div className="flex items-center gap-3 shrink-0">
          {renderLanguageSelect('dark')}
          <div className="flex items-center gap-1.5 text-right">
            <span className="text-xs text-slate-400 hidden sm:inline whitespace-nowrap">
              {t.header.bundleTotal}
            </span>
            <span className="text-sm font-mono font-bold tabular-nums text-amber-400 whitespace-nowrap">
              {formatMYR(runningTotal)}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
