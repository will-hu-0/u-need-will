import { useState } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Download,
  LockKeyhole,
  MessageCircle,
  Printer,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { ADD_ONS, PLANS, TIME_SLOTS, formatMYR } from '../data/malaysianDefaults';
import { useLocale } from '../i18n/LocaleContext';
import type { OrderState } from '../types/will';

interface CompletionViewProps {
  order: OrderState;
  onCustomizeAgain: () => void;
  onStartNew: () => void;
}

export function CompletionView({
  order,
  onCustomizeAgain,
  onStartNew,
}: CompletionViewProps) {
  const { t } = useLocale();
  const [checkedSteps, setCheckedSteps] = useState<string[]>(['prep-docs']);
  const [witnessAgeOk, setWitnessAgeOk] = useState<boolean>(true);
  const [witnessNotBeneficiary, setWitnessNotBeneficiary] = useState<boolean>(true);
  const [witnessNotSpouse, setWitnessNotSpouse] = useState<boolean>(true);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const isIslamic = order.track === 'islamic';
  const plan = PLANS.find((p) => p.id === order.selectedPlan) ?? PLANS[1];
  const lp = t.plans[plan.id];
  const planName = isIslamic ? lp.islamicName : lp.name;
  const activeAddOns = ADD_ONS.filter((a) => order.selectedAddOns.includes(a.id));
  const totalPaid = plan.price + activeAddOns.reduce((sum, a) => sum + a.price, 0);
  const hasDigitalVault = order.selectedAddOns.includes('digital_vault');
  const isWitnessEligible = witnessAgeOk && witnessNotBeneficiary && witnessNotSpouse;

  const channelLabel = t.checkout.channels[order.contact.preferredChannel].label;
  const slotIdx = Math.max(
    0,
    TIME_SLOTS.findIndex((s) => s === order.contact.preferredTimeSlot)
  );
  const localizedTimeSlot = t.timeSlots[slotIdx] ?? order.contact.preferredTimeSlot;

  const toggleStep = (id: string) => {
    setCheckedSteps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handlePrintGuidePDF = () => {
    setDownloadNotice(t.confirmation.printNotice);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleDownloadBrief = () => {
    const safeName = (order.contact.fullName.trim() || 'Client').replace(/[^a-zA-Z0-9]+/g, '_');
    const fileName = `UNEEDWILL_Kit_${safeName}.html`;
    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>UNEEDWILL - ${order.orderRef}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0f172a; max-width: 720px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
  h1 { font-size: 20px; border-bottom: 2px solid #0f172a; padding-bottom: 10px; }
  h2 { font-size: 14px; margin-top: 24px; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13px; }
  th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; }
  th { background: #f8fafc; }
  .stamp { margin-top: 24px; padding: 12px; border: 1px solid #d97706; background: #fffbeb; font-size: 12px; }
</style>
</head>
<body>
  <h1>UNEEDWILL — ${t.confirmation.heroTitle}</h1>
  <p><strong>Ref:</strong> ${order.orderRef} · <strong>${order.contact.fullName}</strong> (${order.contact.phone})<br/>
  ${t.confirmation.specialistChannel}: ${channelLabel} · ${localizedTimeSlot}</p>
  <h2>${t.confirmation.purchasedTitle}</h2>
  <table>
    <tbody>
      <tr><td>${planName}</td><td>${formatMYR(plan.price)}</td></tr>
      ${activeAddOns
        .map(
          (a) =>
            `<tr><td>${t.addonsCatalog[a.id]?.title ?? a.title}</td><td>${
              a.price === 0 ? t.common.complimentary : formatMYR(a.price)
            }</td></tr>`
        )
        .join('')}
      <tr><th>${t.confirmation.totalPaidLabel}</th><th>${formatMYR(totalPaid)}</th></tr>
    </tbody>
  </table>
  <h2>${t.confirmation.checklistTitle}</h2>
  <ol>${t.confirmation.checklistSteps.map((s) => `<li><strong>${s.title}</strong> — ${s.desc}</li>`).join('')}</ol>
  <div class="stamp"><strong>${t.confirmation.stampTitle}:</strong> ${t.confirmation.stampFirm} · ${t.confirmation.stampSub}</div>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadNotice(t.confirmation.savedHtmlNotice(fileName));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 space-y-7">
      {/* Confirmation Banner */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-medium text-amber-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {t.confirmation.orderConfirmedMeta(order.orderRef, formatMYR(totalPaid))}
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              {t.confirmation.heroTitle}
            </h1>
            <p className="text-sm text-slate-300">
              {t.confirmation.heroBody(order.contact.fullName, channelLabel, order.contact.phone)}
            </p>
          </div>

          <div className="shrink-0 p-4 rounded-xl bg-slate-800/90 border border-amber-500/40 max-w-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/15 text-amber-400 shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-mono font-semibold text-amber-400 tracking-wide">
                  {t.confirmation.stampTitle}
                </p>
                <p className="text-xs font-semibold text-white">{t.confirmation.stampFirm}</p>
                <p className="text-[11px] text-slate-400">{t.confirmation.stampSub}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="no-print mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handlePrintGuidePDF}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-slate-950 bg-amber-500 hover:bg-amber-400 rounded-xl transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{t.confirmation.downloadPdfCta}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadBrief}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>{t.confirmation.saveHtmlCta}</span>
          </button>
          <button
            type="button"
            onClick={onCustomizeAgain}
            className="px-3 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            {t.confirmation.modifyAddOnsCta}
          </button>
          <button
            type="button"
            onClick={onStartNew}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.confirmation.backHomeCta}</span>
          </button>
        </div>

        {downloadNotice && (
          <p className="no-print mt-3 text-xs text-amber-300 font-medium">{downloadNotice}</p>
        )}
      </section>

      {/* Compact 4-Step Visual Progress Strip */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-sm font-bold text-slate-900 mb-4">{t.confirmation.timelineTitle}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {t.confirmation.timeline.map((item, idx) => (
            <div key={item.step} className="flex items-start gap-3">
              <span
                className={`w-7 h-7 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                  idx === 0 ? 'bg-slate-900 text-amber-400' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {idx === 0 ? <Check className="w-3.5 h-3.5" /> : item.step}
              </span>
              <div>
                <p className="text-xs font-bold text-slate-900">{item.title}</p>
                <p className="text-[11px] text-amber-700 mt-0.5">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Left: Compact Signing Checklist */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-bold text-slate-900">
              {t.confirmation.checklistTitle}
            </h2>
            <span className="no-print text-xs font-mono font-semibold tabular-nums text-slate-500">
              {t.confirmation.checklistProgress(
                checkedSteps.length,
                t.confirmation.checklistSteps.length
              )}
            </span>
          </div>

          <div className="space-y-2.5">
            {t.confirmation.checklistSteps.map((step, index) => {
              const checked = checkedSteps.includes(step.id);
              return (
                <div
                  key={step.id}
                  onClick={() => toggleStep(step.id)}
                  role="checkbox"
                  aria-checked={checked}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleStep(step.id);
                    }
                  }}
                  className={`p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 ${
                    checked
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-white border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                      checked
                        ? 'bg-slate-900 border-slate-900 text-amber-400'
                        : 'bg-white border-slate-300'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        checked ? 'text-slate-400 line-through' : 'text-slate-900'
                      }`}
                    >
                      {index + 1}. {step.title}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right: Specialist + Vault + Witness Check */}
        <div className="lg:col-span-5 space-y-5">
          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-slate-900 text-amber-400 shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold text-amber-700">
                  {t.confirmation.specialistEyebrow}
                </p>
                <h3 className="text-sm font-bold text-slate-900">Rachelle Ng, RFP</h3>
                <p className="text-xs text-slate-500">{t.confirmation.specialistRole}</p>
              </div>
            </div>
            <div className="pt-2.5 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5 text-amber-600" />
                <strong>{channelLabel}</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-600" />
                <span>{localizedTimeSlot}</span>
              </span>
            </div>
          </section>

          {hasDigitalVault && (
            <section className="bg-slate-900 text-white rounded-2xl p-5 space-y-1.5">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
                <LockKeyhole className="w-4 h-4" />
                <span>{t.confirmation.vaultEyebrow}</span>
              </div>
              <p className="text-xs text-slate-300">{t.confirmation.vaultBody}</p>
            </section>
          )}

          <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2.5">
            <h3 className="text-xs font-bold text-slate-500">{t.confirmation.purchasedTitle}</h3>
            <div className="divide-y divide-slate-100 text-xs">
              <div className="py-2 flex items-center justify-between">
                <span className="font-semibold text-slate-900">{planName}</span>
                <span className="font-mono tabular-nums">{formatMYR(plan.price)}</span>
              </div>
              {activeAddOns.map((addon) => (
                <div key={addon.id} className="py-2 flex items-center justify-between gap-2">
                  <span className="text-slate-600 truncate">
                    {t.addonsCatalog[addon.id]?.title ?? addon.title}
                  </span>
                  <span className="font-mono tabular-nums text-amber-700 shrink-0">
                    {addon.price === 0 ? t.common.free : `+ ${formatMYR(addon.price)}`}
                  </span>
                </div>
              ))}
              <div className="pt-2.5 flex items-center justify-between font-bold text-sm text-slate-900">
                <span>{t.confirmation.totalPaidLabel}</span>
                <span className="font-mono tabular-nums">{formatMYR(totalPaid)}</span>
              </div>
            </div>
          </section>

          <section className="no-print bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">{t.confirmation.verifierTitle}</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={witnessAgeOk}
                  onChange={(e) => setWitnessAgeOk(e.target.checked)}
                  className="w-4 h-4 accent-slate-900 rounded"
                />
                <span>{t.confirmation.checkAge}</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={witnessNotBeneficiary}
                  onChange={(e) => setWitnessNotBeneficiary(e.target.checked)}
                  className="w-4 h-4 accent-slate-900 rounded"
                />
                <span>{t.confirmation.checkNotBen}</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={witnessNotSpouse}
                  onChange={(e) => setWitnessNotSpouse(e.target.checked)}
                  className="w-4 h-4 accent-slate-900 rounded"
                />
                <span>{t.confirmation.checkNotSpouse}</span>
              </label>
            </div>

            {isWitnessEligible ? (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs font-medium text-emerald-900">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{t.confirmation.witnessOk}</span>
              </div>
            ) : (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-center gap-2 text-xs font-medium text-red-900">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
                <span>{t.confirmation.witnessFail}</span>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
