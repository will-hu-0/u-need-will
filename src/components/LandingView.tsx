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

// Splits after the first comma (Latin or CJK) so the second clause can take the accent style.
function splitHeroTitle(title: string): [string, string] {
  const match = title.match(/^(.+?[,，])\s*(.+)$/);
  return match ? [match[1], match[2]] : [title, ''];
}

export function LandingView({
  track,
  recommendedPlan,
  selectedPlan,
  onChangeTrack,
  onSelectPlan,
  onOpenQuiz,
}: LandingViewProps) {
  const { locale, t } = useLocale();
  const [showComparison, setShowComparison] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [deskImgFailed, setDeskImgFailed] = useState(false);

  const isIslamic = track === 'islamic';
  const [heroLead, heroAccent] = splitHeroTitle(t.landing.heroTitle);
  // Synthetic italics distort CJK glyphs, so Chinese keeps upright text.
  const accentItalic = locale.startsWith('zh') ? '' : 'italic';

  const getPlanName = (planId: PlanId) => {
    const lp = t.plans[planId];
    return isIslamic ? lp.islamicName : lp.name;
  };

  return (
    <main className="bg-canvas">
      {/* 2-Column Editorial Hero */}
      <section className="bg-gradient-to-b from-white to-mist border-b border-line">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand mb-4">
                {t.landing.heroEyebrow}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-ink mb-5">
                {heroLead}
                {heroAccent && (
                  <span className={`block text-brand-accent ${accentItalic}`}>{heroAccent}</span>
                )}
              </h1>
              <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-lg mb-8">
                {t.landing.heroSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#plans"
                  className="inline-flex items-center gap-2 px-6 py-3 font-display text-sm font-semibold text-white bg-cta rounded-full hover:bg-cta-hover transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.landing.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenQuiz}
                  className="inline-flex items-center gap-2 px-5 py-3 font-display text-sm font-semibold text-deep bg-white border-[1.5px] border-deep rounded-full hover:bg-brand-soft transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 text-brand" />
                  <span>{t.landing.heroSecondaryCta}</span>
                </button>
              </div>
            </div>

            {/* Right Editorial Lifestyle Image */}
            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-[28px] overflow-hidden bg-mist shadow-[0_24px_48px_rgba(90,109,132,0.28)]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_IMAGE}
                    alt="Malaysian family relaxing in sunlit Kuala Lumpur home"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-brand-soft to-mist">
                    <ShieldCheck className="w-10 h-10 text-brand mb-3" />
                    <p className="font-display text-xl font-bold text-ink">UNEEDWILL</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-Column Full-Width Trust Stat Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {t.landing.heroStats.map((item) => (
              <div key={item.label} className="bg-white rounded-2xl px-5 py-4">
                <p className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-brand">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-ink-soft mt-1">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Package Selection */}
      <section id="plans" className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-22">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
              {t.landing.plansTitle}
            </h2>
            <p className="text-ink-soft mt-2 text-sm sm:text-base">{t.landing.plansSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="tablist"
              aria-label="Estate Planning Track"
              className="inline-flex items-center p-1 rounded-full bg-mist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isIslamic}
                onClick={() => onChangeTrack('conventional')}
                className={`px-4 py-2 font-display text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  !isIslamic ? 'bg-deep text-white' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {t.landing.trackConventional}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isIslamic}
                onClick={() => onChangeTrack('islamic')}
                className={`px-4 py-2 font-display text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap cursor-pointer ${
                  isIslamic ? 'bg-deep text-white' : 'text-ink-soft hover:text-ink'
                }`}
              >
                {t.landing.trackIslamic}
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenQuiz}
              className="text-xs sm:text-sm font-semibold text-brand hover:text-brand-hover transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.landing.quizInlineLink}
            </button>
          </div>
        </div>

        {recommendedPlan && (
          <div className="mb-8 px-5 py-3.5 rounded-2xl bg-brand-soft border border-brand-line flex items-center justify-between gap-4">
            <p className="text-sm font-semibold text-ink">
              {t.landing.diagnosticBanner(getPlanName(recommendedPlan))}
            </p>
            <button
              type="button"
              onClick={() => onSelectPlan(recommendedPlan)}
              className="text-sm font-semibold text-brand hover:text-brand-hover whitespace-nowrap cursor-pointer"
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
                className={`flex flex-col rounded-3xl bg-white p-7 sm:p-8 transition-all ${
                  isRecommended || isPopular
                    ? 'border-2 border-brand shadow-[0_18px_40px_color-mix(in_srgb,var(--color-brand)_14%,transparent)]'
                    : 'border border-line hover:border-line-strong'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">{displayName}</h3>
                    <p className="text-xs text-muted mt-0.5">{lp.audience}</p>
                  </div>
                  {isRecommended ? (
                    <span className="px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wide rounded-full bg-brand-soft text-brand border border-brand-line whitespace-nowrap shrink-0">
                      {t.common.recommended}
                    </span>
                  ) : lp.badge ? (
                    <span className="px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wide rounded-full bg-brand text-white whitespace-nowrap shrink-0">
                      {lp.badge}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-baseline gap-2 py-5 mb-6 border-b border-line">
                  <span className="font-display text-4xl font-bold tracking-tight text-brand tabular-nums">
                    {formatMYR(plan.price)}
                  </span>
                  <span className="text-xs text-muted">{t.common.oneTime}</span>
                </div>

                <ul className="space-y-3.5 mb-8 flex-1">
                  {displayFeatures.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  className={`w-full py-3.5 px-4 rounded-full font-display text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap ${
                    isPopular || isRecommended || isSelected
                      ? 'bg-cta text-white hover:bg-cta-hover'
                      : 'bg-white text-deep border-[1.5px] border-deep hover:bg-brand-soft'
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
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-ink-soft hover:text-ink transition-colors cursor-pointer"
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
            <div className="mt-5 overflow-x-auto border border-line rounded-2xl bg-white text-left">
              <table className="w-full border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-canvas border-b border-line">
                    <th className="py-3 px-5 text-xs font-semibold text-muted">
                      {t.landing.compareColProvision}
                    </th>
                    {PLANS.map((plan) => (
                      <th
                        key={plan.id}
                        className="py-3 px-5 font-display text-sm font-semibold text-ink"
                      >
                        {getPlanName(plan.id)}{' '}
                        <span className="text-xs text-brand font-semibold tabular-nums">
                          ({formatMYR(plan.price)})
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {(
                    [
                      ['executors', t.landing.compareRows.executors],
                      ['guardianship', t.landing.compareRows.guardianship],
                      ['specificBequests', t.landing.compareRows.specificBequests],
                      ['sdnBhdAndTrust', t.landing.compareRows.sdnBhdAndTrust],
                      ['legalReview', t.landing.compareRows.legalReview],
                    ] as const
                  ).map(([key, label]) => (
                    <tr key={key} className="hover:bg-canvas/60">
                      <td className="py-3 px-5 font-medium text-ink">{label}</td>
                      {PLANS.map((p) => (
                        <td key={p.id} className="py-3 px-5 text-ink-soft">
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
      <section id="how-it-works" className="border-t border-line bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Still-Life Image */}
            <div className="lg:col-span-5">
              <div className="h-64 sm:h-80 lg:h-full min-h-[300px] rounded-[28px] overflow-hidden bg-mist">
                {!deskImgFailed ? (
                  <img
                    src={CONCIERGE_IMAGE}
                    alt="Minimalist navy estate folio and brass pen on walnut advisory desk"
                    referrerPolicy="no-referrer"
                    onError={() => setDeskImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-soft to-mist text-ink font-display font-bold text-xl">
                    UNEEDWILL
                  </div>
                )}
              </div>
            </div>

            {/* Right Clean 3-Step Visual Rhythm */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand mb-2">
                {t.landing.howEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink mb-8">
                {t.landing.howTitle}
              </h2>

              <div className="divide-y divide-line">
                {t.landing.howSteps.map((step) => (
                  <div key={step.num} className="py-5 first:pt-0 last:pb-0 flex items-start gap-5">
                    <span className="font-display text-lg font-extrabold italic text-brand-accent tabular-nums shrink-0">
                      {step.num}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink">{step.title}</h3>
                      <p className="text-sm text-ink-soft mt-1">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scannable 4-Stat "Why Plan Early" Strip */}
      <section
        id="why-plan"
        className="border-t border-line bg-gradient-to-b from-white to-mist"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand mb-2">
              {t.landing.whyEyebrow}
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              {t.landing.whyTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.landing.whyStats.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-line rounded-3xl p-6 flex flex-col justify-between"
              >
                <p className="font-display text-3xl font-bold tabular-nums text-brand">
                  {item.stat}
                </p>
                <div className="mt-5">
                  <h3 className="font-display text-sm font-bold text-ink">{item.title}</h3>
                  <p className="text-xs text-ink-soft mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
