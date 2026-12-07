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
      return <Shield className="w-5 h-5 text-amber-600" />;
    case 'rewrites':
      return <RefreshCw className="w-5 h-5 text-slate-700" />;
    case 'vetting':
      return <Clock className="w-5 h-5 text-amber-600" />;
    case 'medical_card':
      return <CreditCard className="w-5 h-5 text-slate-700" />;
    case 'digital_vault':
      return <LockKeyhole className="w-5 h-5 text-amber-600" />;
    case 'planner_call':
      return <PhoneCall className="w-5 h-5 text-slate-700" />;
    case 'charity_pledge':
      return <HeartHandshake className="w-5 h-5 text-amber-600" />;
    default:
      return <ShieldCheck className="w-5 h-5 text-amber-600" />;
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
        className={`flex flex-col justify-between p-5 rounded-2xl border transition-all cursor-pointer text-left ${
          isAdded
            ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
            : 'bg-white text-slate-900 border-slate-200 hover:border-slate-400'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-3.5">
            <div
              className={`p-2.5 rounded-xl shrink-0 ${
                isAdded ? 'bg-slate-800' : 'bg-slate-100'
              }`}
            >
              {getAddOnIcon(addon.id)}
            </div>
            <div className="text-right">
              <p
                className={`text-base font-mono font-bold tabular-nums ${
                  isAdded ? 'text-amber-400' : 'text-slate-900'
                }`}
              >
                {addon.price === 0 ? t.common.complimentary : `+ ${formatMYR(addon.price)}`}
              </p>
              {isRecommended && (
                <p
                  className={`text-[11px] font-medium mt-0.5 ${
                    isAdded ? 'text-amber-300/80' : 'text-amber-700'
                  }`}
                >
                  {t.addonsView.popularTag}
                </p>
              )}
            </div>
          </div>

          <h3 className="text-sm font-bold leading-snug">{loc?.title ?? addon.title}</h3>
          <p
            className={`text-xs mt-1.5 leading-relaxed ${
              isAdded ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            {loc?.shortDesc ?? addon.subtitle}
          </p>
        </div>

        <div className="mt-5 flex justify-end">
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
              isAdded
                ? 'bg-amber-500 text-slate-950'
                : 'bg-slate-100 text-slate-900'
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
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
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
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                {t.addonsView.pageTitle(currentPlanName)}
              </h1>
              <p className="text-sm text-slate-600 mt-1.5">{t.addonsView.pageSubtitle}</p>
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
                    className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold truncate">{label}</span>
                      {active && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                    </div>
                    <p
                      className={`text-sm font-mono font-bold tabular-nums mt-1 ${
                        active ? 'text-amber-400' : 'text-slate-900'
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
          <section className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-amber-900">
                {t.addonsView.comboLabel} · {t.addonsView.comboTitle(recommendedComboIds.length)}
              </p>
              <p className="text-xs text-slate-700 mt-0.5 truncate">
                {recommendedComboIds
                  .map((id) => t.addonsCatalog[id]?.title)
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onApplyPresetBundle(recommendedComboIds)}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isComboFullyAdded ? t.addonsView.comboApplied : t.addonsView.comboApplyCta}
            </button>
          </section>

          {/* Add-On Group 1 */}
          <section className="space-y-3.5">
            <h2 className="text-base font-bold text-slate-900">{t.addonsView.group1Title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {protectionAddOns.map(renderAddOnCard)}
            </div>
          </section>

          {/* Add-On Group 2 */}
          <section className="space-y-3.5">
            <h2 className="text-base font-bold text-slate-900">{t.addonsView.group2Title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {vaultConciergeAddOns.map(renderAddOnCard)}
            </div>
          </section>
        </div>

        {/* Sticky Order Tray */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-slate-900 text-white rounded-2xl p-6 space-y-5">
          <div className="pb-4 border-b border-slate-800">
            <p className="text-xs font-medium text-amber-400">{t.addonsView.trayEyebrow}</p>
            <h2 className="text-lg font-bold mt-0.5">{currentPlanName}</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isIslamic
                ? t.addonsView.trackLabelIslamic
                : t.addonsView.trackLabelConventional}
            </p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-white">{currentPlanName}</p>
                <p className="text-xs text-slate-400">{t.addonsView.baseDraftingNote}</p>
              </div>
              <span className="font-mono font-semibold tabular-nums text-white whitespace-nowrap">
                {formatMYR(currentPlan.price)}
              </span>
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2.5">
              <p className="text-xs font-semibold text-slate-400">
                {t.addonsView.selectedAddOnsHeading(selectedAddOnObjs.length)}
              </p>

              {selectedAddOnObjs.length === 0 ? (
                <p className="text-xs text-slate-500">{t.addonsView.noAddOnsNote}</p>
              ) : (
                selectedAddOnObjs.map((addon) => {
                  const loc = t.addonsCatalog[addon.id];
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-2 text-xs text-slate-200"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleAddOn(addon.id)}
                          aria-label={`Remove ${loc?.title ?? addon.title}`}
                          className="text-slate-500 hover:text-red-400 shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <span className="truncate">{loc?.title ?? addon.title}</span>
                      </div>
                      <span className="font-mono tabular-nums text-amber-300 whitespace-nowrap shrink-0">
                        {addon.price === 0 ? t.common.free : `+ ${formatMYR(addon.price)}`}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700 flex items-baseline justify-between">
            <p className="text-xs text-slate-400">{t.addonsView.totalLabel}</p>
            <p className="text-3xl font-bold font-mono tabular-nums text-amber-400">
              {formatMYR(bundleTotal)}
            </p>
          </div>

          <button
            type="button"
            onClick={onContinueToCheckout}
            className="w-full py-3.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>{t.addonsView.continueCta}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-xs text-slate-400 text-center">{t.addonsView.reassurance}</p>
        </aside>
      </div>
    </div>
  );
}
