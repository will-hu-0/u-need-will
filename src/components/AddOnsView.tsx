import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  HeartHandshake,
  LockKeyhole,
  PhoneCall,
  Plus,
  RefreshCw,
  Shield,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { ADD_ONS, PLANS, formatMYR } from '../data/malaysianDefaults';
import { useLocale } from '../i18n/LocaleContext';
import type { AddOnDefinition, OrderState, PlanId } from '../types/will';

interface AddOnsViewProps {
  order: OrderState;
  onSelectPlan: (planId: PlanId) => void;
  onToggleAddOn: (addOnId: string) => void;
  onApplyPresetBundle: (addOnIds: string[]) => void;
  onBackToPlans: () => void;
  onContinueToCheckout: () => void;
}

function getAddOnIcon(id: string) {
  switch (id) {
    case 'custody':
      return <Shield className="w-5 h-5 text-brand" />;
    case 'rewrites':
      return <RefreshCw className="w-5 h-5 text-ink" />;
    case 'vetting':
      return <Clock className="w-5 h-5 text-brand" />;
    case 'medical_card':
      return <CreditCard className="w-5 h-5 text-ink" />;
    case 'digital_vault':
      return <LockKeyhole className="w-5 h-5 text-brand" />;
    case 'planner_call':
      return <PhoneCall className="w-5 h-5 text-ink" />;
    case 'charity_pledge':
      return <HeartHandshake className="w-5 h-5 text-brand" />;
    default:
      return <ShieldCheck className="w-5 h-5 text-brand" />;
  }
}

