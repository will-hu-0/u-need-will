import type { ConsultationChannel, PlanId } from '../types/will';

export type Locale = 'en' | 'zh-TW' | 'zh-CN' | 'ms';

export const LOCALE_OPTIONS: { code: Locale; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'zh-TW', short: '繁中', label: '繁體中文' },
  { code: 'zh-CN', short: '简中', label: '简体中文' },
  { code: 'ms', short: 'BM', label: 'Bahasa Melayu' },
];

export interface LocalizedPlan {
  name: string;
  islamicName: string;
  audience: string;
  badge?: string;
  features: string[];
  islamicFeatures: string[];
  limits: {
    executors: string;
    guardianship: string;
    specificBequests: string;
    sdnBhdAndTrust: string;
    legalReview: string;
  };
}

export interface LocalizedAddOn {
  title: string;
  shortDesc: string;
  tag?: string;
}

export interface TranslationDictionary {
  common: {
    free: string;
    complimentary: string;
    oneTime: string;
    recommended: string;
    showDetails: string;
    hideDetails: string;
  };
  header: {
    navPlans: string;
    navHowItWorks: string;
    navWhyPlan: string;
    navHelpMeChoose: string;
    ctaChoosePlan: string;
    flowPackage: string;
    flowAddOns: string;
    flowCheckout: string;
    flowConfirmed: string;
    bundleTotal: string;
    languageLabel: string;
  };
  plans: Record<PlanId, LocalizedPlan>;
  addonsCatalog: Record<string, LocalizedAddOn>;
  timeSlots: string[];
  landing: {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroStats: { value: string; label: string }[];
    plansTitle: string;
    plansSubtitle: string;
    trackConventional: string;
    trackIslamic: string;
    quizInlineLink: string;
    diagnosticBanner: (planName: string) => string;
    diagnosticCta: string;
    selectPlanCta: string;
    compareToggleShow: string;
    compareToggleHide: string;
    compareColProvision: string;
    compareRows: {
      executors: string;
      guardianship: string;
      specificBequests: string;
      sdnBhdAndTrust: string;
      legalReview: string;
    };
    howEyebrow: string;
    howTitle: string;
    howSteps: { num: string; title: string; desc: string }[];
    whyEyebrow: string;
    whyTitle: string;
    whyStats: { stat: string; title: string; desc: string }[];
    footerLeft: string;
    footerRight: string;
  };
  quiz: {
    questionProgress: (current: number, total: number) => string;
    resultEyebrow: string;
    modalTitle: string;
    q1Title: string;
    q1YesTitle: string;
    q1YesSub: string;
    q1NoTitle: string;
    q1NoSub: string;
    q2Title: string;
    q2BasicTitle: string;
    q2BasicSub: string;
    q2PropTitle: string;
    q2PropSub: string;
    q2SdnTitle: string;
    q2SdnSub: string;
    q3Title: string;
    q3YesTitle: string;
    q3YesSub: string;
    q3NoTitle: string;
    q3NoSub: string;
    back: string;
    recommendedBaseLabel: string;
    popularPairings: string;
    retakeQuiz: string;
    customizeCta: string;
    reasons: {
      sdnBhd: string;
      trust: string;
      minorsTrust: string;
      minorsGuardian: string;
      property: string;
      basicAssets: string;
      basicFee: string;
    };
  };
  addonsView: {
    backToPlans: string;
    pageTitle: (planName: string) => string;
    pageSubtitle: string;
    switchPlanLabel: string;
    comboLabel: string;
    comboTitle: (count: number) => string;
    comboApplied: string;
    comboApplyCta: string;
    group1Title: string;
    group2Title: string;
    popularTag: string;
    addedBadge: string;
    addToPlan: string;
    trayEyebrow: string;
    trackLabelConventional: string;
    trackLabelIslamic: string;
    baseDraftingNote: string;
    selectedAddOnsHeading: (count: number) => string;
    noAddOnsNote: string;
    totalLabel: string;
    continueCta: string;
    reassurance: string;
  };
  checkout: {
    backToAddOns: string;
    contactTitle: string;
    contactSubtitle: string;
    labelFullName: string;
    placeholderFullName: string;
    labelPhone: string;
    labelEmail: string;
    labelState: string;
    labelTimeSlot: string;
    labelChannel: string;
    channels: Record<ConsultationChannel, { label: string; desc: string }>;
    labelQuickNotes: string;
    placeholderQuickNotes: string;
    paymentTitle: string;
    methodFpxTitle: string;
    methodFpxSub: string;
    methodCardTitle: string;
    methodCardSub: string;
    labelFpxBank: string;
    labelCardHolder: string;
    labelCardNumber: string;
    labelExpiry: string;
    labelCvv: string;
    summaryEyebrow: string;
    editAddOns: string;
    baseLineSub: string;
    totalPayable: string;
    viaFpx: (bank: string) => string;
    viaCard: string;
    processingCta: string;
    payCta: (amount: string) => string;
    validationWarning: string;
    reassurance: string;
  };
  confirmation: {
    orderConfirmedMeta: (ref: string, amount: string) => string;
    heroTitle: string;
    heroBody: (name: string, channel: string, phone: string) => string;
    stampTitle: string;
    stampFirm: string;
    stampSub: string;
    downloadPdfCta: string;
    saveHtmlCta: string;
    modifyAddOnsCta: string;
    backHomeCta: string;
    printNotice: string;
    savedHtmlNotice: (file: string) => string;
    timelineTitle: string;
    timeline: { step: string; title: string; time: string }[];
    checklistTitle: string;
    checklistProgress: (done: number, total: number) => string;
    checklistSteps: { id: string; title: string; desc: string }[];
    specialistEyebrow: string;
    specialistRole: string;
    specialistChannel: string;
    specialistWindow: string;
    vaultEyebrow: string;
    vaultTitle: string;
    vaultBody: string;
    purchasedTitle: string;
    totalPaidLabel: string;
    verifierTitle: string;
    checkAge: string;
    checkNotBen: string;
    checkNotSpouse: string;
    witnessOk: string;
    witnessFail: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    common: {
      free: 'Free',
      complimentary: 'Free',
      oneTime: 'one-time',
      recommended: 'Recommended',
      showDetails: 'Show details',
      hideDetails: 'Hide details',
    },
    header: {
      navPlans: 'Plans',
      navHowItWorks: 'How It Works',
      navWhyPlan: 'Why Plan',
      navHelpMeChoose: 'Help Me Choose',
      ctaChoosePlan: 'Choose Plan',
      flowPackage: 'Package',
      flowAddOns: 'Add-Ons',
      flowCheckout: 'Details & Pay',
      flowConfirmed: 'Confirmed',
      bundleTotal: 'Total',
      languageLabel: 'Language',
    },
    plans: {
      basic: {
        name: 'Basic',
        islamicName: 'Basic Wasiat',
        audience: 'Singles & simple estates',
        features: [
          'Specialist-drafted Will (zero forms)',
          '1 Primary Executor',
          'Percentage-based distribution',
          'Bank, EPF & insurance schedule',
        ],
        islamicFeatures: [
          'Specialist-drafted Shariah Wasiat',
          '1 Wasi (Administrator)',
          'Faraid distribution briefing',
          'Up to 1/3 non-heir or charity gift',
        ],
        limits: {
          executors: '1 Primary',
          guardianship: '—',
          specificBequests: 'Residuary % only',
          sdnBhdAndTrust: '—',
          legalReview: 'Standard panel check',
        },
      },
      advanced: {
        name: 'Advanced',
        islamicName: 'Family Wasiat & Hibah',
        audience: 'Families & property owners',
        badge: 'Most Popular',
        features: [
          'Dedicated Will Specialist drafting',
          'Primary + Backup Executors',
          'Legal Guardians for minors under 18',
          'Specific property & strata bequests',
        ],
        islamicFeatures: [
          'Dedicated Islamic Estate Planner',
          'Primary + Backup Wasi',
          'Residential property Hibah guidance',
          'Harta Sepencarian & minor care',
        ],
        limits: {
          executors: 'Primary + Backup',
          guardianship: 'Primary + Backup',
          specificBequests: 'Unlimited properties',
          sdnBhdAndTrust: 'Standard shares',
          legalReview: 'Panel firm verified',
        },
      },
      ultimate: {
        name: 'Ultimate',
        islamicName: 'Private Legacy & Trust',
        audience: 'Business owners & HNWI',
        features: [
          'Senior Planner + Priority Solicitor',
          'Corporate Trustee option',
          'Sdn Bhd share succession clauses',
          'Testamentary Trust & staggered payouts',
        ],
        islamicFeatures: [
          'Senior Shariah Consultant + Solicitor',
          'Corporate Trustee & Waqf options',
          'Sdn Bhd equity Hibah succession',
          'Multi-generational Islamic trust',
        ],
        limits: {
          executors: 'Multiple + Corporate',
          guardianship: 'Guardians + Trust',
          specificBequests: 'Properties & equity',
          sdnBhdAndTrust: 'Sdn Bhd + Trust',
          legalReview: 'Priority solicitor',
        },
      },
    },
    addonsCatalog: {
      custody: {
        title: 'Lifetime Physical Custody',
        tag: 'Most Added',
        shortDesc: 'Fireproof KL vault storage + insured courier & retrieval certificate.',
      },
      rewrites: {
        title: '3-Year Unlimited Rewrites',
        shortDesc: 'Update beneficiaries, homes, or executors anytime for free.',
      },
      vetting: {
        title: '24-Hour Expedited Vetting',
        shortDesc: 'Next-business-day clause sign-off by our KL panel law firm.',
      },
      medical_card: {
        title: 'Emergency Notification Card',
        shortDesc: 'Wallet card with 24/7 Will custody & executor lookup.',
      },
      digital_vault: {
        title: 'Digital Legacy Vault & Videos',
        tag: 'Popular',
        shortDesc: 'Store land titles, policies & personal farewell messages securely.',
      },
      planner_call: {
        title: '45-Min Strategy Session',
        shortDesc: '1-on-1 call to review EPF, joint accounts & legacy gaps.',
      },
      charity_pledge: {
        title: 'Charity / NGO Legacy Clause',
        tag: 'Free',
        shortDesc: 'Optional gift to a Malaysian charity or Waqf at zero extra cost.',
      },
    },
    timeSlots: [
      'Weekday Morning (9:30 AM – 12:30 PM)',
      'Weekday Afternoon (2:00 PM – 5:30 PM)',
      'Weekday Evening (7:00 PM – 9:00 PM)',
      'Saturday Morning (10:00 AM – 1:00 PM)',
    ],
    landing: {
      heroEyebrow: 'Malaysian Estate Concierge · Wills Act 1959',
      heroTitle: 'Your Malaysian Will, written for you.',
      heroSubtitle:
        'Pick a package, add optional protections, and leave your contact. Our specialist drafts everything — zero long forms.',
      heroPrimaryCta: 'Choose a Package',
      heroSecondaryCta: 'Help Me Choose',
      heroStats: [
        { value: 'RM 280', label: 'Starting one-time fee' },
        { value: 'Zero', label: 'DIY legal forms' },
        { value: '2 hrs', label: 'Specialist callback' },
        { value: '100%', label: 'Panel law firm vetted' },
      ],
      plansTitle: 'Choose your base package',
      plansSubtitle: 'Customize with custody, vault, or rewrite add-ons on the next step.',
      trackConventional: 'Conventional Will',
      trackIslamic: 'Islamic Wasiat & Hibah',
      quizInlineLink: 'Not sure? Take 30-sec quiz →',
      diagnosticBanner: (planName) => `Recommended for you: ${planName}`,
      diagnosticCta: 'Customize Add-Ons →',
      selectPlanCta: 'Select & Add Upgrades',
      compareToggleShow: 'Compare full plan inclusions',
      compareToggleHide: 'Hide plan comparison',
      compareColProvision: 'Inclusion',
      compareRows: {
        executors: 'Executors / Wasi',
        guardianship: 'Minor Guardians',
        specificBequests: 'Property Gifts',
        sdnBhdAndTrust: 'Sdn Bhd & Trust',
        legalReview: 'Legal Review',
      },
      howEyebrow: 'How It Works',
      howTitle: 'Three simple steps. No legal jargon.',
      howSteps: [
        {
          num: '01',
          title: 'Pick package & add-ons',
          desc: 'Choose your tier, then tap any custody, vault, or rewrite upgrades.',
        },
        {
          num: '02',
          title: 'Leave your contact',
          desc: 'No forms to fill. Share your WhatsApp and preferred time.',
        },
        {
          num: '03',
          title: 'We draft, you sign',
          desc: 'Approve your bespoke Will and sign with 2 independent witnesses.',
        },
      ],
      whyEyebrow: 'Why Malaysians Plan Early',
      whyTitle: 'Protect your family from probate delays.',
      whyStats: [
        {
          stat: '2–5 yrs',
          title: 'Frozen Assets',
          desc: 'Average wait without a Will under Letters of Administration.',
        },
        {
          stat: '1/3',
          title: 'Statutory Spouse Share',
          desc: 'Fixed formula under the Distribution Act 1958 if intestate.',
        },
        {
          stat: 'RM 10B+',
          title: 'Unclaimed Assets',
          desc: 'Forgotten Malaysian accounts with no digital asset register.',
        },
        {
          stat: 'Under 18',
          title: 'Court Custody Risk',
          desc: 'Courts decide guardianship if minors have no named guardian.',
        },
      ],
      footerLeft: '© 2026 UNEEDWILL Sdn. Bhd. · Kuala Lumpur',
      footerRight: 'Wills Act 1959 · Shariah Wasiat & Hibah',
    },
    quiz: {
      questionProgress: (c, t) => `Question ${c} of ${t}`,
      resultEyebrow: 'Best Match',
      modalTitle: 'Help Me Choose',
      q1Title: 'Do you have children under 18?',
      q1YesTitle: 'Yes, minor children under 18',
      q1YesSub: 'Needs Legal Guardian protection',
      q1NoTitle: 'No minor children',
      q1NoSub: 'Single, no children, or all 18+',
      q2Title: 'What Malaysian assets do you own?',
      q2BasicTitle: 'Bank accounts, EPF & savings only',
      q2BasicSub: 'No properties or company shares',
      q2PropTitle: 'Residential or investment property',
      q2PropSub: 'Condo, landed home, or strata title',
      q2SdnTitle: 'Sdn Bhd shares or multiple properties',
      q2SdnSub: 'Business equity & complex estate',
      q3Title: 'Need a Trust or Corporate Trustee?',
      q3YesTitle: 'Yes, staggered trust or corporate trustee',
      q3YesSub: 'Multi-generational protection',
      q3NoTitle: 'No, direct family distribution',
      q3NoSub: 'Standard executor structure',
      back: '← Back',
      recommendedBaseLabel: 'Recommended Package',
      popularPairings: 'Suggested add-ons included next:',
      retakeQuiz: 'Retake',
      customizeCta: 'Customize Add-Ons',
      reasons: {
        sdnBhd: 'Covers Sdn Bhd share succession.',
        trust: 'Includes Testamentary Trust & Corporate Trustee.',
        minorsTrust: 'Protects minors with trust payouts.',
        minorsGuardian: 'Appoints Legal & Backup Guardians.',
        property: 'Covers specific Malaysian property gifts.',
        basicAssets: 'Covers bank, EPF & percentage shares.',
        basicFee: 'Lowest one-time fee (RM 280).',
      },
    },
    addonsView: {
      backToPlans: 'All Packages',
      pageTitle: (planName) => `Customize ${planName}`,
      pageSubtitle: 'Add optional custody, rewrites, or digital vault upgrades.',
      switchPlanLabel: 'Base package',
      comboLabel: 'Quick Upgrade',
      comboTitle: (count) => `Popular ${count}-Add-On Combo`,
      comboApplied: 'Applied ✓',
      comboApplyCta: 'Add Combo',
      group1Title: 'Custody, Rewrites & Legal Speed',
      group2Title: 'Digital Vault & Concierge Extras',
      popularTag: 'Popular',
      addedBadge: 'Added',
      addToPlan: 'Add',
      trayEyebrow: 'Your Bundle',
      trackLabelConventional: 'Conventional Will',
      trackLabelIslamic: 'Islamic Wasiat & Hibah',
      baseDraftingNote: 'Done-for-you drafting',
      selectedAddOnsHeading: (count) => `Add-Ons (${count})`,
      noAddOnsNote: 'Tap any card to add upgrades, or continue with base plan.',
      totalLabel: 'Total (MYR)',
      continueCta: 'Continue to Contact & Pay',
      reassurance: 'Zero legal forms ahead — just your contact & payment.',
    },
    checkout: {
      backToAddOns: 'Back to Add-Ons',
      contactTitle: 'Your contact details',
      contactSubtitle: 'Our specialist will message you to draft your Will — no forms required.',
      labelFullName: 'Full Name',
      placeholderFullName: 'e.g., Tan Wei Ming',
      labelPhone: 'WhatsApp / Mobile',
      labelEmail: 'Email',
      labelState: 'State',
      labelTimeSlot: 'Preferred Time',
      labelChannel: 'Preferred Contact Method',
      channels: {
        whatsapp: { label: 'WhatsApp', desc: 'Fastest & flexible' },
        video: { label: 'Zoom / Meet', desc: '1-on-1 video' },
        phone: { label: 'Phone Call', desc: 'Direct hotline' },
      },
      labelQuickNotes: 'Short note (optional)',
      placeholderQuickNotes: 'e.g., 2 minor kids, Mont Kiara condo...',
      paymentTitle: 'Payment',
      methodFpxTitle: 'FPX Online Banking',
      methodFpxSub: 'Maybank2u, CIMB, PBe, RHB',
      methodCardTitle: 'Credit / Debit Card',
      methodCardSub: 'Visa · Mastercard',
      labelFpxBank: 'Malaysian Bank',
      labelCardHolder: 'Cardholder Name',
      labelCardNumber: 'Card Number',
      labelExpiry: 'Expiry',
      labelCvv: 'CVV',
      summaryEyebrow: 'Summary',
      editAddOns: 'Edit',
      baseLineSub: 'Specialist drafting',
      totalPayable: 'Total Payable',
      viaFpx: (bank) => `FPX · ${bank}`,
      viaCard: 'Card (MYR)',
      processingCta: 'Booking your specialist...',
      payCta: (amount) => `Pay ${amount} & Book`,
      validationWarning: 'Please enter your name, mobile, and email.',
      reassurance: 'Specialist responds within 2 business hours.',
    },
    confirmation: {
      orderConfirmedMeta: (ref, amount) => `Confirmed · ${ref} · ${amount}`,
      heroTitle: 'You’re booked. Your specialist is assigned.',
      heroBody: (name, channel, phone) =>
        `Hi ${name}, our specialist will reach out via ${channel} (${phone}) to draft your Will.`,
      stampTitle: 'PANEL LAW FIRM VERIFIED',
      stampFirm: 'Messrs Lim, Rahman & Associates',
      stampSub: 'High Court of Malaya · Seal #MY-346',
      downloadPdfCta: 'Download PDF Kit',
      saveHtmlCta: 'Save Copy',
      modifyAddOnsCta: 'Edit Add-Ons',
      backHomeCta: 'Home',
      printNotice: 'Choose "Save as PDF" in the print dialog.',
      savedHtmlNotice: (file) => `Saved: ${file}`,
      timelineTitle: 'What happens next',
      timeline: [
        { step: '01', title: 'Order confirmed', time: 'Done' },
        { step: '02', title: '15-min specialist chat', time: 'Within 2 hrs' },
        { step: '03', title: 'Legal draft & approval', time: '1–3 days' },
        { step: '04', title: 'Sign with 2 witnesses', time: 'Wills Act 1959' },
      ],
      checklistTitle: 'Wills Act 1959 signing rules',
      checklistProgress: (d, t) => `${d}/${t}`,
      checklistSteps: [
        {
          id: 'prep-docs',
          title: 'Keep MyKad & beneficiary names ready',
          desc: 'No exact bank balances needed yet.',
        },
        {
          id: 'step-print',
          title: 'Print final Will single-sided on A4',
          desc: 'Do not un-staple after signing.',
        },
        {
          id: 'step-witnesses',
          title: 'Gather 2 independent adult witnesses',
          desc: 'Age 18+, NOT beneficiaries or their spouses.',
        },
        {
          id: 'step-sign',
          title: 'Sign in wet ink together',
          desc: 'Testator and both witnesses sign in one session.',
        },
      ],
      specialistEyebrow: 'Your Specialist',
      specialistRole: 'Senior Estate Planner · Kuala Lumpur',
      specialistChannel: 'Via',
      specialistWindow: 'Slot',
      vaultEyebrow: 'Digital Vault Active',
      vaultTitle: 'Encrypted Vault Provisioned',
      vaultBody: 'Invite link will be sent via WhatsApp to upload titles & personal videos.',
      purchasedTitle: 'Purchased Bundle',
      totalPaidLabel: 'Paid',
      verifierTitle: '2-Witness Quick Check',
      checkAge: 'Both witnesses are 18+ and of sound mind',
      checkNotBen: 'Neither is a beneficiary',
      checkNotSpouse: 'Neither is a beneficiary’s spouse',
      witnessOk: 'Valid under Section 5 & 9, Wills Act 1959.',
      witnessFail: 'Invalid under Section 9 — choose independent witnesses.',
    },
  },

