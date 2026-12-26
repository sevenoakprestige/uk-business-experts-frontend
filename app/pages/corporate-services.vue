<script setup lang="ts">

const pillars = [
  {
    eyebrow: '01 · London Address',
    title: 'Registered Office (EC1V 2NX)',
    description: 'Use 124 City Road, London as your official statutory address with prompt digital scanning of all Companies House and HMRC mail.'
  },
  {
    eyebrow: '02 · Director Privacy',
    title: 'Director Service Address',
    description: 'Keep your personal home address off the public Companies House register while remaining fully compliant with UK company law.'
  },
  {
    eyebrow: '03 · Secretarial',
    title: 'Registers, Shares & Filings',
    description: 'Confirmation Statements (CS01), share allotments/transfers, director appointments, and Certificate of Good Standing requests.'
  }
]

const bandBullets = [
  '124 City Road, London EC1V 2NX prestigious Tech City address',
  'Same-day PDF scanning & email forwarding of statutory government post',
  'Optional international courier forwarding for physical bank cards & letters',
  'Electronic statutory registers (members, directors, PSCs) maintained'
]

const plans = [
  {
    name: 'Registered Office',
    audience: 'Statutory London company address',
    price: '£199',
    unit: '/year + VAT',
    features: [
      '124 City Road, London EC1V 2NX registered office',
      'Companies House & HMRC mail scanned to PDF',
      'Address change (AD01) filing included',
      'Zero hidden per-letter scan fees for statutory post'
    ]
  },
  {
    name: 'Address + Privacy Bundle',
    audience: 'Registered office + Director service address',
    price: '£299',
    unit: '/year + VAT',
    featured: true,
    features: [
      'Everything in Registered Office',
      'Director & PSC service address privacy',
      'General business mail forwarding option',
      'Annual Confirmation Statement (CS01) prep'
    ]
  },
  {
    name: 'Full Secretarial Retainer',
    audience: 'Ongoing company administration',
    price: '£599',
    unit: '/year + VAT',
    features: [
      'Everything in Address + Privacy Bundle',
      'Annual CS01 filing & statutory fee guidance',
      'Up to 4 company changes/year (officers, shares, SIC)',
      'Certificate of Good Standing / apostille coordination'
    ]
  }
]

const steps = [
  { num: '01', time: 'Same day', title: 'Select service', desc: 'Choose your London address or secretarial tier and complete KYC.' },
  { num: '02', time: '24 hours', title: 'Companies House update', desc: 'We file AD01 / CH01 updates or include the address in your new formation.' },
  { num: '03', time: 'Ongoing', title: 'Digital mailroom', desc: 'Official post is opened, scanned cleanly, and emailed directly to you.' },
  { num: '04', time: 'Annual', title: 'CS01 & registers', desc: 'Statutory registers and annual Confirmation Statements kept up to date.' }
]

const faqs = [
  {
    q: 'Can I use 124 City Road as my registered office if my company is already formed?',
    a: 'Yes. We file Form AD01 at Companies House on your behalf once standard AML verification is complete.'
  },
  {
    q: 'Does a Director Service Address hide my home address from the public?',
    a: 'Yes. Your service address appears on the public Companies House register, while your residential address is held privately by Companies House for statutory use only.'
  },
  {
    q: 'How quickly is official mail forwarded?',
    a: 'Statutory letters from Companies House and HMRC are scanned to PDF and emailed within one working day of receipt.'
  }
]

const { templateProps } = await useAdvisoryPage('corporate-services', {
  seoTitle: 'UK Corporate Services & London Registered Office | UK Business Experts',
  seoDescription: '124 City Road London EC1V registered office, director service address, statutory registers, Confirmation Statements, and company secretarial.',
  eyebrow: 'Advisory · Corporate Services',
  heroTitle: 'London Registered Office & Company Secretarial',
  heroSubtitle: 'Protect your residential privacy with our 124 City Road, London EC1V 2NX address and keep your statutory registers and Companies House filings in order.',
  pillarsEyebrow: 'Corporate Administration',
  pillarsHeading: 'Central London presence with digital mailroom',
  pillars,
  bandEyebrow: '124 City Road, London',
  bandTitle: 'Built for non-resident & privacy-conscious directors',
  bandSubtitle: 'Every UK company requires a physical UK registered office. We pair a credible London address with prompt digital mail scanning.',
  bandBullets,
  plansEyebrow: 'Annual Packages',
  plansHeading: 'Address and secretarial plans',
  plans,
  stepsEyebrow: 'Setup',
  stepsHeading: 'Active within 24 hours',
  steps,
  faqsEyebrow: 'Corporate Services FAQs',
  faqsHeading: 'Common questions on London addresses & secretarial',
  faqs
})
</script>

<template>
  <AdvisoryPageTemplate v-bind="templateProps" />
</template>