export function AddOnsView({
  order,
  onSelectPlan,
  onToggleAddOn,
  onApplyPresetBundle,
  onBackToPlans,
  onContinueToCheckout,
}: AddOnsViewProps) {
  const { t } = useLocale();
  const isIslamic = order.track === 'islamic';
  const currentPlan = PLANS.find((p) => p.id === order.selectedPlan) ?? PLANS[1];
  const currentLocalizedPlan = t.plans[currentPlan.id];
  const currentPlanName = isIslamic
    ? currentLocalizedPlan.islamicName
    : currentLocalizedPlan.name;

  const protectionAddOns = ADD_ONS.filter((a) => a.category === 'protection');
  const vaultConciergeAddOns = ADD_ONS.filter((a) => a.category === 'vault_concierge');

  const selectedAddOnObjs = ADD_ONS.filter((a) => order.selectedAddOns.includes(a.id));
  const addOnsTotal = selectedAddOnObjs.reduce((sum, item) => sum + item.price, 0);
  const bundleTotal = currentPlan.price + addOnsTotal;

  const recommendedComboIds =
    order.selectedPlan === 'basic'
      ? ['rewrites', 'digital_vault', 'medical_card']
      : order.selectedPlan === 'advanced'
        ? ['custody', 'rewrites', 'digital_vault']
        : ['custody', 'vetting', 'digital_vault'];

  const isComboFullyAdded = recommendedComboIds.every((id) =>
    order.selectedAddOns.includes(id)
  );

  const renderAddOnCard = (addon: AddOnDefinition) => {
    const isAdded = order.selectedAddOns.includes(addon.id);
    const isRecommended = currentPlan.recommendedAddOnIds.includes(addon.id);
    const loc = t.addonsCatalog[addon.id];

    return (
      <div
        key={addon.id}
        onClick={() => onToggleAddOn(addon.id)}
        role="button"
        tabIndex={0}
        aria-pressed={isAdded}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleAddOn(addon.id);
          }
        }}
        className={`flex flex-col justify-between p-5 rounded-3xl border transition-all cursor-pointer text-left text-ink ${
          isAdded
            ? 'bg-brand-soft border-brand ring-1 ring-brand'
            : 'bg-white border-line hover:border-line-strong'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-3.5">
            <div
              className={`p-2.5 rounded-2xl shrink-0 ${isAdded ? 'bg-white' : 'bg-canvas'}`}
            >
              {getAddOnIcon(addon.id)}
            </div>
            <div className="text-right">
              <p
                className="font-display text-base font-bold tabular-nums text-brand"
              >
                {addon.price === 0 ? t.common.complimentary : `+ ${formatMYR(addon.price)}`}
              </p>
              {isRecommended && (
                <p
                  className="text-[11px] font-semibold mt-0.5 text-brand-hover"
                >
                  {t.addonsView.popularTag}
                </p>
              )}
            </div>
          </div>

          <h3 className="font-display text-sm font-bold leading-snug">{loc?.title ?? addon.title}</h3>
          <p
            className="text-xs mt-1.5 leading-relaxed text-ink-soft"
          >
            {loc?.shortDesc ?? addon.subtitle}
          </p>
        </div>

        <div className="mt-5 flex justify-end">
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-display text-xs font-semibold transition-colors whitespace-nowrap ${
              isAdded ? 'bg-brand text-white' : 'bg-white text-deep border border-deep'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>{t.addonsView.addedBadge}</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                <span>{t.addonsView.addToPlan}</span>
              </>
            )}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="mb-6">
        <button
          type="button"
          onClick={onBackToPlans}
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.addonsView.backToPlans}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          {/* Header + Clean Base Plan Switcher */}
          <section className="space-y-5">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
                {t.addonsView.pageTitle(currentPlanName)}
              </h1>
              <p className="text-sm text-ink-soft mt-1.5">{t.addonsView.pageSubtitle}</p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {PLANS.map((plan) => {
                const active = plan.id === order.selectedPlan;
                const lp = t.plans[plan.id];
                const label = isIslamic ? lp.islamicName : lp.name;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`p-3.5 rounded-2xl border text-left text-ink transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-soft border-brand ring-1 ring-brand'
                        : 'bg-white border-line hover:border-line-strong'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-xs font-bold truncate">{label}</span>
                      {active && <Check className="w-3.5 h-3.5 text-brand shrink-0" />}
                    </div>
                    <p
                      className={`font-display text-sm font-bold tabular-nums mt-1 ${
                        active ? 'text-brand' : 'text-ink'
                      }`}
                    >
                      {formatMYR(plan.price)}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Compact 1-Click Combo Strip */}
          <section className="bg-brand-soft border border-brand-line rounded-3xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-bold text-brand-hover">
                {t.addonsView.comboLabel} · {t.addonsView.comboTitle(recommendedComboIds.length)}
              </p>
              <p className="text-xs text-ink-soft mt-0.5 truncate">
                {recommendedComboIds
                  .map((id) => t.addonsCatalog[id]?.title)
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onApplyPresetBundle(recommendedComboIds)}
              className="px-4 py-2 rounded-full font-display text-xs font-semibold bg-cta text-white hover:bg-cta-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isComboFullyAdded ? t.addonsView.comboApplied : t.addonsView.comboApplyCta}
            </button>
          </section>

          {/* Add-On Group 1 */}
          <section className="space-y-3.5">
            <h2 className="font-display text-base font-bold text-ink">{t.addonsView.group1Title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {protectionAddOns.map(renderAddOnCard)}
            </div>
          </section>

          {/* Add-On Group 2 */}
          <section className="space-y-3.5">
            <h2 className="font-display text-base font-bold text-ink">{t.addonsView.group2Title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vaultConciergeAddOns.map(renderAddOnCard)}
            </div>
          </section>
        </div>

        {/* Sticky Order Tray */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-line rounded-3xl overflow-hidden p-6 space-y-5">
          <div className="-mx-6 -mt-6 px-6 pt-6 pb-5 bg-brand-soft">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">
              {t.addonsView.trayEyebrow}
            </p>
            <h2 className="font-display text-xl font-bold text-ink mt-0.5">{currentPlanName}</h2>
            <p className="text-xs text-ink-soft mt-0.5">
              {isIslamic
                ? t.addonsView.trackLabelIslamic
                : t.addonsView.trackLabelConventional}
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">{currentPlanName}</p>
                <p className="text-xs text-muted">{t.addonsView.baseDraftingNote}</p>
              </div>
              <span className="font-display font-semibold tabular-nums text-ink whitespace-nowrap">
                {formatMYR(currentPlan.price)}
              </span>
            </div>

            <div className="pt-3 border-t border-dashed border-line space-y-2.5">
              <p className="text-xs font-semibold text-muted">
                {t.addonsView.selectedAddOnsHeading(selectedAddOnObjs.length)}
              </p>

              {selectedAddOnObjs.length === 0 ? (
                <p className="text-xs text-muted">{t.addonsView.noAddOnsNote}</p>
              ) : (
                selectedAddOnObjs.map((addon) => {
                  const loc = t.addonsCatalog[addon.id];
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-2 text-xs text-ink-soft"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleAddOn(addon.id)}
                          aria-label={`Remove ${loc?.title ?? addon.title}`}
                          className="text-muted hover:text-brand shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <span className="truncate">{loc?.title ?? addon.title}</span>
                      </div>
                      <span className="tabular-nums text-ink whitespace-nowrap shrink-0">
                        {addon.price === 0 ? t.common.free : `+ ${formatMYR(addon.price)}`}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-line flex items-baseline justify-between">
            <p className="text-xs text-ink-soft">{t.addonsView.totalLabel}</p>
            <p className="font-display text-3xl font-bold tabular-nums text-brand">
              {formatMYR(bundleTotal)}
            </p>
          </div>

          <button
            type="button"
            onClick={onContinueToCheckout}
            className="w-full py-3.5 px-5 rounded-full bg-cta hover:bg-cta-hover text-white font-display font-semibold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t.addonsView.continueCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-xs text-muted text-center">{t.addonsView.reassurance}</p>
        </aside>
      </div>
    </div>
  );
}
