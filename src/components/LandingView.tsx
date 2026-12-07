import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  ShieldCheck,
} from 'lucide-react';
import { PLANS, formatMYR } from '../data/malaysianDefaults';
import { useLocale } from '../i18n/LocaleContext';
import type { EstateTrack, PlanId } from '../types/will';

interface LandingViewProps {
  track: EstateTrack;
  recommendedPlan: PlanId | null;
  selectedPlan: PlanId;
  onChangeTrack: (track: EstateTrack) => void;
  onSelectPlan: (planId: PlanId) => void;
  onOpenQuiz: () => void;
}

const HERO_IMAGE = '/src/assets/images/hero_malaysian_family_1796534587547.jpg';
const CONCIERGE_IMAGE = '/src/assets/images/concierge_advisory_desk_1796534587972.jpg';

export function LandingView({
  track,
  recommendedPlan,
  selectedPlan,
  onChangeTrack,
  onSelectPlan,
  onOpenQuiz,
}: LandingViewProps) {
  const { t } = useLocale();
  const [showComparison, setShowComparison] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [deskImgFailed, setDeskImgFailed] = useState(false);

  const isIslamic = track === 'islamic';

  const getPlanName = (planId: PlanId) => {
    const lp = t.plans[planId];
    return isIslamic ? lp.islamicName : lp.name;
  };

  return (
    <main className="bg-slate-50">
      {/* 2-Column Editorial Hero */}
      <section className="bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-amber-400 tracking-wide mb-4">
                {t.landing.heroEyebrow}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-tight leading-[1.08] text-white mb-5">
                {t.landing.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-lg mb-8">
                {t.landing.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#plans"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-slate-950 bg-amber-500 rounded-lg hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.landing.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-800/90 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 text-amber-400" />
                  <span>{t.landing.heroSecondaryCta}</span>
                </button>
              </div>
            </div>

            {/* Right Editorial Lifestyle Image */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden bg-slate-800 border border-slate-700/80">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Malaysian family relaxing in sunlit Kuala Lumpur home"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-800 to-slate-900">
                    <ShieldCheck className="w-10 h-10 text-amber-400 mb-3" />
                    <p className="font-serif text-xl text-white">UNEEDWILL</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Trust Stat Strip */}
          <div className="mt-12 pt-8 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {t.landing.heroStats.map((item) => (
              <div key={item.label}>
                <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-amber-400">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Package Selection */}
      <section id="plans" className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-22">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              {t.landing.plansTitle}
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base">{t.landing.plansSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Estate Planning Track"
              className="inline-flex items-center p-1 rounded-lg bg-slate-200/80"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isIslamic}
                onClick={() => onChangeTrack('conventional')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  !isIslamic
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.landing.trackConventional}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isIslamic}
                onClick={() => onChangeTrack('islamic')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  isIslamic
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.landing.trackIslamic}
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenQuiz}
              className="text-xs sm:text-sm font-semibold text-amber-800 hover:text-amber-950 transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.landing.quizInlineLink}
            </button>
          </div>
        </div>

        {recommendedPlan && (
          <div className="mb-8 px-5 py-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-slate-900">
              {t.landing.diagnosticBanner(getPlanName(recommendedPlan))}
            </p>
            <button
              type="button"
              onClick={() => onSelectPlan(recommendedPlan)}
              className="text-sm font-semibold text-amber-800 hover:text-amber-950 whitespace-nowrap cursor-pointer"
            >
              {t.landing.diagnosticCta}
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS.map((plan) => {
            const lp = t.plans[plan.id];
            const isPopular = Boolean(plan.badge);
            const isRecommended = recommendedPlan === plan.id;
            const isSelected = selectedPlan === plan.id;
            const displayName = isIslamic ? lp.islamicName : lp.name;
            const displayFeatures = isIslamic ? lp.islamicFeatures : lp.features;

            return (
              <div
                key={plan.id}
                className={`flex flex-col rounded-2xl bg-white p-7 sm:p-8 transition-all ${
                  isRecommended
                    ? 'border-2 border-amber-500 shadow-sm'
                    : isPopular
                      ? 'border-2 border-slate-900 shadow-sm'
                      : 'border border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{displayName}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{lp.audience}</p>
                  </div>
                  {isRecommended ? (
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-amber-100 text-amber-900 whitespace-nowrap shrink-0">
                      {t.common.recommended}
                    </span>
                  ) : lp.badge ? (
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-slate-900 text-amber-400 whitespace-nowrap shrink-0">
                      {lp.badge}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-baseline gap-2 py-5 mb-6 border-b border-slate-100">
                  <span className="text-4xl font-bold tracking-tight text-slate-900 tabular-nums font-mono">
                    {formatMYR(plan.price)}
                  </span>
                  <span className="text-xs text-slate-400">{t.common.oneTime}</span>
                </div>

                <ul className="space-y-3.5 mb-8 flex-1">
                  {displayFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  className={`w-full py-3.5 px-4 rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                    isPopular || isRecommended || isSelected
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-slate-50 text-slate-900 border border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <span>{t.landing.selectPlanCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Collapsible Comparison Table (keeps landing airy by default) */}
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setShowComparison((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <span>
              {showComparison ? t.landing.compareToggleHide : t.landing.compareToggleShow}
            </span>
            {showComparison ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          {showComparison && (
            <div className="mt-5 overflow-x-auto border border-slate-200 rounded-xl bg-white text-left">
              <table className="w-full border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="py-3 px-5 text-xs font-semibold text-slate-500">
                      {t.landing.compareColProvision}
                    </th>
                    {PLANS.map((plan) => (
                      <th
                        key={plan.id}
                        className="py-3 px-5 text-sm font-semibold text-slate-900"
                      >
                        {getPlanName(plan.id)}{' '}
                        <span className="font-mono text-xs text-slate-500 font-normal tabular-nums">
                          ({formatMYR(plan.price)})
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {(
                    [
                      ['executors', t.landing.compareRows.executors],
                      ['guardianship', t.landing.compareRows.guardianship],
                      ['specificBequests', t.landing.compareRows.specificBequests],
                      ['sdnBhdAndTrust', t.landing.compareRows.sdnBhdAndTrust],
                      ['legalReview', t.landing.compareRows.legalReview],
                    ] as const
                  ).map(([key, label]) => (
                    <tr key={key} className="hover:bg-slate-50/60">
                      <td className="py-3 px-5 font-medium text-slate-900">{label}</td>
                      {PLANS.map((p) => (
                        <td key={p.id} className="py-3 px-5 text-slate-600">
                          {t.plans[p.id].limits[key]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Visual 2-Column Concierge How It Works */}
      <section id="how-it-works" className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Still-Life Image */}
            <div className="lg:col-span-5">
              <div className="h-64 sm:h-80 lg:h-full min-h-[300px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200">
                {!deskImgFailed ? (
                  <img
                    src={CONCIERGE_IMAGE}
                    alt="Minimalist navy estate folio and brass pen on walnut advisory desk"
                    referrerPolicy="no-referrer"
                    onError={() => setDeskImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-900 text-amber-400 font-serif text-xl">
                    UNEEDWILL
                  </div>
                )}
              </div>
            </div>

            {/* Right Clean 3-Step Visual Rhythm */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold text-amber-700 mb-2">{t.landing.howEyebrow}</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 mb-8">
                {t.landing.howTitle}
              </h2>

              <div className="divide-y divide-slate-200">
                {t.landing.howSteps.map((step) => (
                  <div key={step.num} className="py-5 first:pt-0 last:pb-0 flex items-start gap-5">
                    <span className="font-mono text-sm font-bold text-amber-600 pt-0.5 shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                      <p className="text-sm text-slate-600 mt-1">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scannable 4-Stat "Why Plan Early" Strip */}
      <section id="why-plan" className="border-t border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-semibold text-amber-700 mb-2">{t.landing.whyEyebrow}</p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-slate-900">
              {t.landing.whyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.landing.whyStats.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
              >
                <p className="text-3xl font-bold font-mono tabular-nums text-slate-900">
                  {item.stat}
                </p>
                <div className="mt-5">
                  <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>{t.landing.footerLeft}</span>
          <span>{t.landing.footerRight}</span>
        </div>
      </footer>
    </main>
  );
}
