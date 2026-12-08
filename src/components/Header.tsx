import { ArrowLeft, Check, Globe } from 'lucide-react';
import { formatMYR } from '../data/malaysianDefaults';
import { useLocale } from '../i18n/LocaleContext';
import { LOCALE_OPTIONS } from '../i18n/translations';
import type { Locale } from '../i18n/translations';
import type { AppView } from '../types/will';
import { BRAND, UneedwillLogo } from './BrandLogo';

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

  const renderLanguageSelect = () => (
    <div className="relative inline-flex items-center shrink-0">
      <Globe className="w-3.5 h-3.5 pointer-events-none absolute left-3 text-muted" />
      <select
        aria-label={t.header.languageLabel}
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="max-w-[104px] sm:max-w-none pl-8 pr-4 py-1.5 text-xs font-semibold rounded-full border bg-white text-ink-soft border-line hover:border-line-strong transition-colors appearance-none cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand"
      >
        {LOCALE_OPTIONS.map((opt) => (
          <option key={opt.code} value={opt.code} className="text-ink bg-white">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );

  if (view === 'landing') {
    return (
      <>
        <div className="no-print bg-deep text-white/85 text-center font-display text-xs font-medium tracking-wide py-2">
          {BRAND.tagline}
        </div>
        <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-line">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
            {/* Zone 1: Brand logo */}
            <button
              type="button"
              onClick={onNavigateLanding}
              aria-label={BRAND.product}
              className="shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              <UneedwillLogo className="h-6 sm:h-8" />
            </button>

            {/* Zone 2: 4 concise single-line nav links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-ink-soft">
              <a
                href="#plans"
                className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
              >
                {t.header.navPlans}
              </a>
              <a
                href="#how-it-works"
                className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
              >
                {t.header.navHowItWorks}
              </a>
              <a
                href="#why-plan"
                className="hover:text-ink transition-colors whitespace-nowrap shrink-0"
              >
                {t.header.navWhyPlan}
              </a>
              <button
                type="button"
                onClick={onOpenQuiz}
                className="hover:text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.header.navHelpMeChoose}
              </button>
            </nav>

            {/* Zone 3: Language Switcher + Primary CTA */}
            <div className="flex items-center gap-2.5 shrink-0">
              {renderLanguageSelect()}
              <button
                type="button"
                onClick={onQuickStart}
                className="px-3.5 sm:px-5 py-2 font-display text-xs sm:text-sm font-semibold text-white bg-cta rounded-full hover:bg-cta-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {t.header.ctaChoosePlan}
              </button>
            </div>
          </div>
        </header>
      </>
    );
  }

  const currentStepIndex = flowSteps.findIndex((s) => s.key === view);

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onNavigateLanding}
          aria-label={BRAND.product}
          className="inline-flex items-center gap-2 shrink-0 cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 text-muted group-hover:text-ink transition-colors" />
          <UneedwillLogo className="h-6 sm:h-7" />
        </button>

        {/* Step Flow Progress */}
        <nav aria-label="Order steps" className="hidden lg:flex items-center gap-2.5">
          {flowSteps.map((step, idx) => {
            const isActive = step.key === view;
            const isDone = idx < currentStepIndex;
            const canClick =
              view !== 'confirmation' &&
              idx <= currentStepIndex &&
              step.key !== 'confirmation';

            return (
              <div key={step.key} className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={!canClick}
                  onClick={() => canClick && onNavigateView(step.key)}
                  className={`inline-flex items-center gap-2 font-display text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    canClick ? 'cursor-pointer hover:text-brand' : 'cursor-default'
                  } ${isActive ? 'text-brand' : isDone ? 'text-ink' : 'text-muted'}`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-[11px] tabular-nums flex items-center justify-center ${
                      isActive
                        ? 'bg-brand text-white font-bold'
                        : isDone
                          ? 'bg-deep text-white'
                          : 'bg-mist text-muted'
                    }`}
                  >
                    {isDone ? <Check className="w-3 h-3" /> : idx + 1}
                  </span>
                  <span>{step.label}</span>
                </button>
                {idx < flowSteps.length - 1 && (
                  <span className="w-6 h-px bg-line-strong" aria-hidden="true" />
                )}
              </div>
            );
          })}
        </nav>

        {/* Language Selector + Live Bundle Total */}
        <div className="flex items-center gap-3 shrink-0">
          {renderLanguageSelect()}
          <div className="flex items-baseline gap-1.5 text-right">
            <span className="text-xs text-muted hidden sm:inline whitespace-nowrap">
              {t.header.bundleTotal}
            </span>
            <span className="font-display text-base font-bold tabular-nums text-brand whitespace-nowrap">
              {formatMYR(runningTotal)}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
