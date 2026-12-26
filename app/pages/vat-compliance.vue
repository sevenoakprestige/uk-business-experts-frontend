<script setup lang="ts">

const pillars = [
  {
    eyebrow: '01 · VAT & MTD',
    title: 'UK VAT Registration & Returns',
    description: 'Mandatory or voluntary UK VAT registration plus quarterly Making Tax Digital (MTD) submissions via HMRC-recognised software.'
  },
  {
    eyebrow: '02 · Import / Export',
    title: 'GB EORI & Customs Readiness',
    description: 'Obtain your GB EORI number for importing or exporting goods, paired with postponed VAT accounting (PVA) guidance.'
  },
  {
    eyebrow: '03 · Statutory Filings',
    title: 'PAYE & Confirmation Statements',
    description: 'Employer PAYE scheme registration, annual CS01 Confirmation Statements, and PSC register updates at Companies House.'
  }
]

const bandBullets = [
  'Threshold monitoring (£90,000 UK taxable turnover) & voluntary VAT advice',
  'Overseas seller / non-established taxable person (NETP) VAT rules',
  'Postponed VAT Accounting (PVA) setup for UK importers',
  'HMRC VAT inspection & query response support'
]

const plans = [
  {
    name: 'VAT Registration',
    audience: '£100 with an accounting plan · £144 standalone',
    price: '£100',
    unit: 'with plan (£144 standalone · no VAT)',
    features: [
      'UK VAT registration application & HMRC follow-up',
      'NETP / non-resident taxable person assessment',
      'Amazon FBA & Shopify stock location check',
      'MTD software connection guidance'
    ]
  },
  {
    name: 'Quarterly MTD VAT',
    audience: 'Ongoing quarterly VAT compliance',
    price: '£119',
    unit: '/quarter (no VAT added)',
    featured: true,
    features: [
      'Quarterly Making Tax Digital (MTD) VAT returns',
      'Input VAT & import C79 / PVA statement checks',
      'HMRC payment deadline reminders',
      'Zero-rated export evidence checklist'
    ]
  },
  {
    name: 'PAYE & Payroll',
    audience: 'Monthly RTI submissions (£10/employee · £16 pension)',
    price: '£39',
    unit: 'from /month (no VAT added)',
    features: [
      'PAYE scheme setup & monthly RTI submissions',
      'Director salary & payslip administration',
      'Additional employee £10/mo · pension £16/mo',
      'Dividend declaration paperwork (£39/declaration)'
    ]
  }
]

const steps = [
  { num: '01', time: 'Day 1', title: 'Liability check', desc: 'Confirm whether UK VAT registration is mandatory, voluntary, or NETP-triggered.' },
  { num: '02', time: 'Week 1', title: 'HMRC submission', desc: 'Prepare and submit your VAT1 and EORI applications with supporting evidence.' },
  { num: '03', time: 'Weeks 2–4', title: 'VAT number issued', desc: 'Receive your 9-digit UK VAT number and activate MTD digital links.' },
  { num: '04', time: 'Quarterly', title: 'Returns filed', desc: 'Review figures before each quarter deadline and file cleanly with HMRC.' }
]

const faqs = [
  {
    q: 'When does a non-UK resident company have to register for UK VAT?',
    a: 'If your UK company has a UK establishment, the mandatory threshold is £90,000 in rolling 12-month taxable turnover. If you are a Non-Established Taxable Person (NETP) making taxable supplies in the UK, there is no £90,000 threshold — registration is required from your first taxable UK sale.'
  },
  {
    q: 'What is a GB EORI number and do I need one?',
    a: 'An Economic Operators Registration and Identification (EORI) number starting with GB is mandatory before moving physical goods into or out of Great Britain.'
  },
  {
    q: 'What is Making Tax Digital (MTD) for VAT?',
    a: 'All UK VAT-registered businesses must keep digital VAT records and submit VAT returns using MTD-compatible software rather than the old HMRC web portal.'
  }
]

const { templateProps } = await useAdvisoryPage('vat-compliance', {
  seoTitle: 'UK VAT Registration, MTD Returns & Compliance | UK Business Experts',
  seoDescription: 'UK VAT registration, quarterly Making Tax Digital (MTD) returns, GB EORI numbers, PAYE, and Companies House statutory compliance.',
  eyebrow: 'Advisory · VAT & Compliance',
  heroTitle: 'UK VAT, EORI & Statutory Compliance',
  heroSubtitle: 'Navigate UK VAT thresholds, Making Tax Digital quarterly returns, GB EORI numbers, and Companies House statutory filings without HMRC penalties.',
  pillarsEyebrow: 'Compliance Scope',
  pillarsHeading: 'Stay ahead of HMRC and Companies House deadlines',
  pillars,
  bandEyebrow: 'Cross-Border Rules',
  bandTitle: 'Clear guidance for UK & non-established businesses',
  bandSubtitle: 'VAT rules differ depending on whether you sell digital services, UK-stored inventory, or B2B consulting.',
  bandBullets,
  plansEyebrow: 'Transparent Fees',
  plansHeading: 'Registration and ongoing compliance packages',
  plans,
  stepsEyebrow: 'Process',
  stepsHeading: 'From registration to quarterly MTD filing',
  steps,
  faqsEyebrow: 'VAT & Compliance FAQs',
  faqsHeading: 'Frequently asked VAT & EORI questions',
  faqs
})
</script>

<template>
  <AdvisoryPageTemplate v-bind="templateProps" />
</template>
