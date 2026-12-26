<script setup lang="ts">

const pillars = [
  {
    num: '01',
    title: 'Corporate Shareholder Filing',
    description: 'We handle corporate-shareholder Companies House filings where an overseas parent entity owns 100% of the UK subsidiary shares.'
  },
  {
    num: '02',
    title: 'London Statutory Presence',
    description: 'Establish an immediate central London EC1V registered office for HMRC, Companies House, and UK commercial contracts.'
  },
  {
    num: '03',
    title: 'VAT, EORI & Payroll Ready',
    description: 'Transition smoothly from incorporation into UK VAT registration, GB EORI numbers, and UK PAYE employer setup when hiring locally.'
  }
]

const requirements = [
  'Certificate of Incorporation & Good Standing of the overseas parent',
  'Parent company register of directors and 25%+ UBOs (translated if non-English)',
  'Board resolution authorising formation of the UK subsidiary',
  'Passport & proof of address for UK subsidiary directors and UBOs'
]

const deliverables = [
  'Wholly-owned UK Ltd subsidiary registered within 24–48 hours',
  'Certificate of Incorporation & corporate share certificate issued to parent',
  'London EC1V registered office & same-day statutory mail scanning',
  'Optional UK bank / EMI onboarding pack, VAT & EORI registration'
]

const plans = [
  {
    name: 'Subsidiary Launch',
    price: '£399',
    unit: '+ £100 statutory fee',
    audience: 'Overseas parent entering the UK market',
    features: [
      'UK Ltd incorporation with corporate shareholder',
      '12 months London EC1V registered office',
      'Digital Certificate & share certificate',
      'Statutory registers & PSC recording'
    ],
    ctaTo: '/contact'
  },
  {
    name: 'Subsidiary Executive',
    price: '£699',
    unit: '+ £100 statutory fee',
    audience: 'Subsidiaries requiring UK banking & KYC prep',
    featured: true,
    features: [
      'Everything in Subsidiary Launch',
      'Corporate group KYC & banking pack prep',
      '1-to-1 London adviser onboarding call',
      'First Confirmation Statement (CS01) prep'
    ],
    ctaTo: '/contact'
  },
  {
    name: 'Subsidiary Concierge',
    price: '£899',
    unit: '+ £100 statutory fee',
    audience: 'Trading subsidiaries needing VAT & EORI',
    features: [
      'Everything in Subsidiary Executive',
      'UK VAT & GB EORI registration',
      'Corporation Tax (UTR) activation support',
      'Dedicated London account manager'
    ],
    ctaTo: '/contact'
  }
]

const faqs = [
  {
    q: 'What is the difference between a UK subsidiary and a UK branch?',
    a: 'A UK subsidiary is a separate UK legal entity (Private Limited Company) owned by your overseas parent, which ring-fences UK liabilities and is generally preferred by UK banks, landlords, and enterprise clients.'
  },
  {
    q: 'Do any directors of the UK subsidiary need to live in the UK?',
    a: 'No. All directors of a UK subsidiary may reside overseas, provided identity verification and AML checks are completed.'
  },
  {
    q: 'Can you help with UK VAT and EORI after the subsidiary is formed?',
    a: 'Yes. We handle UK VAT registration, GB EORI numbers for goods imports/exports, and ongoing UK bookkeeping and Corporation Tax returns.'
  }
]

const { templateProps } = await useFormationPage('overseas-subsidiaries', {
  seoTitle: 'Overseas Subsidiaries — Expand Into the UK | UK Business Experts',
  seoDescription: 'Establish a wholly-owned UK subsidiary of your overseas parent company with corporate shareholder KYC, London registered office, and VAT/EORI onboarding.',
  breadcrumbLabel: 'Overseas Subsidiaries',
  title: 'Subsidiaries of Overseas Companies',
  subtitle: 'Expand your existing overseas parent company into the United Kingdom with a wholly-owned UK limited subsidiary, London address, and VAT/banking readiness.',
  highlights: [
    '100% owned by your overseas parent company',
    'Separate UK legal liability ring-fencing',
    'Corporate shareholder KYC & resolution support',
    'Optional UK VAT, EORI & PAYE registration'
  ],
  facts: [
    { label: 'Starting fee', value: 'from £399' },
    { label: 'Filing speed', value: '24–48 hours' },
    { label: 'Parent ownership', value: 'Up to 100%' }
  ],
  pillarsHeading: 'Built for international groups entering the UK',
  pillarsSubtitle: 'Give UK customers, suppliers, and banks a credible UK limited entity backed by your overseas parent.',
  pillars,
  requirementsTitle: 'Parent & KYC documents required',
  requirements,
  deliverablesTitle: 'Included in your subsidiary setup',
  deliverables,
  plansHeading: 'UK subsidiary formation packages',
  plansSubtitle: 'Choose the level of London office, banking preparation, and tax registration your UK launch requires.',
  plans,
  faqsHeading: 'Overseas subsidiary FAQs',
  faqs
})
</script>

<template>
  <FormationSubpageTemplate v-bind="templateProps" />
</template>