  'zh-CN': {
    common: {
      free: '免费',
      complimentary: '免费',
      oneTime: '一次性',
      recommended: '推荐',
      showDetails: '查看详情',
      hideDetails: '收起',
    },
    header: {
      navPlans: '配套',
      navHowItWorks: '流程',
      navWhyPlan: '为何规划',
      navHelpMeChoose: '帮我挑选',
      ctaChoosePlan: '选择配套',
      flowPackage: '选配套',
      flowAddOns: '选加购',
      flowCheckout: '联络与付款',
      flowConfirmed: '已确认',
      bundleTotal: '总计',
      languageLabel: '语言',
    },
    plans: {
      basic: {
        name: '基础配套',
        islamicName: '基础 Wasiat',
        audience: '单身人士 · 资产简单',
        features: [
          '专属顾问代写（免填表格）',
          '1 名主要遗嘱执行人',
          '按百分比分配剩余资产',
          '银行、EPF 与保单清单',
        ],
        islamicFeatures: [
          '伊斯兰教法 Wasiat 专人代写',
          '1 名 Wasi 遗产管理人',
          'Faraid 继承比例讲解',
          '高达 1/3 非继承人或公益赠与',
        ],
        limits: {
          executors: '1 名主要执行人',
          guardianship: '—',
          specificBequests: '仅百分比分配',
          sdnBhdAndTrust: '—',
          legalReview: '标准律师审核',
        },
      },
      advanced: {
        name: '进阶配套',
        islamicName: '家庭 Wasiat & Hibah',
        audience: '家庭 · 房产拥有者',
        badge: '最受欢迎',
        features: [
          '专属遗嘱顾问一对一代写',
          '主要 + 候补执行人',
          '18 岁以下未成年监护人',
          '马来西亚房产定向分配',
        ],
        islamicFeatures: [
          '专属伊斯兰遗产顾问',
          '主要 + 候补 Wasi',
          '房产 Hibah 生前赠与指引',
          '夫妻共同财产与子女照护',
        ],
        limits: {
          executors: '主要 + 候补',
          guardianship: '主要 + 候补',
          specificBequests: '无限项房产指定',
          sdnBhdAndTrust: '标准股权条款',
          legalReview: '合作律师楼核验',
        },
      },
      ultimate: {
        name: '尊享配套',
        islamicName: '私人传承与信托',
        audience: '企业主 · 高净值人士',
        features: [
          '资深顾问 + 律师优先起草',
          '支持委任信托机构',
          'Sdn Bhd 公司股权传承',
          '遗嘱信托与分龄发放',
        ],
        islamicFeatures: [
          '资深教法顾问 + 优先律师',
          '企业受托人与 Waqf 架构',
          'Sdn Bhd 股权 Hibah 传承',
          '跨代伊斯兰信托分配',
        ],
        limits: {
          executors: '多名 + 信托公司',
          guardianship: '监护人 + 信托',
          specificBequests: '房产与公司股权',
          sdnBhdAndTrust: 'Sdn Bhd + 信托',
          legalReview: '律师优先审阅',
        },
      },
    },
    addonsCatalog: {
      custody: {
        title: '终身实体保管（吉隆坡金库）',
        tag: '最常加购',
        shortDesc: '防火恒温金库存正本 + 保价快递与提取证。',
      },
      rewrites: {
        title: '3 年无限次免费重写',
        shortDesc: '买房、添丁或改受益人，3 年内随时免费重改。',
      },
      vetting: {
        title: '24 小时律师加急审阅',
        shortDesc: '吉隆坡合作律师楼下一工作日优先签核。',
      },
      medical_card: {
        title: '紧急遗嘱通知卡',
        shortDesc: '随身金属卡，24/7 快速查询遗嘱保管位置。',
      },
      digital_vault: {
        title: '数字遗产库与视频留言',
        tag: '热门',
        shortDesc: '加密存地契、保单及留给家人的暖心视频。',
      },
      planner_call: {
        title: '45 分钟一对一策略咨询',
        shortDesc: '深度梳理 EPF 提名、联名账户与遗产缺口。',
      },
      charity_pledge: {
        title: '慈善 / NGO 公益条款',
        tag: '免费',
        shortDesc: '免费加入大马注册慈善机构或 Waqf 捐赠意愿。',
      },
    },
    timeSlots: [
      '工作日上午 (9:30 AM – 12:30 PM)',
      '工作日下午 (2:00 PM – 5:30 PM)',
      '工作日晚上 (7:00 PM – 9:00 PM)',
      '星期六上午 (10:00 AM – 1:00 PM)',
    ],
    landing: {
      heroEyebrow: '马来西亚管家式遗嘱 · 1959 年遗嘱法令',
      heroTitle: '选好配套，遗嘱交给我们代写。',
      heroSubtitle: '无需填写繁琐表格。挑套餐、选加购、留联系方式，专属顾问全程为您办妥。',
      heroPrimaryCta: '立即挑选配套',
      heroSecondaryCta: '30 秒帮我选',
      heroStats: [
        { value: 'RM 280', label: '一次性起价' },
        { value: '零表格', label: '专人全程代写' },
        { value: '2 小时', label: '顾问快速联系' },
        { value: '100%', label: '合作律师把关' },
      ],
      plansTitle: '第一步：挑选基础配套',
      plansSubtitle: '选定后即可像点套餐一样自由加购保管与增值服务。',
      trackConventional: '常规遗嘱 (Wills Act)',
      trackIslamic: '伊斯兰 Wasiat & Hibah',
      quizInlineLink: '不确定选哪个？3 题快测 →',
      diagnosticBanner: (planName) => `为您推荐：${planName}`,
      diagnosticCta: '去选加购 →',
      selectPlanCta: '选择并定制加购',
      compareToggleShow: '展开详细权益对比',
      compareToggleHide: '收起对比表',
      compareColProvision: '包含项目',
      compareRows: {
        executors: '执行人 / Wasi',
        guardianship: '未成年监护人',
        specificBequests: '房产定向分配',
        sdnBhdAndTrust: 'Sdn Bhd 与信托',
        legalReview: '律师审查',
      },
      howEyebrow: '服务流程',
      howTitle: '简单三步，告别法律长表格。',
      howSteps: [
        { num: '01', title: '选配套与加购', desc: '挑好基础方案，一键勾选保管或数字库。' },
        { num: '02', title: '留下联络方式', desc: '不填复杂问卷，只需留姓名与 WhatsApp。' },
        { num: '03', title: '专人代写与签署', desc: '审阅定稿，找 2 名独立见证人签字生效。' },
      ],
      whyEyebrow: '为何提早规划',
      whyTitle: '四个数字，看懂不立遗嘱的风险。',
      whyStats: [
        { stat: '2–5 年', title: '资产解冻耗时', desc: '无遗嘱申请遗产管理书常需数年。' },
        { stat: '1/3', title: '配偶法定份额', desc: '1958 法令固定公式，未必合心意。' },
        { stat: 'RM 100亿+', title: '无人认领资产', desc: '家人不知账户与保单下落。' },
        { stat: '18 岁以下', title: '监护权风险', desc: '未指定监护人时由法庭裁定。' },
      ],
      footerLeft: '© 2026 UNEEDWILL Sdn. Bhd. · 吉隆坡',
      footerRight: '1959 年遗嘱法令 · 伊斯兰 Wasiat & Hibah',
    },
    quiz: {
      questionProgress: (c, t) => `第 ${c} / ${t} 题`,
      resultEyebrow: '最适合您的方案',
      modalTitle: '30 秒帮我挑选',
      q1Title: '您有 18 岁以下子女吗？',
      q1YesTitle: '有未成年子女',
      q1YesSub: '需要法定监护人条款',
      q1NoTitle: '没有未成年子女',
      q1NoSub: '单身、无子女或皆满 18 岁',
      q2Title: '您名下有哪些马来西亚资产？',
      q2BasicTitle: '仅银行存款、EPF 与储蓄',
      q2BasicSub: '无房产地契或公司股份',
      q2PropTitle: '拥有住宅或投资房产',
      q2PropSub: '公寓、排屋或地契物业',
      q2SdnTitle: '持有 Sdn Bhd 股份或多套房产',
      q2SdnSub: '企业股权或高净值资产',
      q3Title: '需要遗嘱信托或信托公司吗？',
      q3YesTitle: '需要分龄信托或企业受托人',
      q3YesSub: '跨代财富保全',
      q3NoTitle: '不需要，亲友直接分配即可',
      q3NoSub: '标准执行人架构',
      back: '← 上一题',
      recommendedBaseLabel: '推荐配套',
      popularPairings: '已为您预选热门加购：',
      retakeQuiz: '重测',
      customizeCta: '前往选加购',
      reasons: {
        sdnBhd: '包含 Sdn Bhd 股权传承条款。',
        trust: '支持遗嘱信托与企业受托人。',
        minorsTrust: '监护人 + 信托保护未成年子女。',
        minorsGuardian: '包含主要与候补法定监护人。',
        property: '支持房产定向赠与及候补执行人。',
        basicAssets: '覆盖存款、EPF 与百分比分配。',
        basicFee: '最高性价比（RM 280）。',
      },
    },
    addonsView: {
      backToPlans: '返回配套',
      pageTitle: (planName) => `定制您的${planName}`,
      pageSubtitle: '按需添加保管、重写或数字遗产库，随时可增减。',
      switchPlanLabel: '切换基础配套',
      comboLabel: '一键省心组合',
      comboTitle: (count) => `热门 ${count} 项保障组合`,
      comboApplied: '已添加 ✓',
      comboApplyCta: '一键加入',
      group1Title: '保管、重写与加急审阅',
      group2Title: '数字遗产库与顾问增值',
      popularTag: '热门',
      addedBadge: '已选',
      addToPlan: '加入',
      trayEyebrow: '您的配套组合',
      trackLabelConventional: '常规遗嘱 (Wills Act 1959)',
      trackLabelIslamic: '伊斯兰 Wasiat & Hibah',
      baseDraftingNote: '专属顾问代写',
      selectedAddOnsHeading: (count) => `已选加购 (${count})`,
      noAddOnsNote: '点击左侧卡片加购，或直接继续。',
      totalLabel: '总计 (MYR)',
      continueCta: '填写联络资料并付款',
      reassurance: '下一页只需留联系方式，无需填法律表格。',
    },
    checkout: {
      backToAddOns: '返回加购',
      contactTitle: '留下基本联络方式',
      contactSubtitle: '顾问将通过您选的方式联系您并代写遗嘱，无需填长表。',
      labelFullName: '姓名',
      placeholderFullName: '例如：Tan Wei Ming',
      labelPhone: 'WhatsApp / 手机',
      labelEmail: '电子邮箱',
      labelState: '州属',
      labelTimeSlot: '方便时段',
      labelChannel: '联系渠道',
      channels: {
        whatsapp: { label: 'WhatsApp', desc: '最快、随时回复' },
        video: { label: 'Zoom / 视频', desc: '一对一讲解' },
        phone: { label: '电话联系', desc: '大马专线' },
      },
      labelQuickNotes: '简短备注（选填）',
      placeholderQuickNotes: '例如：2 名小孩、Mont Kiara 公寓...',
      paymentTitle: '付款方式',
      methodFpxTitle: 'FPX 网上银行',
      methodFpxSub: 'Maybank2u, CIMB, PBe, RHB',
      methodCardTitle: '信用卡 / 借记卡',
      methodCardSub: 'Visa · Mastercard',
      labelFpxBank: '选择银行',
      labelCardHolder: '持卡人姓名',
      labelCardNumber: '卡号',
      labelExpiry: '有效期',
      labelCvv: 'CVV',
      summaryEyebrow: '订单摘要',
      editAddOns: '修改',
      baseLineSub: '顾问全程代写',
      totalPayable: '应付总额',
      viaFpx: (bank) => `FPX · ${bank}`,
      viaCard: '银行卡 (MYR)',
      processingCta: '正在预约顾问...',
      payCta: (amount) => `支付 ${amount} 并预约`,
      validationWarning: '请填写姓名、手机号和邮箱。',
      reassurance: '专属顾问将在 2 个工作小时内联系您。',
    },
    confirmation: {
      orderConfirmedMeta: (ref, amount) => `已确认 · ${ref} · ${amount}`,
      heroTitle: '预约成功，已为您指派专属顾问。',
      heroBody: (name, channel, phone) =>
        `${name}，您好！顾问将通过 ${channel}（${phone}）联系您为您起草遗嘱。`,
      stampTitle: '合作律师楼核验',
      stampFirm: 'Messrs Lim, Rahman & Associates',
      stampSub: '马来亚高等法院执业律师 · #MY-346',
      downloadPdfCta: '下载执行指南 PDF',
      saveHtmlCta: '保存副本',
      modifyAddOnsCta: '修改加购',
      backHomeCta: '返回首页',
      printNotice: '请在打印窗口中选择“另存为 PDF”。',
      savedHtmlNotice: (file) => `已保存：${file}`,
      timelineTitle: '接下来怎么走',
      timeline: [
        { step: '01', title: '订单已确认', time: '已完成' },
        { step: '02', title: '15 分钟需求沟通', time: '2 小时内' },
        { step: '03', title: '律师起草与定稿', time: '1–3 工作日' },
        { step: '04', title: '双见证人亲笔签署', time: '1959 遗嘱法令' },
      ],
      checklistTitle: '1959 遗嘱法令签署要点',
      checklistProgress: (d, t) => `${d}/${t}`,
      checklistSteps: [
        { id: 'prep-docs', title: '备好 MyKad 与受益人姓名', desc: '暂不需精确银行余额。' },
        { id: 'step-print', title: 'A4 白纸单面打印定稿', desc: '签后切勿拆钉重装。' },
        { id: 'step-witnesses', title: '找 2 名独立成年见证人', desc: '年满 18 岁，不可是受益人或其配偶。' },
        { id: 'step-sign', title: '三人同时在场墨水签署', desc: '立遗嘱人与两名见证人当场签字。' },
      ],
      specialistEyebrow: '专属顾问',
      specialistRole: '资深遗产规划师 · 吉隆坡',
      specialistChannel: '渠道',
      specialistWindow: '时段',
      vaultEyebrow: '数字遗产库已开通',
      vaultTitle: '加密资料库就绪',
      vaultBody: '顾问将通过 WhatsApp 发送加密链接，方便上传地契与留言视频。',
      purchasedTitle: '已购配套',
      totalPaidLabel: '实付',
      verifierTitle: '见证人资格快测',
      checkAge: '两名见证人均满 18 岁且心智健全',
      checkNotBen: '均不是本遗嘱受益人',
      checkNotSpouse: '均不是受益人的配偶',
      witnessOk: '符合《1959 年遗嘱法令》第 5 与第 9 条。',
      witnessFail: '第 9 条警告：受益人或其配偶见证将导致获赠失效。',
    },
  },

