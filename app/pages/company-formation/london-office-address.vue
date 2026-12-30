<script setup lang="ts">

const pillars = [
  {
    num: '01',
    title: '124 City Road, London EC1V',
    description: 'Use a prestigious central London commercial address as your company’s official Registered Office on the public Companies House register.'
  },
  {
    num: '02',
    title: 'Director Home Privacy',
    description: 'Use our London address as your Director & PSC Service Address so your personal residential address never appears on public records.'
  },
  {
    num: '03',
    title: 'Same-Day Digital Scanning',
    description: 'Statutory letters from HMRC, Companies House, and UK courts are opened, scanned to PDF, and emailed to you the same working day.'
  }
]

const requirements = [
  'Company name and number (or new incorporation order)',
  'Valid passport / photo ID for all directors and 25%+ PSCs',
  'Proof of residential address dated within the last 3 months',
  'Primary email address for digital mail forwarding'
]

const deliverables = [
  'Registered Office authorisation at 124 City Road, London EC1V 2NX',
  'Director & PSC Service Address for all appointed officers',
  'Same-day PDF scanning of all HMRC & Companies House mail',
  'Companies House AD01 address-change filing (for existing companies)'
]

const plans = [
  {
    name: 'London Address Only',
    price: '£199',
    unit: '/ year',
    audience: 'Existing UK companies needing an EC1V address',
    features: [
      '12 months Registered Office (EC1V 2NX)',
      'Companies House AD01 update filing',
      'Same-day HMRC & statutory mail scanning',
      'Physical forwarding available at cost'
    ],
    ctaTo: '/contact'
  },
  {
    name: 'Address + Director Privacy',
    price: '£299',
    unit: '/ year',
    audience: 'Companies wanting full officer address privacy',
    featured: true,
    features: [
      'Registered Office at 124 City Road, London',
      'Director & PSC Service Address (up to 3)',
      'Same-day PDF scan of statutory mail',
      'Annual renewal reminder & compliance support'
    ],
    ctaTo: '/contact'
  },
  {
    name: 'Included in Launch+',
    price: '£399',
    unit: '+ £100 statutory fee',
    audience: 'New UK incorporations (best value)',
    features: [
      'Full UK Ltd company formation included',
      '12 months London EC1V registered office',
      'Director service address included',
      'Digital Certificate & statutory registers'
    ],
    ctaTo: '/contact'
  }
]

const faqs = [
  {
    q: 'Can I use 124 City Road, London EC1V 2NX if my company is already registered?',
    a: 'Yes. We file form AD01 (Change of Registered Office Address) and officer service-address updates with Companies House on your behalf once AML checks are complete.'
  },
  {
    q: 'What types of mail are included in same-day scanning?',
    a: 'All official statutory mail from HMRC, Companies House, the Information Commissioner’s Office (ICO), and UK courts is scanned and emailed to you at no extra per-letter fee.'
  },
  {
    q: 'Does this satisfy Companies House’s "appropriate address" requirement?',
    a: 'Yes. Under the Economic Crime and Corporate Transparency Act, every UK company must maintain an appropriate address where documents reach the company and delivery can be acknowledged. Our staffed London EC1V office meets this standard.'
  }
]

const { templateProps } = await useFormationPage('london-office-address', {
  seoTitle: 'London Registered Office & Director Service Address | UK Business Experts',
  seoDescription: 'Protect your residential address with our 124 City Road, London EC1V 2NX registered office and director service address, including same-day digital mail scanning.',
  breadcrumbLabel: 'London Office & Address',
  title: 'London Registered Office & Director Service Address',
  subtitle: 'Keep your personal home address off public records while receiving HMRC and Companies House mail at 124 City Road, London EC1V 2NX.',
  highlights: [
    '124 City Road, London EC1V 2NX statutory address',
    'Director & PSC home address privacy',
    'Same-day PDF scanning of statutory mail',
    'Compliant with Companies House ECCTA rules'
  ],
  facts: [
    { label: 'Standalone from', value: '£199 / year' },
    { label: 'With new formation', value: 'Included in Launch+' },
    { label: 'Mail handling', value: 'Same-day scan' }
  ],
  pillarsHeading: 'Why a London EC1V statutory address matters',
  pillarsSubtitle: 'Meet UK statutory rules and protect director privacy without renting physical office space.',
  pillars,
  requirementsTitle: 'What we need to activate your address',
  requirements,
  deliverablesTitle: 'What is included with our London office',
  deliverables,
  plansHeading: 'London office & service address plans',
  plansSubtitle: 'Available as a standalone annual service for existing UK companies or bundled into our Launch, Executive, and Concierge formation packages.',
  plans,
  faqsHeading: 'London office & service address FAQs',
  faqs
})
</script>

<template>
  <FormationSubpageTemplate v-bind="templateProps" :plans="[]" />
</template>
