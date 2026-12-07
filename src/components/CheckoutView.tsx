import { useState } from 'react';
import {
  ArrowLeft,
  Building,
  Check,
  CreditCard,
  Loader2,
  Lock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Video,
} from 'lucide-react';
import {
  ADD_ONS,
  FPX_BANKS,
  MALAYSIAN_STATES,
  PLANS,
  TIME_SLOTS,
  formatMYR,
} from '../data/malaysianDefaults';
import { useLocale } from '../i18n/LocaleContext';
import type { ConsultationChannel, OrderState } from '../types/will';

interface CheckoutViewProps {
  order: OrderState;
  onUpdateOrder: (updater: (prev: OrderState) => OrderState) => void;
  onBackToAddOns: () => void;
  onCompleteOrder: () => void;
}

const CHANNEL_IDS: ConsultationChannel[] = ['whatsapp', 'video', 'phone'];

export function CheckoutView({
  order,
  onUpdateOrder,
  onBackToAddOns,
  onCompleteOrder,
}: CheckoutViewProps) {
  const { t } = useLocale();
  const [isProcessing, setIsProcessing] = useState(false);

  const isIslamic = order.track === 'islamic';
  const plan = PLANS.find((p) => p.id === order.selectedPlan) ?? PLANS[1];
  const lp = t.plans[plan.id];
  const planName = isIslamic ? lp.islamicName : lp.name;
  const activeAddOns = ADD_ONS.filter((a) => order.selectedAddOns.includes(a.id));
  const addOnsTotal = activeAddOns.reduce((sum, a) => sum + a.price, 0);
  const grandTotal = plan.price + addOnsTotal;

  const selectedSlotIndex = Math.max(
    0,
    TIME_SLOTS.findIndex((s) => s === order.contact.preferredTimeSlot)
  );

  const isContactValid =
    order.contact.fullName.trim().length > 1 &&
    order.contact.phone.trim().length > 6 &&
    order.contact.email.trim().includes('@');

  const handleSimulatedPay = () => {
    if (!isContactValid) return;
    setIsProcessing(true);
    window.setTimeout(() => {
      setIsProcessing(false);
      onCompleteOrder();
    }, 750);
  };

  const renderChannelIcon = (id: ConsultationChannel) => {
    switch (id) {
      case 'whatsapp':
        return <MessageCircle className="w-4 h-4 text-amber-600 shrink-0" />;
      case 'video':
        return <Video className="w-4 h-4 text-slate-700 shrink-0" />;
      case 'phone':
        return <Phone className="w-4 h-4 text-slate-700 shrink-0" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToAddOns}
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.checkout.backToAddOns}</span>
        </button>
        <span className="text-xs font-mono text-slate-400">{order.orderRef}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Contact Details */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
            <div>
              <h1 className="font-serif text-2xl font-semibold text-slate-900">
                {t.checkout.contactTitle}
              </h1>
              <p className="text-sm text-slate-500 mt-1">{t.checkout.contactSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.checkout.labelFullName}
                </label>
                <input
                  type="text"
                  value={order.contact.fullName}
                  onChange={(e) =>
                    onUpdateOrder((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, fullName: e.target.value },
                    }))
                  }
                  placeholder={t.checkout.placeholderFullName}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.checkout.labelPhone}
                </label>
                <input
                  type="tel"
                  value={order.contact.phone}
                  onChange={(e) =>
                    onUpdateOrder((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, phone: e.target.value },
                    }))
                  }
                  placeholder="+60 12-384 9102"
                  className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.checkout.labelEmail}
                </label>
                <input
                  type="email"
                  value={order.contact.email}
                  onChange={(e) =>
                    onUpdateOrder((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, email: e.target.value },
                    }))
                  }
                  placeholder="name@domain.com.my"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:border-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.checkout.labelState}
                </label>
                <select
                  value={order.contact.state}
                  onChange={(e) =>
                    onUpdateOrder((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, state: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900"
                >
                  {MALAYSIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.checkout.labelTimeSlot}
                </label>
                <select
                  value={TIME_SLOTS[selectedSlotIndex]}
                  onChange={(e) =>
                    onUpdateOrder((prev) => ({
                      ...prev,
                      contact: { ...prev.contact, preferredTimeSlot: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900"
                >
                  {TIME_SLOTS.map((slotKey, idx) => (
                    <option key={slotKey} value={slotKey}>
                      {t.timeSlots[idx] ?? slotKey}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                {t.checkout.labelChannel}
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {CHANNEL_IDS.map((chId) => {
                  const active = order.contact.preferredChannel === chId;
                  const chCopy = t.checkout.channels[chId];
                  return (
                    <button
                      key={chId}
                      type="button"
                      onClick={() =>
                        onUpdateOrder((prev) => ({
                          ...prev,
                          contact: { ...prev.contact, preferredChannel: chId },
                        }))
                      }
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                          : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {renderChannelIcon(chId)}
                        <span className="text-xs font-semibold text-slate-900 truncate">
                          {chCopy.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 hidden sm:block">
                        {chCopy.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {t.checkout.labelQuickNotes}
              </label>
              <input
                type="text"
                value={order.contact.quickNotes}
                onChange={(e) =>
                  onUpdateOrder((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, quickNotes: e.target.value },
                  }))
                }
                placeholder={t.checkout.placeholderQuickNotes}
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 text-slate-900"
              />
            </div>
          </section>

          {/* Payment */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-4">
            <h2 className="font-serif text-xl font-semibold text-slate-900">
              {t.checkout.paymentTitle}
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  onUpdateOrder((prev) => ({
                    ...prev,
                    payment: { ...prev.payment, method: 'fpx' },
                  }))
                }
                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                  order.payment.method === 'fpx'
                    ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <Building className="w-4 h-4 text-slate-900 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {t.checkout.methodFpxTitle}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">{t.checkout.methodFpxSub}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdateOrder((prev) => ({
                    ...prev,
                    payment: { ...prev.payment, method: 'card' },
                  }))
                }
                className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                  order.payment.method === 'card'
                    ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <CreditCard className="w-4 h-4 text-slate-900 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {t.checkout.methodCardTitle}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">{t.checkout.methodCardSub}</p>
                </div>
              </button>
            </div>

            {order.payment.method === 'fpx' ? (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {t.checkout.labelFpxBank}
                </label>
                <select
                  value={order.payment.fpxBank}
                  onChange={(e) =>
                    onUpdateOrder((prev) => ({
                      ...prev,
                      payment: { ...prev.payment, fpxBank: e.target.value },
                    }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900"
                >
                  {FPX_BANKS.map((bank) => (
                    <option key={bank} value={bank}>
                      {bank}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3.5">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.checkout.labelCardHolder}
                  </label>
                  <input
                    type="text"
                    value={order.payment.cardHolder}
                    onChange={(e) =>
                      onUpdateOrder((prev) => ({
                        ...prev,
                        payment: { ...prev.payment, cardHolder: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 text-slate-900"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.checkout.labelCardNumber}
                  </label>
                  <input
                    type="text"
                    value={order.payment.cardNumber}
                    onChange={(e) =>
                      onUpdateOrder((prev) => ({
                        ...prev,
                        payment: { ...prev.payment, cardNumber: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-xl border border-slate-300 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.checkout.labelExpiry}
                  </label>
                  <input
                    type="text"
                    value={order.payment.cardExpiry}
                    onChange={(e) =>
                      onUpdateOrder((prev) => ({
                        ...prev,
                        payment: { ...prev.payment, cardExpiry: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-xl border border-slate-300 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {t.checkout.labelCvv}
                  </label>
                  <input
                    type="text"
                    value={order.payment.cardCvv}
                    onChange={(e) =>
                      onUpdateOrder((prev) => ({
                        ...prev,
                        payment: { ...prev.payment, cardCvv: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums rounded-xl border border-slate-300 text-slate-900"
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Sticky Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-slate-900 text-white rounded-2xl p-6 sm:p-7 space-y-5">
          <div className="pb-4 border-b border-slate-800 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-amber-400">{t.checkout.summaryEyebrow}</p>
              <h2 className="text-lg font-bold mt-0.5">{planName}</h2>
            </div>
            <button
              type="button"
              onClick={onBackToAddOns}
              className="text-xs text-amber-400 hover:text-amber-300 underline underline-offset-4 cursor-pointer"
            >
              {t.checkout.editAddOns}
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-white">{planName}</p>
                <p className="text-xs text-slate-400">{t.checkout.baseLineSub}</p>
              </div>
              <span className="font-mono font-semibold tabular-nums text-white whitespace-nowrap">
                {formatMYR(plan.price)}
              </span>
            </div>

            {activeAddOns.length > 0 && (
              <div className="pt-3 border-t border-slate-800 space-y-2">
                {activeAddOns.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-slate-300 flex items-center gap-2 min-w-0">
                      <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span className="truncate">
                        {t.addonsCatalog[addon.id]?.title ?? addon.title}
                      </span>
                    </span>
                    <span className="font-mono tabular-nums text-slate-200 whitespace-nowrap">
                      {addon.price === 0 ? t.common.free : `+ ${formatMYR(addon.price)}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-700 flex items-baseline justify-between">
            <div>
              <p className="text-xs text-slate-400">{t.checkout.totalPayable}</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {order.payment.method === 'fpx'
                  ? t.checkout.viaFpx(order.payment.fpxBank)
                  : t.checkout.viaCard}
              </p>
            </div>
            <p className="text-3xl font-bold font-mono tabular-nums text-amber-400">
              {formatMYR(grandTotal)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSimulatedPay}
            disabled={isProcessing || !isContactValid}
            className="w-full py-3.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t.checkout.processingCta}</span>
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>{t.checkout.payCta(formatMYR(grandTotal))}</span>
              </>
            )}
          </button>

          {!isContactValid && (
            <p className="text-xs text-amber-300">{t.checkout.validationWarning}</p>
          )}

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t.checkout.reassurance}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