  'zh-TW': {
    common: {
      free: '免費',
      complimentary: '免費',
      oneTime: '一次性',
      recommended: '推薦',
      showDetails: '查看詳情',
      hideDetails: '收合',
    },
    header: {
      navPlans: '配套',
      navHowItWorks: '流程',
      navWhyPlan: '為何規劃',
      navHelpMeChoose: '幫我挑選',
      ctaChoosePlan: '選擇配套',
      flowPackage: '選配套',
      flowAddOns: '選加購',
      flowCheckout: '聯絡與付款',
      flowConfirmed: '已確認',
      bundleTotal: '總計',
      languageLabel: '語言',
    },
    plans: {
      basic: {
        name: '基礎配套',
        islamicName: '基礎 Wasiat',
        audience: '單身人士 · 資產簡單',
        features: [
          '專屬顧問代寫（免填表單）',
          '1 名主要遺囑執行人',
          '按百分比分配剩餘資產',
          '銀行、EPF 與保單清單',
        ],
        islamicFeatures: [
          '伊斯蘭教法 Wasiat 專人代寫',
          '1 名 Wasi 遺產管理人',
          'Faraid 繼承比例講解',
          '高達 1/3 非繼承人或公益贈與',
        ],
        limits: {
          executors: '1 名主要執行人',
          guardianship: '—',
          specificBequests: '僅百分比分配',
          sdnBhdAndTrust: '—',
          legalReview: '標準律師審核',
        },
      },
      advanced: {
        name: '進階配套',
        islamicName: '家庭 Wasiat & Hibah',
        audience: '家庭 · 房產擁有者',
        badge: '最受歡迎',
        features: [
          '專屬遺囑顧問一對一代寫',
          '主要 + 候補執行人',
          '18 歲以下未成年監護人',
          '馬來西亞房產定向分配',
        ],
        islamicFeatures: [
          '專屬伊斯蘭遺產顧問',
          '主要 + 候補 Wasi',
          '房產 Hibah 生前贈與指引',
          '夫妻共同財產與子女照護',
        ],
        limits: {
          executors: '主要 + 候補',
          guardianship: '主要 + 候補',
          specificBequests: '無限項房產指定',
          sdnBhdAndTrust: '標準股權條款',
          legalReview: '合作律師樓核驗',
        },
      },
      ultimate: {
        name: '尊享配套',
        islamicName: '私人傳承與信託',
        audience: '企業主 · 高淨值人士',
        features: [
          '資深顧問 + 律師優先起草',
          '支援委任信託機構',
          'Sdn Bhd 公司股權傳承',
          '遺囑信託與分齡發放',
        ],
        islamicFeatures: [
          '資深教法顧問 + 優先律師',
          '企業受託人與 Waqf 架構',
          'Sdn Bhd 股權 Hibah 傳承',
          '跨代伊斯蘭信託分配',
        ],
        limits: {
          executors: '多名 + 信託公司',
          guardianship: '監護人 + 信託',
          specificBequests: '房產與公司股權',
          sdnBhdAndTrust: 'Sdn Bhd + 信託',
          legalReview: '律師優先審閱',
        },
      },
    },
    addonsCatalog: {
      custody: {
        title: '終身實體保管（吉隆坡金庫）',
        tag: '最常加購',
        shortDesc: '防火恆溫金庫存正本 + 保價快遞與提取證。',
      },
      rewrites: {
        title: '3 年無限次免費重寫',
        shortDesc: '買房、添丁或改受益人，3 年內隨時免費重改。',
      },
      vetting: {
        title: '24 小時律師加急審閱',
        shortDesc: '吉隆坡合作律師樓下一工作日優先簽核。',
      },
      medical_card: {
        title: '緊急遺囑通知卡',
        shortDesc: '隨身金屬卡，24/7 快速查詢遺囑保管位置。',
      },
      digital_vault: {
        title: '數位遺產庫與影片留言',
        tag: '熱門',
        shortDesc: '加密存地契、保單及留給家人的暖心影片。',
      },
      planner_call: {
        title: '45 分鐘一對一策略諮詢',
        shortDesc: '深度梳理 EPF 提名、聯名帳戶與遺產缺口。',
      },
      charity_pledge: {
        title: '慈善 / NGO 公益條款',
        tag: '免費',
        shortDesc: '免費加入大馬註冊慈善機構或 Waqf 捐贈意願。',
      },
    },
    timeSlots: [
      '工作日上午 (9:30 AM – 12:30 PM)',
      '工作日下午 (2:00 PM – 5:30 PM)',
      '工作日晚上 (7:00 PM – 9:00 PM)',
      '星期六上午 (10:00 AM – 1:00 PM)',
    ],
    landing: {
      heroEyebrow: '馬來西亞管家式遺囑 · 1959 年遺囑法令',
      heroTitle: '選好配套，遺囑交給我們代寫。',
      heroSubtitle: '無需填寫繁瑣表單。挑套餐、選加購、留聯絡方式，專屬顧問全程為您辦妥。',
      heroPrimaryCta: '立即挑選配套',
      heroSecondaryCta: '30 秒幫我選',
      heroStats: [
        { value: 'RM 280', label: '一次性起價' },
        { value: '零表單', label: '專人全程代寫' },
        { value: '2 小時', label: '顧問快速聯繫' },
        { value: '100%', label: '合作律師把關' },
      ],
      plansTitle: '第一步：挑選基礎配套',
      plansSubtitle: '選定後即可像點套餐一樣自由加購保管與增值服務。',
      trackConventional: '常規遺囑 (Wills Act)',
      trackIslamic: '伊斯蘭 Wasiat & Hibah',
      quizInlineLink: '不確定選哪個？3 題快測 →',
      diagnosticBanner: (planName) => `為您推薦：${planName}`,
      diagnosticCta: '去選加購 →',
      selectPlanCta: '選擇並客製加購',
      compareToggleShow: '展開詳細權益對比',
      compareToggleHide: '收合對比表',
      compareColProvision: '包含項目',
      compareRows: {
        executors: '執行人 / Wasi',
        guardianship: '未成年監護人',
        specificBequests: '房產定向分配',
        sdnBhdAndTrust: 'Sdn Bhd 與信託',
        legalReview: '律師審查',
      },
      howEyebrow: '服務流程',
      howTitle: '簡單三步，告別法律長表單。',
      howSteps: [
        { num: '01', title: '選配套與加購', desc: '挑好基礎方案，一鍵勾選保管或數位庫。' },
        { num: '02', title: '留下聯絡方式', desc: '不填複雜問卷，只需留姓名與 WhatsApp。' },
        { num: '03', title: '專人代寫與簽署', desc: '審閱定稿，找 2 名獨立見證人簽字生效。' },
      ],
      whyEyebrow: '為何提早規劃',
      whyTitle: '四個數字，看懂不立遺囑的風險。',
      whyStats: [
        { stat: '2–5 年', title: '資產解凍耗時', desc: '無遺囑申請遺產管理書常需數年。' },
        { stat: '1/3', title: '配偶法定份額', desc: '1958 法令固定公式，未必合心意。' },
        { stat: 'RM 100億+', title: '無人認領資產', desc: '家人不知帳戶與保單下落。' },
        { stat: '18 歲以下', title: '監護權風險', desc: '未指定監護人時由法庭裁定。' },
      ],
      footerLeft: '© 2026 UNEEDWILL Sdn. Bhd. · 吉隆坡',
      footerRight: '1959 年遺囑法令 · 伊斯蘭 Wasiat & Hibah',
    },
    quiz: {
      questionProgress: (c, t) => `第 ${c} / ${t} 題`,
      resultEyebrow: '最適合您的方案',
      modalTitle: '30 秒幫我挑選',
      q1Title: '您有 18 歲以下子女嗎？',
      q1YesTitle: '有未成年子女',
      q1YesSub: '需要法定監護人條款',
      q1NoTitle: '沒有未成年子女',
      q1NoSub: '單身、無子女或皆滿 18 歲',
      q2Title: '您名下有哪些馬來西亞資產？',
      q2BasicTitle: '僅銀行存款、EPF 與儲蓄',
      q2BasicSub: '無房產地契或公司股份',
      q2PropTitle: '擁有住宅或投資房產',
      q2PropSub: '公寓、排屋或地契物業',
      q2SdnTitle: '持有 Sdn Bhd 股份或多套房產',
      q2SdnSub: '企業股權或高淨值資產',
      q3Title: '需要遺囑信託或信託公司嗎？',
      q3YesTitle: '需要分齡信託或企業受託人',
      q3YesSub: '跨代財富保全',
      q3NoTitle: '不需要，親友直接分配即可',
      q3NoSub: '標準執行人架構',
      back: '← 上一題',
      recommendedBaseLabel: '推薦配套',
      popularPairings: '已為您預選熱門加購：',
      retakeQuiz: '重測',
      customizeCta: '前往選加購',
      reasons: {
        sdnBhd: '包含 Sdn Bhd 股權傳承條款。',
        trust: '支援遺囑信託與企業受託人。',
        minorsTrust: '監護人 + 信託保護未成年子女。',
        minorsGuardian: '包含主要與候補法定監護人。',
        property: '支援房產定向贈與及候補執行人。',
        basicAssets: '覆蓋存款、EPF 與百分比分配。',
        basicFee: '最高性價比（RM 280）。',
      },
    },
    addonsView: {
      backToPlans: '返回配套',
      pageTitle: (planName) => `客製您的${planName}`,
      pageSubtitle: '按需添加保管、重寫或數位遺產庫，隨時可增減。',
      switchPlanLabel: '切換基礎配套',
      comboLabel: '一鍵省心組合',
      comboTitle: (count) => `熱門 ${count} 項保障組合`,
      comboApplied: '已加入 ✓',
      comboApplyCta: '一鍵加入',
      group1Title: '保管、重寫與加急審閱',
      group2Title: '數位遺產庫與顧問增值',
      popularTag: '熱門',
      addedBadge: '已選',
      addToPlan: '加入',
      trayEyebrow: '您的配套組合',
      trackLabelConventional: '常規遺囑 (Wills Act 1959)',
      trackLabelIslamic: '伊斯蘭 Wasiat & Hibah',
      baseDraftingNote: '專屬顧問代寫',
      selectedAddOnsHeading: (count) => `已選加購 (${count})`,
      noAddOnsNote: '點擊左側卡片加購，或直接繼續。',
      totalLabel: '總計 (MYR)',
      continueCta: '填寫聯絡資料並付款',
      reassurance: '下一頁只需留聯絡方式，無需填法律表單。',
    },
    checkout: {
      backToAddOns: '返回加購',
      contactTitle: '留下基本聯絡方式',
      contactSubtitle: '顧問將透過您選的方式聯繫您並代寫遺囑，無需填長表。',
      labelFullName: '姓名',
      placeholderFullName: '例如：Tan Wei Ming',
      labelPhone: 'WhatsApp / 手機',
      labelEmail: '電子郵箱',
      labelState: '州屬',
      labelTimeSlot: '方便時段',
      labelChannel: '聯繫管道',
      channels: {
        whatsapp: { label: 'WhatsApp', desc: '最快、隨時回覆' },
        video: { label: 'Zoom / 視訊', desc: '一對一講解' },
        phone: { label: '電話聯繫', desc: '大馬專線' },
      },
      labelQuickNotes: '簡短備註（選填）',
      placeholderQuickNotes: '例如：2 名小孩、Mont Kiara 公寓...',
      paymentTitle: '付款方式',
      methodFpxTitle: 'FPX 網上銀行',
      methodFpxSub: 'Maybank2u, CIMB, PBe, RHB',
      methodCardTitle: '信用卡 / 金融卡',
      methodCardSub: 'Visa · Mastercard',
      labelFpxBank: '選擇銀行',
      labelCardHolder: '持卡人姓名',
      labelCardNumber: '卡號',
      labelExpiry: '有效期',
      labelCvv: 'CVV',
      summaryEyebrow: '訂單摘要',
      editAddOns: '修改',
      baseLineSub: '顧問全程代寫',
      totalPayable: '應付總額',
      viaFpx: (bank) => `FPX · ${bank}`,
      viaCard: '銀行卡 (MYR)',
      processingCta: '正在預約顧問...',
      payCta: (amount) => `支付 ${amount} 並預約`,
      validationWarning: '請填寫姓名、手機號和郵箱。',
      reassurance: '專屬顧問將在 2 個工作小時內聯繫您。',
    },
    confirmation: {
      orderConfirmedMeta: (ref, amount) => `已確認 · ${ref} · ${amount}`,
      heroTitle: '預約成功，已為您指派專屬顧問。',
      heroBody: (name, channel, phone) =>
        `${name}，您好！顧問將透過 ${channel}（${phone}）聯繫您為您起草遺囑。`,
      stampTitle: '合作律師樓核驗',
      stampFirm: 'Messrs Lim, Rahman & Associates',
      stampSub: '馬來亞高等法院執業律師 · #MY-346',
      downloadPdfCta: '下載執行指南 PDF',
      saveHtmlCta: '儲存副本',
      modifyAddOnsCta: '修改加購',
      backHomeCta: '返回首頁',
      printNotice: '請在列印視窗中選擇「另存為 PDF」。',
      savedHtmlNotice: (file) => `已儲存：${file}`,
      timelineTitle: '接下來怎麼走',
      timeline: [
        { step: '01', title: '訂單已確認', time: '已完成' },
        { step: '02', title: '15 分鐘需求溝通', time: '2 小時內' },
        { step: '03', title: '律師起草與定稿', time: '1–3 工作日' },
        { step: '04', title: '雙見證人親筆簽署', time: '1959 遺囑法令' },
      ],
      checklistTitle: '1959 遺囑法令簽署要點',
      checklistProgress: (d, t) => `${d}/${t}`,
      checklistSteps: [
        { id: 'prep-docs', title: '備妥 MyKad 與受益人姓名', desc: '暫不需精確銀行餘額。' },
        { id: 'step-print', title: 'A4 白紙單面列印定稿', desc: '簽後切勿拆釘重裝。' },
        { id: 'step-witnesses', title: '找 2 名獨立成年見證人', desc: '年滿 18 歲，不可是受益人或其配偶。' },
        { id: 'step-sign', title: '三人同時在場墨水簽署', desc: '立遺囑人與兩名見證人當場簽字。' },
      ],
      specialistEyebrow: '專屬顧問',
      specialistRole: '資深遺產規劃師 · 吉隆坡',
      specialistChannel: '管道',
      specialistWindow: '時段',
      vaultEyebrow: '數位遺產庫已開通',
      vaultTitle: '加密資料庫就緒',
      vaultBody: '顧問將透過 WhatsApp 發送加密連結，方便上傳地契與留言影片。',
      purchasedTitle: '已購配套',
      totalPaidLabel: '實付',
      verifierTitle: '見證人資格快測',
      checkAge: '兩名見證人均滿 18 歲且心智健全',
      checkNotBen: '均不是本遺囑受益人',
      checkNotSpouse: '均不是受益人的配偶',
      witnessOk: '符合《1959 年遺囑法令》第 5 與第 9 條。',
      witnessFail: '第 9 條警告：受益人或其配偶見證將導致獲贈失效。',
    },
  },

