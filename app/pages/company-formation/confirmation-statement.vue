<script setup lang="ts">

const pillars = [
  {
    num: '01',
    title: 'Full Statutory Review',
    description: 'Before filing, we review your SIC codes, statement of capital, shareholders, directors, and Persons with Significant Control (PSC) register.'
  },
  {
    num: '02',
    title: 'Avoid Strike-Off & Penalties',
    description: 'Late or missed Confirmation Statements are a criminal offence for directors and can trigger Companies House compulsory strike-off.'
  },
  {
    num: '03',
    title: 'ECCTA Email & Statement Ready',
    description: 'We ensure your registered email address and lawful-purpose confirmation meet current Companies House statutory rules.'
  }
]

const requirements = [
  'Company name, registration number, and Companies House authentication code',
  'Confirmation of any changes to shareholders, share transfers, or PSCs',
  'Review of current SIC business activity codes',
  'Registered email address for Companies House statutory notices'
]

const deliverables = [
  'Pre-filing review of directors, PSCs, share capital & SIC codes',
  'Electronic CS01 preparation & submission to Companies House',
  'Updated digital statutory register & filing confirmation receipt',
  'Annual deadline tracking so future CS01 filings are never missed'
]

const plans = [
  {
    name: 'One-Off CS01 Filing',
    price: '£89',
    unit: '+ £34 Companies House fee',
    audience: 'Existing UK companies needing this year’s CS01 filed',
    features: [
      'Full review of officers, shares & PSCs',
      'Electronic CS01 preparation & filing',
      'Companies House filing receipt',
      'SIC code & registered email check'
    ],
    ctaTo: '/contact'
  },
  {
    name: 'CS01 + Secretarial Retainer',
    price: '£199',
    unit: '/ year (incl. statutory fee)',
    audience: 'Companies wanting year-round register management',
    featured: true,
    features: [
      'Annual Confirmation Statement (CS01)',
      '£34 Companies House fee included',
      'Up to 3 officer/shareholder updates/year',
      'Digital statutory registers maintenance'
    ],
    ctaTo: '/corporate-services'
  },
  {
    name: 'Included in Executive+',
    price: '£699',
    unit: '+ £100 formation fee',
    audience: 'New UK companies wanting year-one prep',
    features: [
      'Full UK Ltd formation + London office',
      'Business banking pack preparation',
      'First Confirmation Statement (CS01) prep',
      '1-to-1 adviser onboarding call'
    ],
    ctaTo: '/company-formation'
  }
]

const faqs = [
  {
    q: 'When is a Confirmation Statement (CS01) due?',
    a: 'Every UK limited company (including dormant companies) must file a Confirmation Statement at least once every 12 months, within 14 days after the end of its review period.'
  },
  {
    q: 'Is the Confirmation Statement the same as Annual Accounts?',
    a: 'No. Annual Accounts report financial performance to Companies House and HMRC, whereas the Confirmation Statement (CS01) confirms non-financial company details such as directors, shareholders, share capital, and PSCs.'
  },
  {
    q: 'Can you file our Confirmation Statement even if we formed elsewhere?',
    a: 'Yes. Once we complete standard AML verification and receive your Companies House authentication code, we can review and file your CS01 promptly.'
  }
]

const { templateProps } = await useFormationPage('confirmation-statement', {
  seoTitle: 'Confirmation Statement (CS01) Filing | UK Business Experts',
  seoDescription: 'Annual UK Companies House Confirmation Statement (CS01) review and filing — verifying SIC codes, share capital, directors, and PSC registers accurately.',
  breadcrumbLabel: 'Confirmation Statement (CS01)',
  title: 'Annual Confirmation Statement (CS01)',
  subtitle: 'Every UK limited company must confirm its directors, shareholders, share capital, and PSCs at least once every 12 months. We review and file accurately on time.',
  highlights: [
    'Mandatory annual filing for active & dormant Ltds',
    'SIC code, share capital & PSC register review',
    'ECCTA registered email & lawful purpose check',
    'Prevents Companies House strike-off action'
  ],
  facts: [
    { label: 'One-off filing', value: '£89 + £34 fee' },
    { label: 'Frequency', value: 'Every 12 months' },
    { label: 'Included prep', value: 'Executive+ plans' }
  ],
  pillarsHeading: 'Keep your Companies House record accurate',
  pillarsSubtitle: 'A clean CS01 filing keeps your company in good standing with banks, suppliers, and HMRC.',
  pillars,
  requirementsTitle: 'What we need to prepare your CS01',
  requirements,
  deliverablesTitle: 'What is included in our CS01 service',
  deliverables,
  plansHeading: 'Confirmation Statement packages',
  plansSubtitle: 'Choose a single CS01 filing, annual company secretarial cover, or a new UK Executive formation.',
  plans,
  faqsHeading: 'Confirmation Statement (CS01) FAQs',
  faqs
})
</script>

<template>
  <FormationSubpageTemplate v-bind="templateProps" />
</template>
