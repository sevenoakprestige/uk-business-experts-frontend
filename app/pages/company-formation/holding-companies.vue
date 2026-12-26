<script setup lang="ts">

const pillars = [
  {
    num: '01',
    title: 'Clean Group Ownership',
    description: 'Separate operating risk from group equity, intellectual property, and real-estate assets by placing them inside a dedicated parent holding entity.'
  },
  {
    num: '02',
    title: 'Dividend & Treaty Efficiency',
    description: 'Benefit from the UK Substantial Shareholding Exemption (SSE) on qualifying disposals and the UK’s extensive double-taxation treaty network.'
  },
  {
    num: '03',
    title: 'Bespoke Share Classes',
    description: 'Configure ordinary, preference, or alphabet shares and tailored Articles of Association before subsidiary acquisitions or investor rounds.'
  }
]

const requirements = [
  'Proposed holding company name and group structure diagram',
  'Details of all individual directors and 25%+ beneficial owners (PSCs)',
  'Intended subsidiaries, shareholdings, or IP assets to be held',
  'Preferred share capital split and voting rights (standard or bespoke)'
]

const deliverables = [
  'Electronic Companies House incorporation within 24–48 hours',
  'Certificate of Incorporation, Memorandum & tailored Articles',
  'Share certificates, statutory registers & PSC register setup',
  'London EC1V registered office & director service address (Launch+)'
]

const plans = [
  {
    name: 'UK Holding Launch',
    price: '£399',
    unit: '+ £100 statutory fee',
    audience: 'Single-founder or family holding company',
    features: [
      'UK Ltd incorporation (24–48 hours)',
      '12 months London EC1V registered office',
      'Director service address privacy',
      'Digital share certificates & registers'
    ],
    ctaTo: '/contact'
  },
  {
    name: 'Group Structure Executive',
    price: '£699',
    unit: '+ £100 statutory fee',
    audience: 'Multi-shareholder or cross-border groups',
    featured: true,
    features: [
      'Everything in UK Holding Launch',
      '1-to-1 structuring & banking prep call',
      'Custom share class & Articles review',
      'First Confirmation Statement (CS01) prep'
    ],
    ctaTo: '/contact'
  },
  {
    name: 'International Holding',
    price: 'Written Quote',
    unit: 'UK / UAE / SG / MT',
    audience: 'Cross-border parent-subsidiary structures',
    features: [
      'Jurisdiction comparison & written scope',
      'Corporate shareholder KYC coordination',
      'Subsidiary incorporation bundle',
      'Ongoing UK accounting & tax partner intro'
    ],
    ctaTo: '/contact'
  }
]

const faqs = [
  {
    q: 'Can a non-UK resident own and direct a UK holding company?',
    a: 'Yes. UK law imposes no residency or nationality requirement on directors or shareholders of a UK Private Company Limited by Shares.'
  },
  {
    q: 'Does a UK holding company need to trade actively?',
    a: 'No. A pure holding company can simply hold shares in subsidiaries or intellectual property. However, statutory annual accounts and a Confirmation Statement are still required.'
  },
  {
    q: 'Can we use a UK holding company to own overseas subsidiaries?',
    a: 'Yes. A UK Ltd can hold shares in US LLCs, UAE companies, EU entities, or Asian subsidiaries, subject to local corporate registration rules in each country.'
  }
]

const { templateProps } = await useFormationPage('holding-companies', {
  seoTitle: 'UK & International Holding Companies | UK Business Experts',
  seoDescription: 'Incorporate a UK or international holding company to own subsidiaries, IP, or shareholdings cleanly with bespoke Articles and London registered office.',
  breadcrumbLabel: 'Holding Companies',
  title: 'UK & International Holding Companies',
  subtitle: 'Incorporate a clean parent holding entity in the UK, UAE, Singapore, or Malta to own subsidiaries, intellectual property, or group investments.',
  highlights: [
    '100% foreign ownership permitted',
    'Bespoke share classes & Articles available',
    'London EC1V registered office included in Launch+',
    '24–48 hour UK Companies House filing'
  ],
  facts: [
    { label: 'Starting fee', value: 'from £399' },
    { label: 'Turnaround', value: '24–48 hours' },
    { label: 'Jurisdictions', value: 'UK / UAE / SG / MT' }
  ],
  pillarsHeading: 'Why founders use a dedicated holding company',
  pillarsSubtitle: 'Ring-fence valuable group assets from day-to-day operating liabilities while simplifying multi-entity governance.',
  pillars,
  requirementsTitle: 'What we need to get started',
  requirements,
  deliverablesTitle: 'What is included in your setup',
  deliverables,
  plansHeading: 'Holding company formation options',
  plansSubtitle: 'Clear, fixed-fee incorporation packages with optional bespoke Articles and multi-jurisdiction coordination.',
  plans,
  faqsHeading: 'Holding company FAQs',
  faqs
})
</script>

<template>
  <FormationSubpageTemplate v-bind="templateProps" />
</template>
