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
        return <MessageCircle className="w-4 h-4 text-brand shrink-0" />;
      case 'video':
        return <Video className="w-4 h-4 text-ink shrink-0" />;
      case 'phone':
        return <Phone className="w-4 h-4 text-ink shrink-0" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToAddOns}
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.checkout.backToAddOns}</span>
        </button>
        <span className="text-xs tabular-nums text-muted">{order.orderRef}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          {/* Contact Details */}
          <section className="bg-white border border-line rounded-3xl p-6 sm:p-7 space-y-5">
            <div>
              <h1 className="font-display text-2xl font-bold text-ink">
                {t.checkout.contactTitle}
              </h1>
              <p className="text-sm text-ink-soft mt-1">{t.checkout.contactSubtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">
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
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-line-strong text-ink focus:outline-none focus:border-brand focus:ring-3 focus:ring-brand-soft"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">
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
                  className="w-full px-3.5 py-2.5 text-sm tabular-nums rounded-xl border border-line-strong text-ink focus:outline-none focus:border-brand focus:ring-3 focus:ring-brand-soft"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">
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
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-line-strong text-ink focus:outline-none focus:border-brand focus:ring-3 focus:ring-brand-soft"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">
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
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-line-strong bg-white text-ink focus:outline-none focus:border-brand"
                >
                  {MALAYSIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">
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
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-line-strong bg-white text-ink focus:outline-none focus:border-brand"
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
              <label className="block text-xs font-semibold text-ink-soft mb-2">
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
                      className={`p-3 rounded-2xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-brand bg-brand-soft ring-1 ring-brand'
                          : 'border-line hover:border-line-strong'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        {renderChannelIcon(chId)}
                        <span className="font-display text-xs font-semibold text-ink truncate">
                          {chCopy.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-muted mt-1 hidden sm:block">
                        {chCopy.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-ink-soft mb-1.5">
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
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-line-strong text-ink focus:outline-none focus:border-brand"
              />
            </div>
          </section>

          {/* Payment */}
          <section className="bg-white border border-line rounded-3xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-ink">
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
                    ? 'border-brand bg-brand-soft ring-1 ring-brand'
                    : 'border-line hover:border-line-strong'
                }`}
              >
                <Building className="w-4 h-4 text-ink shrink-0" />
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-ink truncate">
                    {t.checkout.methodFpxTitle}
                  </p>
                  <p className="text-[11px] text-muted truncate">{t.checkout.methodFpxSub}</p>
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
                    ? 'border-brand bg-brand-soft ring-1 ring-brand'
                    : 'border-line hover:border-line-strong'
                }`}
              >
                <CreditCard className="w-4 h-4 text-ink shrink-0" />
                <div className="min-w-0">
                  <p className="font-display text-sm font-semibold text-ink truncate">
                    {t.checkout.methodCardTitle}
                  </p>
                  <p className="text-[11px] text-muted truncate">{t.checkout.methodCardSub}</p>
                </div>
              </button>
            </div>

            {order.payment.method === 'fpx' ? (
              <div>
                <label className="block text-xs font-semibold text-ink-soft mb-1.5">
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
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-line-strong bg-white text-ink focus:outline-none focus:border-brand"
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
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-line-strong text-ink focus:outline-none focus:border-brand"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                    className="w-full px-3.5 py-2.5 text-sm tabular-nums rounded-xl border border-line-strong text-ink focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                    className="w-full px-3.5 py-2.5 text-sm tabular-nums rounded-xl border border-line-strong text-ink focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-soft mb-1">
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
                    className="w-full px-3.5 py-2.5 text-sm tabular-nums rounded-xl border border-line-strong text-ink focus:outline-none focus:border-brand"
                  />
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Sticky Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-line rounded-3xl overflow-hidden p-6 sm:p-7 space-y-5">
          <div className="-mx-6 -mt-6 sm:-mx-7 sm:-mt-7 px-6 pt-6 sm:px-7 sm:pt-7 pb-5 bg-brand-soft flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand">
                {t.checkout.summaryEyebrow}
              </p>
              <h2 className="font-display text-xl font-bold text-ink mt-0.5">{planName}</h2>
            </div>
            <button
              type="button"
              onClick={onBackToAddOns}
              className="text-xs font-semibold text-brand hover:text-brand-hover underline underline-offset-4 cursor-pointer"
            >
              {t.checkout.editAddOns}
            </button>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-semibold text-ink">{planName}</p>
                <p className="text-xs text-muted">{t.checkout.baseLineSub}</p>
              </div>
              <span className="font-display font-semibold tabular-nums text-ink whitespace-nowrap">
                {formatMYR(plan.price)}
              </span>
            </div>

            {activeAddOns.length > 0 && (
              <div className="pt-3 border-t border-dashed border-line space-y-2">
                {activeAddOns.map((addon) => (
                  <div key={addon.id} className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-ink-soft flex items-center gap-2 min-w-0">
                      <Check className="w-3.5 h-3.5 text-brand shrink-0" />
                      <span className="truncate">
                        {t.addonsCatalog[addon.id]?.title ?? addon.title}
                      </span>
                    </span>
                    <span className="tabular-nums text-ink whitespace-nowrap">
                      {addon.price === 0 ? t.common.free : `+ ${formatMYR(addon.price)}`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-line flex items-baseline justify-between">
            <div>
              <p className="text-xs text-ink-soft">{t.checkout.totalPayable}</p>
              <p className="text-[11px] text-muted mt-0.5">
                {order.payment.method === 'fpx'
                  ? t.checkout.viaFpx(order.payment.fpxBank)
                  : t.checkout.viaCard}
              </p>
            </div>
            <p className="font-display text-3xl font-bold tabular-nums text-brand">
              {formatMYR(grandTotal)}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSimulatedPay}
            disabled={isProcessing || !isContactValid}
            className="w-full py-3.5 px-5 rounded-full bg-cta hover:bg-cta-hover text-white font-display font-semibold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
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
            <p className="text-xs font-medium text-brand">{t.checkout.validationWarning}</p>
          )}

          <div className="flex items-center gap-2 text-xs text-muted">
            <ShieldCheck className="w-4 h-4 text-brand shrink-0" />
            <span>{t.checkout.reassurance}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
