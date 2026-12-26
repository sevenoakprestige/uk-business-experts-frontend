<script setup lang="ts">

const pillars = [
  {
    eyebrow: '01 · Reconciliations',
    title: 'Multi-Currency Bank & EMI Feeds',
    description: 'Clean monthly reconciliation across UK high-street banks, Wise, Revolut Business, Airwallex, Tide, and Stripe payouts.'
  },
  {
    eyebrow: '02 · Ledger Hygiene',
    title: 'Invoices, Receipts & Expenses',
    description: 'Every supplier bill, SaaS subscription, and receipt categorised accurately in FreeAgent (£20/mo) or Xero.'
  },
  {
    eyebrow: '03 · Visibility',
    title: 'Monthly Profit & Tax Reserves',
    description: 'Know your real gross margin, director loan balance, and upcoming Corporation Tax reserve before year-end.'
  }
]

const bandBullets = [
  'FreeAgent multi-currency ledger (£20/month through us) or your own Xero',
  'GBP, USD, and EUR foreign exchange gain/loss tracking',
  'Receipt and transaction queries handled for you',
  'Seamless handover to year-end statutory accounts & CT600'
]

const plans = [
  {
    name: 'Up to 25 tx / month',
    audience: 'Added to Essential (£89/mo) or included in Managed (£1,699/yr)',
    price: '£89',
    unit: '/month (no VAT added)',
    features: [
      'Monthly bank & payment feed reconciliation',
      'Monthly record updates',
      'Receipt and transaction queries handled',
      'Year-end accountant-ready trial balance'
    ]
  },
  {
    name: 'Up to 50 tx / month',
    audience: 'Added to Essential (£119/mo) or included in Managed Plus (£2,199/yr)',
    price: '£119',
    unit: '/month (no VAT added)',
    featured: true,
    features: [
      'Everything in Up to 25 transactions',
      'Multi-currency & payment-processor clearing',
      'Monthly record updates & reconciliations',
      'VAT-ready coding & quarterly review'
    ]
  },
  {
    name: 'Up to 100 tx / month',
    audience: 'Higher-volume companies (100+ tx quoted to volume)',
    price: '£159',
    unit: '/month (no VAT added)',
    features: [
      'Everything in Up to 50 transactions',
      'Up to 100 monthly recordable transactions',
      'E-commerce payout & fee breakdown',
      'Priority coordination with your accounting team'
    ]
  }
]

const steps = [
  { num: '01', time: 'Day 1', title: 'Transaction review', desc: 'We review your bank accounts, payment processors, and monthly volume.' },
  { num: '02', time: 'Week 1', title: 'Cloud ledger setup', desc: 'Connect FreeAgent (£20/mo) or Xero with bank feeds and receipt inbox.' },
  { num: '03', time: 'Monthly', title: 'Reconciliation', desc: 'Transactions matched, FX differences posted, and missing invoices flagged.' },
  { num: '04', time: 'Month-end', title: 'Clear figures', desc: 'Receive a concise P&L, cash summary, and Corporation Tax estimate.' }
]

const faqs = [
  {
    q: 'Do I need UK bookkeeping if I have an accountant at year-end?',
    a: 'Keeping monthly books clean avoids expensive year-end clean-up fees, prevents missed deductible expenses, and ensures your VAT returns and dividend decisions are based on accurate figures.'
  },
  {
    q: 'Can you handle USD and EUR accounts alongside GBP?',
    a: 'Yes. Many non-resident UK companies collect USD or EUR via Wise, Mercury, or Stripe. We reconcile multi-currency accounts and post HMRC-compliant FX conversions.'
  },
  {
    q: 'Can I switch my existing bookkeeping to you mid-year?',
    a: 'Yes. We catch up any backlog months and take over smoothly from your current provider or spreadsheet.'
  }
]

const { templateProps } = await useAdvisoryPage('bookkeeping', {
  seoTitle: 'Managed UK Bookkeeping for International Founders | UK Business Experts',
  seoDescription: 'Monthly cloud bookkeeping, multi-currency bank & Stripe reconciliations, and clear management figures for UK Limited Companies.',
  eyebrow: 'Advisory · Bookkeeping',
  heroTitle: 'Managed UK Bookkeeping for International Founders',
  heroSubtitle: 'Monthly bank reconciliations, multi-currency payment clearing, and clean cloud ledgers — keeping your UK company audit-ready year-round.',
  pillarsEyebrow: 'What We Handle',
  pillarsHeading: 'Accurate books without spreadsheet guesswork',
  pillars,
  bandEyebrow: 'Built for Remote Directors',
  bandTitle: 'Clean records across every currency and payment rail',
  bandSubtitle: 'Whether you sell SaaS globally or trade physical goods into the UK, your ledger stays reconciled every month.',
  bandBullets,
  plansEyebrow: 'Fixed Monthly Retainers',
  plansHeading: 'Bookkeeping plans scaled to your volume',
  plans,
  stepsEyebrow: 'Onboarding',
  stepsHeading: 'Live in four simple steps',
  steps,
  faqsEyebrow: 'Bookkeeping FAQs',
  faqsHeading: 'Common questions on UK bookkeeping',
  faqs
})
</script>

<template>
  <AdvisoryPageTemplate v-bind="templateProps" />
</template>
