import { useState } from 'react';
import { X, ArrowRight, RotateCcw, CheckCircle2 } from 'lucide-react';
import { PLANS, formatMYR } from '../data/malaysianDefaults';
import { useLocale } from '../i18n/LocaleContext';
import type { EstateTrack, PlanId } from '../types/will';

interface QuizModalProps {
  isOpen: boolean;
  track: EstateTrack;
  onClose: () => void;
  onRecommendAndSelect: (planId: PlanId, suggestedAddOns: string[]) => void;
}

interface QuizAnswers {
  hasMinors: boolean | null;
  assetComplexity: 'basic' | 'property' | 'sdn_bhd' | null;
  needsTrustOrVault: boolean | null;
}

export function QuizModal({ isOpen, track, onClose, onRecommendAndSelect }: QuizModalProps) {
  const { t } = useLocale();
  const [step, setStep] = useState<number>(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    hasMinors: null,
    assetComplexity: null,
    needsTrustOrVault: null,
  });

  if (!isOpen) return null;

  const isIslamic = track === 'islamic';

  const computeRecommendation = (): {
    planId: PlanId;
    reasons: string[];
    suggestedAddOns: string[];
  } => {
    const reasons: string[] = [];
    const suggestedAddOns: string[] = [];

    if (answers.assetComplexity === 'sdn_bhd' || answers.needsTrustOrVault) {
      if (answers.assetComplexity === 'sdn_bhd') {
        reasons.push(t.quiz.reasons.sdnBhd);
        suggestedAddOns.push('vetting');
      }
      if (answers.needsTrustOrVault) {
        reasons.push(t.quiz.reasons.trust);
        suggestedAddOns.push('custody', 'digital_vault');
      }
      if (answers.hasMinors) {
        reasons.push(t.quiz.reasons.minorsTrust);
      }
      return {
        planId: 'ultimate',
        reasons,
        suggestedAddOns: Array.from(new Set(suggestedAddOns)),
      };
    }

    if (answers.hasMinors || answers.assetComplexity === 'property') {
      if (answers.hasMinors) {
        reasons.push(t.quiz.reasons.minorsGuardian);
        suggestedAddOns.push('rewrites');
      }
      if (answers.assetComplexity === 'property') {
        reasons.push(t.quiz.reasons.property);
        suggestedAddOns.push('custody');
      }
      suggestedAddOns.push('digital_vault');
      return {
        planId: 'advanced',
        reasons,
        suggestedAddOns: Array.from(new Set(suggestedAddOns)),
      };
    }

    return {
      planId: 'basic',
      reasons: [t.quiz.reasons.basicAssets, t.quiz.reasons.basicFee],
      suggestedAddOns: ['digital_vault'],
    };
  };

  const handleReset = () => {
    setStep(0);
    setAnswers({ hasMinors: null, assetComplexity: null, needsTrustOrVault: null });
  };

  const recommendation = step === 3 ? computeRecommendation() : null;
  const recommendedPlanObj = recommendation
    ? PLANS.find((p) => p.id === recommendation.planId)
    : null;
  const localizedRecPlan = recommendedPlanObj ? t.plans[recommendedPlanObj.id] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
    >
      <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-amber-700">
              {step < 3 ? t.quiz.questionProgress(step + 1, 3) : t.quiz.resultEyebrow}
            </p>
            <h2 id="quiz-modal-title" className="text-base font-bold text-slate-900">
              {t.quiz.modalTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quiz modal"
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="h-1 bg-slate-100 w-full">
          <div
            className="h-full bg-amber-500 transition-all duration-200"
            style={{ width: `${((step + 1) / 4) * 100}%` }}
          />
        </div>

        <div className="p-6">
          {step === 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">{t.quiz.q1Title}</h3>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((a) => ({ ...a, hasMinors: true }));
                    setStep(1);
                  }}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <p className="text-sm font-semibold text-slate-900">{t.quiz.q1YesTitle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.quiz.q1YesSub}</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((a) => ({ ...a, hasMinors: false }));
                    setStep(1);
                  }}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <p className="text-sm font-semibold text-slate-900">{t.quiz.q1NoTitle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.quiz.q1NoSub}</p>
                </button>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">{t.quiz.q2Title}</h3>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((a) => ({ ...a, assetComplexity: 'basic' }));
                    setStep(2);
                  }}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <p className="text-sm font-semibold text-slate-900">{t.quiz.q2BasicTitle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.quiz.q2BasicSub}</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((a) => ({ ...a, assetComplexity: 'property' }));
                    setStep(2);
                  }}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <p className="text-sm font-semibold text-slate-900">{t.quiz.q2PropTitle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.quiz.q2PropSub}</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((a) => ({ ...a, assetComplexity: 'sdn_bhd' }));
                    setStep(2);
                  }}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <p className="text-sm font-semibold text-slate-900">{t.quiz.q2SdnTitle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.quiz.q2SdnSub}</p>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setStep(0)}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                {t.quiz.back}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">{t.quiz.q3Title}</h3>
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((a) => ({ ...a, needsTrustOrVault: true }));
                    setStep(3);
                  }}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <p className="text-sm font-semibold text-slate-900">{t.quiz.q3YesTitle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.quiz.q3YesSub}</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAnswers((a) => ({ ...a, needsTrustOrVault: false }));
                    setStep(3);
                  }}
                  className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <p className="text-sm font-semibold text-slate-900">{t.quiz.q3NoTitle}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.quiz.q3NoSub}</p>
                </button>
              </div>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                {t.quiz.back}
              </button>
            </div>
          )}

          {step === 3 && recommendedPlanObj && localizedRecPlan && recommendation && (
            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-slate-900 text-white flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-amber-400">
                    {t.quiz.recommendedBaseLabel}
                  </p>
                  <h3 className="text-xl font-bold mt-0.5">
                    {isIslamic ? localizedRecPlan.islamicName : localizedRecPlan.name}
                  </h3>
                </div>
                <p className="text-2xl font-bold font-mono tabular-nums text-white">
                  {formatMYR(recommendedPlanObj.price)}
                </p>
              </div>

              <div className="space-y-2">
                {recommendation.reasons.map((reason) => (
                  <div key={reason} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>

              {recommendation.suggestedAddOns.length > 0 && (
                <p className="text-xs text-slate-500 bg-slate-50 px-3.5 py-2.5 rounded-lg border border-slate-200">
                  <strong className="text-slate-700">{t.quiz.popularPairings}</strong>{' '}
                  {recommendation.suggestedAddOns
                    .map((id) => t.addonsCatalog[id]?.title)
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              )}

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.quiz.retakeQuiz}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onRecommendAndSelect(
                      recommendedPlanObj.id,
                      recommendation.suggestedAddOns
                    );
                    onClose();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <span>{t.quiz.customizeCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
