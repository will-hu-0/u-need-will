import type { AddOnDefinition, OrderState, PlanDefinition } from '../types/will';

export const PLANS: PlanDefinition[] = [
  {
    id: 'basic',
    name: 'Basic Plan',
    islamicName: 'Basic Wasiat',
    price: 280,
    audience: 'For singles & straightforward estates',
    tagline:
      'Done-for-you essential Malaysian Will drafted by our estate specialist after a quick consultation.',
    islamicTagline:
      'Structured Islamic Wasiat appointment of Wasi (executor) and up to 1/3 non-heir distribution.',
    features: [
      'Specialist-drafted Malaysian Will (no DIY forms)',
      '1 Primary Executor appointment',
      'Percentage-based residuary estate distribution',
      'Bank accounts, EPF & insurance schedule',
    ],
    islamicFeatures: [
      'Specialist-drafted Shariah-guided Wasiat',
      'Appointment of Wasi (Administrator)',
      'Faraid estate distribution briefing for heirs',
      'Up to 1/3 Wasiat bequest to non-heirs or charity',
    ],
    recommendedAddOnIds: ['rewrites', 'medical_card', 'digital_vault'],
    limits: {
      executors: '1 Primary Executor / Wasi',
      guardianship: 'Not included',
      specificBequests: 'Residuary percentage only',
      sdnBhdAndTrust: 'Not included',
      legalReview: 'Standard panel compliance check',
    },
  },
  {
    id: 'advanced',
    name: 'Advanced Plan',
    islamicName: 'Family Wasiat & Hibah',
    price: 680,
    audience: 'For families & property owners',
    tagline:
      'Our flagship concierge package covering minor guardianship, real estate gifts, and backup executors.',
    islamicTagline:
      'Comprehensive family estate plan combining Wasiat, Hibah property transfer, and minor care directives.',
    badge: 'Most Popular',
    features: [
      'Dedicated Will Specialist drafts everything for you',
      'Primary + Substitute Executor appointments',
      'Legal Guardian & Backup Guardian for minors under 18',
      'Specific Malaysian real estate & strata property bequests',
    ],
    islamicFeatures: [
      'Dedicated Islamic Estate Planner consultation',
      'Wasi & Substitute Administrator appointments',
      'Hibah declaration guidance for residential properties',
      'Harta Sepencarian & minor guardianship wishes',
    ],
    recommendedAddOnIds: ['custody', 'rewrites', 'digital_vault', 'vetting'],
    limits: {
      executors: 'Primary + Substitute Executors',
      guardianship: 'Primary & Backup Guardians',
      specificBequests: 'Unlimited specific property gifts',
      sdnBhdAndTrust: 'Standard equity transfer',
      legalReview: 'Panel law firm compliance verification',
    },
  },
  {
    id: 'ultimate',
    name: 'Ultimate Plan',
    islamicName: 'Private Legacy & Trust',
    price: 1680,
    audience: 'For HNWI & Sdn Bhd business owners',
    tagline:
      'Bespoke institutional estate structuring with corporate trustees, business succession, and testamentary trusts.',
    islamicTagline:
      'Bespoke Shariah wealth succession covering Sdn Bhd shares, Pri-Hibah trusts, and corporate trustees.',
    features: [
      'Senior Estate Planner + Priority Panel Solicitor drafting',
      'Corporate Trustee integration & substitute executors',
      'Sdn Bhd company shares & director succession clauses',
      'Testamentary trust & staggered minor payout rules',
    ],
    islamicFeatures: [
      'Senior Shariah Estate Consultant + Panel Solicitor',
      'Corporate Trustee & Waqf structuring options',
      'Sdn Bhd business equity Hibah & succession plan',
      'Multi-generational Islamic trust distribution',
    ],
    recommendedAddOnIds: ['custody', 'vetting', 'digital_vault', 'planner_call'],
    limits: {
      executors: 'Multiple + Corporate Trustee option',
      guardianship: 'Primary & Backup + Trust Care',
      specificBequests: 'Unlimited properties & equity',
      sdnBhdAndTrust: 'Sdn Bhd succession + Testamentary Trust',
      legalReview: 'Priority Malaysian Bar solicitor review',
    },
  },
];

