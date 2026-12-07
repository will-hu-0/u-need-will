# UNEEDWILL — Malaysian Digital Will & Estate Planning Platform

UNEEDWILL is a modern, concierge-first Malaysian LegalTech web application for estate planning. Instead of forcing customers through lengthy DIY legal forms, users select a plan (Conventional Will or Islamic Wasiat & Hibah), customize modular add-on boosters, submit minimal contact details for specialist drafting, and receive a post-checkout execution & witnessing guide aligned with the **Malaysian Wills Act 1959**.

---

## Key Features

- **Dual Legal Tracks**: Seamless switching between **Conventional Will** (Non-Muslim, Wills Act 1959) and **Islamic Wasiat & Hibah** (Shariah / Faraid-guided).
- **Concierge Purchase Flow**:
  1. **Package Selection & Diagnostic Quiz**: Compare Basic, Advanced, and Ultimate tiers—or use the 3-question *"Help Me Choose"* modal to get an automatic plan recommendation.
  2. **Modular Add-Ons Builder**: Combo-style add-on selection (Custody Vault, 3-Year Unlimited Rewrites, 24-Hour Law Firm Vetting, Emergency Card, Digital Legacy Vault, Estate Strategy Call, Charitable Giving Clause) with real-time MYR total calculation.
  3. **Lightweight Contact & Payment**: Minimal intake form (preferred WhatsApp / Phone / Zoom slot) paired with simulated Malaysian **FPX Online Banking** (Maybank2u, CIMB Clicks, Public Bank, RHB, etc.) and **Credit/Debit Card** checkout.
  4. **Concierge Onboarding & Witnessing Dashboard**: Order confirmation, printable execution brief, panel law firm verification badge, and a clear breakdown of the 2-witness signing rules under the Wills Act 1959.
- **Full 4-Language Support (i18n)**: Instant runtime switching between:
  - English (`EN`)
  - Traditional Chinese (`繁體`)
  - Simplified Chinese (`简体`)
  - Bahasa Melayu (`BM`)

---

## Plans & Modular Add-Ons (MYR)

### Core Packages (One-Time Fee)

| Plan | Conventional Track | Islamic Track | Price (MYR) | Target Audience |
| :--- | :--- | :--- | :---: | :--- |
| **Basic** | Basic Plan | Basic Wasiat | RM 280 | Singles & straightforward estates |
| **Advanced** *(Most Popular)* | Advanced Plan | Family Wasiat & Hibah | RM 680 | Families & property owners |
| **Ultimate** | Ultimate Plan | Private Legacy & Trust | RM 1,680 | HNWI & Sdn Bhd business owners |

### Optional Add-On Boosters

| Add-On | Price (MYR) |
| :--- | :---: |
| Lifetime Physical Custody & Safe Keeping (KL Vault) | + RM 888 |
| 3-Year Unlimited Free Rewrites | + RM 288 |
| Digital Legacy Vault & Personal Video Wishes | + RM 198 |
| 24-Hour Expedited Law Firm Vetting | + RM 150 |
| 1-on-1 Dedicated Estate Strategy Call (45 min) | + RM 120 |
| Medical Emergency Will Notification Card | + RM 50 |
| Charitable / NGO Legacy Giving Clause | Complimentary (RM 0) |

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: Newsreader (editorial serif), Inter (UI sans-serif), JetBrains Mono (tabular figures)

---

## Project Structure

```text
.
├── index.html                  # HTML entry point & Google Fonts
├── package.json                # Dependencies & npm scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite + Tailwind v4 configuration
└── src/
    ├── main.tsx                # React root mount
    ├── App.tsx                 # Top-level view state & order orchestration
    ├── index.css               # Tailwind CSS v4 import & custom font tokens
    ├── assets/images/          # Editorial hero & concierge desk photography
    ├── components/
    │   ├── Header.tsx          # Navigation bar, step progress, language switcher
    │   ├── LandingView.tsx     # Hero, trust strip, plans, comparison table, how it works
    │   ├── QuizModal.tsx       # 3-question interactive plan recommender
    │   ├── AddOnsView.tsx      # Modular add-on cards & sticky order summary
    │   ├── CheckoutView.tsx    # Concierge contact intake & FPX/Card payment
    │   └── CompletionView.tsx  # Post-checkout dashboard & Wills Act 1959 guide
    ├── data/
    │   └── malaysianDefaults.ts # Plan definitions, add-ons, FPX banks, MYR formatter
    ├── i18n/
    │   ├── LocaleContext.tsx   # React context for active locale
    │   └── translations.ts     # EN, zh-TW, zh-CN, and MS dictionaries
    └── types/
        └── will.ts             # Shared TypeScript interfaces
```

---

## Getting Started

### Prerequisites

- Node.js `>= 18`
- npm `>= 9`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on http://localhost:3000
npm run dev
```

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite dev server on port `3000` |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |

---

## Customization Notes

- **Pricing & Plans**: Edit `PLANS` and `ADD_ONS` in `src/data/malaysianDefaults.ts`.
- **Copy & Languages**: Update localized strings across all four languages in `src/i18n/translations.ts`.
- **Payment Integration**: `CheckoutView.tsx` currently simulates FPX and Card checkout for stakeholder demos. Replace the submit handler with a real Malaysian payment gateway (e.g., Billplz, Stripe FPX, or Curlec/Razorpay) before production deployment.

