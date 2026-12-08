import { useState } from 'react';
import { AddOnsView } from './components/AddOnsView';
import { CheckoutView } from './components/CheckoutView';
import { CompletionView } from './components/CompletionView';
import { Header } from './components/Header';
import { LandingView } from './components/LandingView';
import { QuizModal } from './components/QuizModal';
import { SiteFooter } from './components/SiteFooter';
import { ADD_ONS, PLANS, createInitialOrderState } from './data/malaysianDefaults';
import { LocaleProvider } from './i18n/LocaleContext';
import type { AppView, EstateTrack, OrderState, PlanId } from './types/will';

function UneedwillApp() {
  const [view, setView] = useState<AppView>('landing');
  const [order, setOrder] = useState<OrderState>(() => createInitialOrderState());
  const [recommendedPlan, setRecommendedPlan] = useState<PlanId | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  const selectedPlanObj = PLANS.find((p) => p.id === order.selectedPlan) ?? PLANS[1];
  const addOnsTotal = ADD_ONS.filter((a) => order.selectedAddOns.includes(a.id)).reduce(
    (sum, a) => sum + a.price,
    0
  );
  const runningTotal = selectedPlanObj.price + addOnsTotal;

  const handleChangeTrack = (track: EstateTrack) => {
    setOrder((prev) => ({ ...prev, track }));
  };

  const handleSelectPlanFromLanding = (planId: PlanId) => {
    setOrder((prev) => ({ ...prev, selectedPlan: planId }));
    setView('addons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizRecommend = (planId: PlanId, suggestedAddOns: string[]) => {
    setRecommendedPlan(planId);
    setOrder((prev) => ({
      ...prev,
      selectedPlan: planId,
      selectedAddOns: suggestedAddOns,
    }));
    setView('addons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchPlanInAddOns = (planId: PlanId) => {
    setOrder((prev) => ({ ...prev, selectedPlan: planId }));
  };

  const handleToggleAddOn = (addOnId: string) => {
    setOrder((prev) => {
      const exists = prev.selectedAddOns.includes(addOnId);
      return {
        ...prev,
        selectedAddOns: exists
          ? prev.selectedAddOns.filter((id) => id !== addOnId)
          : [...prev.selectedAddOns, addOnId],
      };
    });
  };

  const handleApplyPresetBundle = (addOnIds: string[]) => {
    setOrder((prev) => ({
      ...prev,
      selectedAddOns: Array.from(new Set([...prev.selectedAddOns, ...addOnIds])),
    }));
  };

  const handleCompleteOrder = () => {
    setOrder((prev) => ({
      ...prev,
      completedAt: new Date().toISOString(),
    }));
    setView('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header
        view={view}
        runningTotal={runningTotal}
        onNavigateLanding={() => {
          setView('landing');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateView={(target) => {
          setView(target);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onQuickStart={() => handleSelectPlanFromLanding(recommendedPlan ?? order.selectedPlan)}
      />

      {view === 'landing' && (
        <LandingView
          track={order.track}
          recommendedPlan={recommendedPlan}
          selectedPlan={order.selectedPlan}
          onChangeTrack={handleChangeTrack}
          onSelectPlan={handleSelectPlanFromLanding}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />
      )}

      {view === 'addons' && (
        <AddOnsView
          order={order}
          onSelectPlan={handleSwitchPlanInAddOns}
          onToggleAddOn={handleToggleAddOn}
          onApplyPresetBundle={handleApplyPresetBundle}
          onBackToPlans={() => {
            setView('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onContinueToCheckout={() => {
            setView('checkout');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {view === 'checkout' && (
        <CheckoutView
          order={order}
          onUpdateOrder={setOrder}
          onBackToAddOns={() => {
            setView('addons');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onCompleteOrder={handleCompleteOrder}
        />
      )}

      {view === 'confirmation' && (
        <CompletionView
          order={order}
          onCustomizeAgain={() => {
            setView('addons');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onStartNew={() => {
            setView('landing');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      <SiteFooter />

      <QuizModal
        isOpen={isQuizOpen}
        track={order.track}
        onClose={() => setIsQuizOpen(false)}
        onRecommendAndSelect={handleQuizRecommend}
      />
    </div>
  );
}

export default function App() {
  return (
    <LocaleProvider>
      <UneedwillApp />
    </LocaleProvider>
  );
}
