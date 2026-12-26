<script setup lang="ts">

const pillars = [
  {
    eyebrow: '01 · Pre-Assessment',
    title: 'Residency & Sector Screening',
    description: 'Before you incorporate, we identify which UK high-street banks, global EMIs (Wise, Airwallex, Revolut), or US/UAE fintechs fit your residency.'
  },
  {
    eyebrow: '02 · Documentation',
    title: 'KYC & Business Profile Pack',
    description: 'We organise your incorporation kit, share register, source-of-funds narrative, and sample contracts so compliance teams have zero ambiguity.'
  },
  {
    eyebrow: '03 · Multi-Currency',
    title: 'GBP, USD & EUR Rails',
    description: 'Prepare for local UK sort codes, IBANs, and US ACH routing numbers cleanly alongside Stripe or merchant acquiring readiness.'
  }
]

const bandBullets = [
  'Certificate of Incorporation, Articles & up-to-date Share Register',
  'Passport & address proof (under 3 months) for all 25%+ UBOs',
  'Clear business activity summary, website compliance & volume forecast',
  'Source-of-funds narrative & sample client/supplier agreements'
]

const plans = [
  {
    name: 'EMI Readiness Pack',
    audience: 'UK & EU digital business accounts',
    price: '£249',
    unit: 'one-off',
    features: [
      'Residency & sector eligibility screening',
      'Provider matching (Wise, Airwallex, Revolut, Payoneer)',
      'KYC & business profile review',
      'Website compliance checklist for fintech approval'
    ]
  },
  {
    name: 'Cross-Border Banking Prep',
    audience: 'UK, US, UAE & HK multi-rail setup',
    price: '£495',
    unit: 'one-off',
    featured: true,
    features: [
      'Everything in EMI Readiness Pack',
      'Source-of-funds & UBO structure narrative',
      'US Mercury / Relay or UAE Wio preparation',
      '1-to-1 adviser onboarding call before submission'
    ]
  },
  {
    name: 'Executive Formation + Banking',
    audience: 'UK Ltd formation + banking prep',
    price: '£699',
    unit: '+ statutory fee',
    features: [
      'Full UK Limited Company formation',
      '12 months London EC1V registered office',
      'Private adviser consultation',
      'Complete business bank application pack'
    ]
  }
]

const steps = [
  { num: '01', time: 'Day 1', title: 'Profile check', desc: 'Review your nationality, residence, sector, and expected payment corridors.' },
  { num: '02', time: 'Days 2–3', title: 'Pack assembly', desc: 'Prepare corporate documents, UBO chart, and source-of-funds narrative.' },
  { num: '03', time: 'Days 4–7', title: 'Guided submission', desc: 'Submit to matched EMIs or banks with clean, consistent KYC answers.' },
  { num: '04', time: 'Live', title: 'Rails active', desc: 'Activate GBP, USD, and EUR receiving accounts and connect bookkeeping.' }
]

const faqs = [
  {
    q: 'Can you guarantee a business bank account will be approved?',
    a: 'No. Every bank and EMI makes independent risk and compliance decisions. We assess your profile before incorporation and prepare a clean application pack to maximise approval.'
  },
  {
    q: 'What is the difference between a UK high-street bank and an EMI?',
    a: 'EMIs (such as Wise Business or Airwallex) provide UK sort codes, account numbers, and multi-currency IBANs with faster remote onboarding for non-resident directors, whereas traditional high-street banks usually require UK residency or in-person branch visits.'
  },
  {
    q: 'Can a US LLC open a US account without visiting the USA?',
    a: 'Yes. US LLCs with an IRS EIN commonly onboard remotely with fintech providers such as Mercury, Relay, or Wise Business.'
  }
]

const { templateProps } = await useAdvisoryPage('bank-account-assistance', {
  seoTitle: 'Business Bank Account Assistance & EMI Preparation | UK Business Experts',
  seoDescription: 'Realistic business banking & EMI onboarding preparation for UK, US, UAE, and Hong Kong companies formed by non-resident founders.',
  eyebrow: 'Advisory · Business Banking',
  heroTitle: 'Bank account preparation without false guarantees',
  heroSubtitle: 'Banks and payment institutions make independent compliance decisions. We assess your residency, sector, and transaction profile first, then prepare a complete onboarding pack.',
  pillarsEyebrow: 'How We Help',
  pillarsHeading: 'Compliance-ready banking preparation',
  pillars,
  bandEyebrow: 'Onboarding Readiness',
  bandTitle: 'What compliance reviewers check first',
  bandSubtitle: 'Having these four items aligned before applying prevents avoidable KYC rejections.',
  bandBullets,
  plansEyebrow: 'Fixed-Fee Preparation',
  plansHeading: 'Banking readiness packages',
  plans,
  stepsEyebrow: 'Process',
  stepsHeading: 'From screening to active payment rails',
  steps,
  faqsEyebrow: 'Banking FAQs',
  faqsHeading: 'Questions founders ask about business banking',
  faqs
})
</script>

<template>
  <AdvisoryPageTemplate v-bind="templateProps" />
</template>