  ms: {
    common: {
      free: 'Percuma',
      complimentary: 'Percuma',
      oneTime: 'sekali bayar',
      recommended: 'Disyorkan',
      showDetails: 'Lihat butiran',
      hideDetails: 'Sembunyi',
    },
    header: {
      navPlans: 'Pakej',
      navHowItWorks: 'Cara Kerja',
      navWhyPlan: 'Mengapa Rancang',
      navHelpMeChoose: 'Bantu Pilih',
      ctaChoosePlan: 'Pilih Pakej',
      flowPackage: 'Pakej',
      flowAddOns: 'Tambahan',
      flowCheckout: 'Butiran & Bayar',
      flowConfirmed: 'Disahkan',
      bundleTotal: 'Jumlah',
      languageLabel: 'Bahasa',
    },
    plans: {
      basic: {
        name: 'Pelan Asas',
        islamicName: 'Wasiat Asas',
        audience: 'Bujang · Aset ringkas',
        features: [
          'Digubal pakar (tiada borang)',
          '1 Pelaksana Utama',
          'Agihan peratusan baki harta',
          'Jadual bank, KWSP & insurans',
        ],
        islamicFeatures: [
          'Wasiat Syariah digubal pakar',
          '1 Wasi (Pentadbir)',
          'Taklimat agihan Faraid',
          'Sehingga 1/3 bukan waris / amal',
        ],
        limits: {
          executors: '1 Utama',
          guardianship: '—',
          specificBequests: 'Peratusan sahaja',
          sdnBhdAndTrust: '—',
          legalReview: 'Semakan standard',
        },
      },
      advanced: {
        name: 'Pelan Lanjutan',
        islamicName: 'Wasiat & Hibah Keluarga',
        audience: 'Keluarga · Pemilik hartanah',
        badge: 'Paling Popular',
        features: [
          'Pakar Wasiat dedikasi',
          'Pelaksana Utama + Gantian',
          'Penjaga Sah anak bawah 18',
          'Pemberian hartanah khusus',
        ],
        islamicFeatures: [
          'Perancang Pusaka Islam dedikasi',
          'Wasi Utama + Gantian',
          'Panduan Hibah hartanah',
          'Harta Sepencarian & anak',
        ],
        limits: {
          executors: 'Utama + Gantian',
          guardianship: 'Utama + Gantian',
          specificBequests: 'Hartanah tanpa had',
          sdnBhdAndTrust: 'Saham standard',
          legalReview: 'Disahkan panel',
        },
      },
      ultimate: {
        name: 'Pelan Utama',
        islamicName: 'Legasi & Amanah',
        audience: 'Pemilik Sdn Bhd · HNWI',
        features: [
          'Perancang Kanan + Peguam Keutamaan',
          'Pilihan Pemegang Amanah Korporat',
          'Pewarisan saham Sdn Bhd',
          'Amanah Wasiat & bayaran berperingkat',
        ],
        islamicFeatures: [
          'Perunding Syariah + Peguam',
          'Amanah Korporat & Wakaf',
          'Hibah ekuiti Sdn Bhd',
          'Amanah Islam pelbagai generasi',
        ],
        limits: {
          executors: 'Pelbagai + Korporat',
          guardianship: 'Penjaga + Amanah',
          specificBequests: 'Hartanah & ekuiti',
          sdnBhdAndTrust: 'Sdn Bhd + Amanah',
          legalReview: 'Keutamaan peguam',
        },
      },
    },
    addonsCatalog: {
      custody: {
        title: 'Simpanan Bilik Kebal KL',
        tag: 'Paling Popular',
        shortDesc: 'Simpanan fizikal kalis api seumur hidup + sijil tuntutan.',
      },
      rewrites: {
        title: 'Pindaan Percuma 3 Tahun',
        shortDesc: 'Kemas kini waris, rumah atau pelaksana bila-bila masa.',
      },
      vetting: {
        title: 'Semakan Peguam 24 Jam',
        shortDesc: 'Pengesahan ekspres hari bekerja berikutnya oleh firma panel.',
      },
      medical_card: {
        title: 'Kad Kecemasan Wasiat',
        shortDesc: 'Kad dompet dengan carian lokasi simpanan 24/7.',
      },
      digital_vault: {
        title: 'Bilik Kebal Digital & Video',
        tag: 'Popular',
        shortDesc: 'Simpan geran, polisi & pesanan video peribadi dengan selamat.',
      },
      planner_call: {
        title: 'Sesi Strategi 45 Minit',
        shortDesc: 'Panggilan 1-ke-1 semak KWSP, akaun bersama & jurang pusaka.',
      },
      charity_pledge: {
        title: 'Klausa Amal / NGO / Wakaf',
        tag: 'Percuma',
        shortDesc: 'Pilihan sumbangan kepada badan amal Malaysia tanpa caj.',
      },
    },
    timeSlots: [
      'Pagi Hari Bekerja (9:30 PG – 12:30 TGH)',
      'Petang Hari Bekerja (2:00 PTG – 5:30 PTG)',
      'Malam Hari Bekerja (7:00 MLM – 9:00 MLM)',
      'Pagi Sabtu (10:00 PG – 1:00 PTG)',
    ],
    landing: {
      heroEyebrow: 'Koncierge Pusaka Malaysia · Akta Wasiat 1959',
      heroTitle: 'Wasiat Malaysia anda, kami gubalkan.',
      heroSubtitle:
        'Pilih pakej, tambah perlindungan pilihan, dan tinggalkan nombor. Pakar kami uruskan semuanya — tiada borang panjang.',
      heroPrimaryCta: 'Pilih Pakej',
      heroSecondaryCta: 'Bantu Saya Pilih',
      heroStats: [
        { value: 'RM 280', label: 'Bermula sekali bayar' },
        { value: 'Tiada', label: 'Borang guaman rumit' },
        { value: '2 jam', label: 'Maklum balas pakar' },
        { value: '100%', label: 'Disemak firma panel' },
      ],
      plansTitle: 'Langkah 1: Pilih pakej asas',
      plansSubtitle: 'Sesuaikan dengan bilik kebal, pindaan percuma atau vault digital seterusnya.',
      trackConventional: 'Wasiat Konvensional',
      trackIslamic: 'Wasiat & Hibah Islamik',
      quizInlineLink: 'Tidak pasti? Kuiz 30 saat →',
      diagnosticBanner: (planName) => `Disyorkan untuk anda: ${planName}`,
      diagnosticCta: 'Pilih Tambahan →',
      selectPlanCta: 'Pilih & Tambah Naik Taraf',
      compareToggleShow: 'Bandingkan semua manfaat pakej',
      compareToggleHide: 'Sembunyi perbandingan',
      compareColProvision: 'Manfaat',
      compareRows: {
        executors: 'Pelaksana / Wasi',
        guardianship: 'Penjaga Anak',
        specificBequests: 'Hadiah Hartanah',
        sdnBhdAndTrust: 'Sdn Bhd & Amanah',
        legalReview: 'Semakan Guaman',
      },
      howEyebrow: 'Cara Berfungsi',
      howTitle: 'Tiga langkah mudah. Tiada borang panjang.',
      howSteps: [
        { num: '01', title: 'Pilih pakej & tambahan', desc: 'Pilih pelan utama dan klik naik taraf pilihan.' },
        { num: '02', title: 'Tinggalkan nombor', desc: 'Tiada borang rumit. Kongsi WhatsApp & waktu pilihan.' },
        { num: '03', title: 'Kami gubal, anda tanda', desc: 'Luluskan draf dan tandatangan bersama 2 saksi bebas.' },
      ],
      whyEyebrow: 'Mengapa Rancang Awal',
      whyTitle: 'Lindungi keluarga daripada pembekuan harta.',
      whyStats: [
        { stat: '2–5 thn', title: 'Harta Dibekukan', desc: 'Tempoh biasa tanpa Wasiat di mahkamah.' },
        { stat: '1/3', title: 'Bahagian Pasangan', desc: 'Formula tetap Akta Pembahagian 1958.' },
        { stat: 'RM 10B+', title: 'Harta Tidak Dituntut', desc: 'Akaun terlupa tanpa daftar aset digital.' },
        { stat: 'Bawah 18', title: 'Risiko Penjagaan', desc: 'Mahkamah tentukan penjaga anak bawah umur.' },
      ],
      footerLeft: '© 2026 UNEEDWILL Sdn. Bhd. · Kuala Lumpur',
      footerRight: 'Akta Wasiat 1959 · Wasiat & Hibah Syariah',
    },
    quiz: {
      questionProgress: (c, t) => `Soalan ${c} / ${t}`,
      resultEyebrow: 'Padanan Terbaik',
      modalTitle: 'Bantu Saya Pilih',
      q1Title: 'Ada anak bawah umur 18 tahun?',
      q1YesTitle: 'Ya, anak bawah 18 tahun',
      q1YesSub: 'Perlukan klausa Penjaga Sah',
      q1NoTitle: 'Tiada anak bawah umur',
      q1NoSub: 'Bujang, tiada anak atau 18+',
      q2Title: 'Apakah aset anda di Malaysia?',
      q2BasicTitle: 'Akaun bank, KWSP & simpanan sahaja',
      q2BasicSub: 'Tiada hartanah atau saham syarikat',
      q2PropTitle: 'Hartanah kediaman atau pelaburan',
      q2PropSub: 'Kondominium, rumah atau geran strata',
      q2SdnTitle: 'Saham Sdn Bhd atau pelbagai hartanah',
      q2SdnSub: 'Ekuiti perniagaan & harta kompleks',
      q3Title: 'Perlukan Amanah atau Pemegang Amanah Korporat?',
      q3YesTitle: 'Ya, amanah berperingkat / korporat',
      q3YesSub: 'Perlindungan merentas generasi',
      q3NoTitle: 'Tidak, agihan terus keluarga',
      q3NoSub: 'Struktur pelaksana standard',
      back: '← Kembali',
      recommendedBaseLabel: 'Pakej Disyorkan',
      popularPairings: 'Tambahan popular sedia dipilih:',
      retakeQuiz: 'Ulang',
      customizeCta: 'Pilih Tambahan',
      reasons: {
        sdnBhd: 'Merangkumi pewarisan saham Sdn Bhd.',
        trust: 'Termasuk Amanah Wasiat & Korporat.',
        minorsTrust: 'Melindungi anak melalui amanah.',
        minorsGuardian: 'Melantik Penjaga Utama & Gantian.',
        property: 'Merangkumi pemberian hartanah khusus.',
        basicAssets: 'Meliputi bank, KWSP & agihan peratusan.',
        basicFee: 'Yuran paling berpatutan (RM 280).',
      },
    },
    addonsView: {
      backToPlans: 'Semua Pakej',
      pageTitle: (planName) => `Sesuaikan ${planName}`,
      pageSubtitle: 'Tambah simpanan bilik kebal, pindaan percuma atau vault digital.',
      switchPlanLabel: 'Pakej asas',
      comboLabel: 'Naik Taraf Pantas',
      comboTitle: (count) => `Kombo Popular ${count} Tambahan`,
      comboApplied: 'Digunakan ✓',
      comboApplyCta: 'Tambah Kombo',
      group1Title: 'Simpanan, Pindaan & Semakan Pantas',
      group2Title: 'Vault Digital & Tambahan Koncierge',
      popularTag: 'Popular',
      addedBadge: 'Ditambah',
      addToPlan: 'Tambah',
      trayEyebrow: 'Pakej Anda',
      trackLabelConventional: 'Wasiat Konvensional',
      trackLabelIslamic: 'Wasiat & Hibah Islamik',
      baseDraftingNote: 'Digubal oleh pakar',
      selectedAddOnsHeading: (count) => `Tambahan (${count})`,
      noAddOnsNote: 'Klik mana-mana kad di kiri atau teruskan.',
      totalLabel: 'Jumlah (MYR)',
      continueCta: 'Ke Maklumat & Bayaran',
      reassurance: 'Tiada borang guaman — hanya nombor hubungan & bayaran.',
    },
    checkout: {
      backToAddOns: 'Kembali ke Tambahan',
      contactTitle: 'Maklumat hubungan anda',
      contactSubtitle: 'Pakar kami akan menghubungi anda untuk menggubal Wasiat — tiada borang panjang.',
      labelFullName: 'Nama Penuh',
      placeholderFullName: 'cth., Tan Wei Ming',
      labelPhone: 'WhatsApp / Telefon',
      labelEmail: 'E-mel',
      labelState: 'Negeri',
      labelTimeSlot: 'Waktu Pilihan',
      labelChannel: 'Saluran Pilihan',
      channels: {
        whatsapp: { label: 'WhatsApp', desc: 'Pantas & fleksibel' },
        video: { label: 'Zoom / Meet', desc: 'Video 1-ke-1' },
        phone: { label: 'Telefon', desc: 'Talian terus' },
      },
      labelQuickNotes: 'Nota ringkas (pilihan)',
      placeholderQuickNotes: 'cth., 2 anak bawah umur, kondominium Mont Kiara...',
      paymentTitle: 'Pembayaran',
      methodFpxTitle: 'Perbankan FPX',
      methodFpxSub: 'Maybank2u, CIMB, PBe, RHB',
      methodCardTitle: 'Kad Kredit / Debit',
      methodCardSub: 'Visa · Mastercard',
      labelFpxBank: 'Bank Malaysia',
      labelCardHolder: 'Nama Pemegang Kad',
      labelCardNumber: 'Nombor Kad',
      labelExpiry: 'Luput',
      labelCvv: 'CVV',
      summaryEyebrow: 'Ringkasan',
      editAddOns: 'Ubah',
      baseLineSub: 'Penggubalan pakar',
      totalPayable: 'Jumlah Bayaran',
      viaFpx: (bank) => `FPX · ${bank}`,
      viaCard: 'Kad (MYR)',
      processingCta: 'Menempah pakar anda...',
      payCta: (amount) => `Bayar ${amount} & Tempah`,
      validationWarning: 'Sila isi nama, telefon dan e-mel anda.',
      reassurance: 'Pakar menghubungi anda dalam 2 jam bekerja.',
    },
    confirmation: {
      orderConfirmedMeta: (ref, amount) => `Disahkan · ${ref} · ${amount}`,
      heroTitle: 'Tempahan disahkan. Pakar anda telah ditugaskan.',
      heroBody: (name, channel, phone) =>
        `Hai ${name}, pakar kami akan menghubungi anda melalui ${channel} (${phone}) untuk menggubal Wasiat anda.`,
      stampTitle: 'DISAHKAN FIRMA PANEL',
      stampFirm: 'Messrs Lim, Rahman & Associates',
      stampSub: 'Mahkamah Tinggi Malaya · #MY-346',
      downloadPdfCta: 'Muat Turun Kit PDF',
      saveHtmlCta: 'Simpan Salinan',
      modifyAddOnsCta: 'Ubah Tambahan',
      backHomeCta: 'Utama',
      printNotice: 'Pilih "Save as PDF" pada dialog cetakan.',
      savedHtmlNotice: (file) => `Disimpan: ${file}`,
      timelineTitle: 'Langkah seterusnya',
      timeline: [
        { step: '01', title: 'Pesanan disahkan', time: 'Selesai' },
        { step: '02', title: 'Sesi ringkas 15 min', time: 'Dalam 2 jam' },
        { step: '03', title: 'Draf guaman & kelulusan', time: '1–3 hari' },
        { step: '04', title: 'Tandatangan 2 saksi', time: 'Akta Wasiat 1959' },
      ],
      checklistTitle: 'Panduan tandatangan Akta Wasiat 1959',
      checklistProgress: (d, t) => `${d}/${t}`,
      checklistSteps: [
        { id: 'prep-docs', title: 'Sediakan MyKad & nama waris', desc: 'Baki bank tepat belum diperlukan.' },
        { id: 'step-print', title: 'Cetak satu muka atas A4 putih', desc: 'Jangan buka kokot selepas tandatangan.' },
        { id: 'step-witnesses', title: 'Himpun 2 saksi dewasa bebas', desc: 'Umur 18+, BUKAN waris atau pasangan waris.' },
        { id: 'step-sign', title: 'Tandatangan dakwat basah bersama', desc: 'Pewasiat & kedua-dua saksi tanda serentak.' },
      ],
      specialistEyebrow: 'Pakar Anda',
      specialistRole: 'Perancang Harta Kanan · Kuala Lumpur',
      specialistChannel: 'Melalui',
      specialistWindow: 'Waktu',
      vaultEyebrow: 'Vault Digital Aktif',
      vaultTitle: 'Bilik Kebal Tersulit Sedia',
      vaultBody: 'Pautan jemputan akan dihantar melalui WhatsApp untuk memuat naik geran & video.',
      purchasedTitle: 'Pakej Dibeli',
      totalPaidLabel: 'Dibayar',
      verifierTitle: 'Semakan Pantas 2 Saksi',
      checkAge: 'Kedua-dua saksi berumur 18+ & waras',
      checkNotBen: 'Kedua-duanya bukan waris',
      checkNotSpouse: 'Bukan pasangan kepada waris',
      witnessOk: 'Sah di bawah Seksyen 5 & 9 Akta Wasiat 1959.',
      witnessFail: 'Tidak sah di bawah Seksyen 9 — pilih saksi bebas.',
    },
  },
};