export const ADD_ONS: AddOnDefinition[] = [
  {
    id: 'custody',
    title: 'Lifetime Physical Custody & Safe Keeping',
    price: 888,
    category: 'protection',
    tag: 'Most Added',
    subtitle: 'Fireproof & climate-controlled Kuala Lumpur vault storage',
    detail:
      'We seal and archive your original wet-ink signed Will in our KL custody vault, complete with insured courier kit and executor retrieval certificate.',
  },
  {
    id: 'rewrites',
    title: '3-Year Unlimited Free Rewrites',
    price: 288,
    category: 'protection',
    subtitle: 'Update beneficiaries, properties, or executors anytime',
    detail:
      'Bought a new property or welcomed a child? Simply message your specialist to re-draft your Will anytime within 3 years with zero redrafting fees.',
  },
  {
    id: 'vetting',
    title: '24-Hour Expedited Law Firm Vetting',
    price: 150,
    category: 'protection',
    subtitle: 'Express line-by-line review by panel Advocates & Solicitors',
    detail:
      'Jump the queue for next-business-day clause sign-off by our Kuala Lumpur panel firm, ideal before overseas travel or major asset closings.',
  },
  {
    id: 'medical_card',
    title: 'Medical Emergency Will Notification Card',
    price: 50,
    category: 'protection',
    subtitle: 'Laser-engraved wallet card with 24/7 custody lookup',
    detail:
      'Notifies hospitals, next-of-kin, and executors immediately of where your Will is safely kept and who to contact.',
  },
  {
    id: 'digital_vault',
    title: 'Digital Legacy Vault & Personal Video Wishes',
    price: 198,
    category: 'vault_concierge',
    tag: 'Legacy Favourite',
    kohaInspired: true,
    subtitle: 'Encrypted asset register, policy uploads & farewell messages',
    detail:
      'Securely store copies of Strata Titles, Maybank/EPF statements, insurance policies, and personal video or letter messages unlocked for loved ones when needed.',
  },
  {
    id: 'planner_call',
    title: '1-on-1 Dedicated Estate Strategy Call (45 min)',
    price: 120,
    category: 'vault_concierge',
    kohaInspired: true,
    subtitle: 'Private legacy gap review with a Senior Malaysian Planner',
    detail:
      'Walk through frozen-asset risks, EPF nominations, joint accounts, and family dynamics via Zoom or phone before your Will is drafted.',
  },
  {
    id: 'charity_pledge',
    title: 'Charitable / NGO Legacy Giving Clause',
    price: 0,
    category: 'vault_concierge',
    tag: 'Complimentary',
    kohaInspired: true,
    subtitle: 'Optional percentage or fixed gift to a Malaysian charity or NGO',
    detail:
      'Leave a lasting impact by dedicating a modest portion of your estate to a registered Malaysian charitable foundation or Waqf cause at no extra fee.',
  },
];

export const LEGACY_RISKS = [
  {
    title: 'Frozen Bank Accounts & Properties',
    detail:
      'Without a valid Will, Letters of Administration in Malaysia can take 2–5 years and require two sureties for estates above RM 50,000.',
  },
  {
    title: 'Statutory Distribution Act 1958',
    detail:
      'Dying intestate distributes assets by fixed government formula — potentially leaving your spouse with only 1/3 while parents and children split the rest.',
  },
  {
    title: 'Unappointed Guardians for Minors',
    detail:
      'If both parents pass away without naming a Legal Guardian, the court decides custody and minor inheritances are held by AmanahRaya until age 18.',
  },
  {
    title: 'Unclaimed & Forgotten Assets',
    detail:
      'Over RM 10 billion sits unclaimed in Malaysia simply because executors and loved ones never had a clear Digital Legacy Vault listing all accounts.',
  },
];

export const MALAYSIAN_STATES = [
  'W.P. Kuala Lumpur',
  'Selangor',
  'Pulau Pinang',
  'Johor',
  'Perak',
  'Negeri Sembilan',
  'Melaka',
  'Pahang',
  'Kedah',
  'Sabah',
  'Sarawak',
  'W.P. Putrajaya',
];

export const FPX_BANKS = [
  'Maybank2u',
  'CIMB Clicks',
  'Public Bank (PBe)',
  'RHB Now',
  'Hong Leong Connect',
  'AmOnline',
  'UOB Personal Internet Banking',
  'OCBC Online Banking',
];

export const TIME_SLOTS = [
  'Weekday Morning (9:30 AM – 12:30 PM)',
  'Weekday Afternoon (2:00 PM – 5:30 PM)',
  'Weekday Evening (7:00 PM – 9:00 PM)',
  'Saturday Morning (10:00 AM – 1:00 PM)',
];

export function formatMYR(amount: number): string {
  if (amount === 0) return 'RM 0';
  return `RM ${amount.toLocaleString('en-MY', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function createInitialOrderState(): OrderState {
  return {
    track: 'conventional',
    selectedPlan: 'advanced',
    selectedAddOns: [],
    contact: {
      fullName: 'Tan Wei Ming',
      phone: '+60 12-384 9102',
      email: 'weiming.tan@montkiara.my',
      state: 'W.P. Kuala Lumpur',
      preferredChannel: 'whatsapp',
      preferredTimeSlot: TIME_SLOTS[1],
      quickNotes:
        'Married with 2 minor children under 18. Own a Mont Kiara condo and 45% shares in a Kuala Lumpur Sdn Bhd.',
    },
    payment: {
      method: 'fpx',
      fpxBank: 'Maybank2u',
      cardHolder: 'TAN WEI MING',
      cardNumber: '4532 •••• •••• 8841',
      cardExpiry: '09/29',
      cardCvv: '412',
    },
    orderRef: 'UNW-2026-MY-8492',
    completedAt: null,
  };
}
