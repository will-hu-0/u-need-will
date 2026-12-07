export type PlanId = 'basic' | 'advanced' | 'ultimate';

export type EstateTrack = 'conventional' | 'islamic';

export type AppView = 'landing' | 'addons' | 'checkout' | 'confirmation';

export type ConsultationChannel = 'whatsapp' | 'video' | 'phone';

export interface PlanDefinition {
  id: PlanId;
  name: string;
  islamicName: string;
  price: number;
  audience: string;
  tagline: string;
  islamicTagline: string;
  badge?: string;
  features: string[];
  islamicFeatures: string[];
  recommendedAddOnIds: string[];
  limits: {
    executors: string;
    guardianship: string;
    specificBequests: string;
    sdnBhdAndTrust: string;
    legalReview: string;
  };
}

export interface AddOnDefinition {
  id: string;
  title: string;
  price: number;
  category: 'protection' | 'vault_concierge';
  subtitle: string;
  detail: string;
  tag?: string;
  kohaInspired?: boolean;
}

export interface BasicContactInfo {
  fullName: string;
  phone: string;
  email: string;
  state: string;
  preferredChannel: ConsultationChannel;
  preferredTimeSlot: string;
  quickNotes: string;
}

export interface PaymentState {
  method: 'fpx' | 'card';
  fpxBank: string;
  cardHolder: string;
  cardNumber: string;
  cardExpiry: string;
  cardCvv: string;
}

export interface OrderState {
  track: EstateTrack;
  selectedPlan: PlanId;
  selectedAddOns: string[];
  contact: BasicContactInfo;
  payment: PaymentState;
  orderRef: string;
  completedAt: string | null;
}
