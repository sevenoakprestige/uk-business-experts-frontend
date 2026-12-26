import type { BlogPost, FaqItem, Jurisdiction, ServiceItem, SiteSettings } from '~/types'

export const SITE_SETTINGS: SiteSettings = {
  companyName: 'UK Business Experts',
  legalName: 'UK Business Experts Ltd',
  companyNumber: '17359654',
  companiesHouseUrl: 'https://find-and-update.company-information.service.gov.uk/company/17359654',
  email: 'advisory@ukbusinessexperts.com',
  whatsapp: '+44 7883 307447',
  whatsappNumber: '+44 7883 307447',
  whatsappUrl: 'https://wa.me/447883307447',
  telephone: '+44 20 4509 1200',
  telephoneDisplay: '+44 20 4509 1200',
  telephoneHref: 'tel:+442045091200',
  address: '124 City Road, London, EC1V 2NX, United Kingdom',
  hours: 'Mon–Fri 09:00–18:00 GMT'
}

export const UK_PACKAGES = [
  {
    id: 'uk-launch',
    name: 'Launch',
    badge: '',
    price: '£299',
    feeNote: '£100 Companies House statutory fee included',
    description: 'Your UK company, properly set up with a London address. For founders who will verify their own identity.',
    stripePaymentLink: 'https://buy.stripe.com/test_uk_launch',
    isPopular: false,
    features: [
      { text: 'UK private limited company formation (£100 CH fee included)', included: true, bold: false },
      { text: 'Adviser review before filing (name, SIC code, shares, officers)', included: true, bold: false },
      { text: 'London registered office & director service address, 12 months', included: true, bold: false },
      { text: 'Certificate, articles & share certificates (PDF)', included: true, bold: false },
      { text: 'Director ID verification (ACSP) & banking readiness', included: false, bold: false }
    ]
  },
  {
    id: 'uk-complete',
    name: 'Complete',
    badge: 'Best Value',
    price: '£399',
    feeNote: '£100 Companies House statutory fee included',
    description: 'Everything in Launch, plus the two steps where overseas founders usually get stuck.',
    stripePaymentLink: 'https://buy.stripe.com/test_uk_complete',
    isPopular: true,
    features: [
      { text: 'Everything in Launch', included: true, bold: true },
      { text: 'Identity verification for one director (authorised ACSP partner)', included: true, bold: false },
      { text: 'Banking & EMI readiness (profile & application prepared)', included: true, bold: false },
      { text: 'Priority handling of your file', included: true, bold: false },
      { text: 'One adviser on WhatsApp from first message to company live', included: true, bold: false }
    ]
  }
]

export const JURISDICTIONS: Jurisdiction[] = [
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    officialName: 'Private Company Limited by Shares (Ltd)',
    region: 'Europe',
    flagCode: 'gb',
    photoUrl: '/img/photos/gb.jpg',
    startingPrice: 'from £299',
    currency: 'GBP',
    timeline: '24–48 hours',
    summary: 'Form a UK limited company without travelling. From £299, with the £100 Companies House fee and a London registered office included.',
    heroSubtitle: 'Form a UK limited company without travelling. From £299, with the £100 Companies House fee and a London registered office included. An adviser checks everything before it is filed.',
    isCoreEight: true,
    highlights: [
      '£100 Companies House fee included',
      'London registered office (12 months)',
      'Director service address (12 months)',
      'Adviser review before filing'
    ],
    formationDetails: {
      entityType: 'Private Company Limited by Shares (Ltd)',
      taxSummary: '19%–25% UK Corporation Tax on UK-attributable profits; VAT threshold £90,000.',
      residencyRule: 'Directors and shareholders may reside anywhere in the world.',
      remoteSetup: '100% remote incorporation and digital Companies House certificates.'
    },
    requirements: [
      'Proposed company name (checked against Companies House register)',
      'At least one director (16+ years old, any nationality)',
      'At least one shareholder (individual or corporate)',
      'UK registered office address (included in Launch & Complete packages)',
      'SIC code(s) describing business activity'
    ],
    documents: [
      'Valid passport or national photo ID for all directors and PSCs (25%+ owners)',
      'Proof of residential address dated within the last 3 months',
      'Completed AML / KYC onboarding questionnaire'
    ],
    processSteps: [
      { step: '01', title: 'Package & Name Check', description: 'Select your UK package and confirm company name availability.', duration: 'Same day' },
      { step: '02', title: 'Identity & AML Verification', description: 'Complete digital KYC checks for directors and beneficial owners.', duration: '1–2 hours' },
      { step: '03', title: 'Companies House Filing', description: 'We prepare IN01, Memorandum & Articles and file electronically.', duration: '24–48 hours' },
      { step: '04', title: 'Certificates & Banking Prep', description: 'Receive digital Incorporation Certificate, share certificates, and bank prep.', duration: 'Immediate on approval' }
    ],
    packages: [
      {
        id: 'uk-launch',
        name: 'Launch',
        price: '£299',
        billingCycle: 'one-off',
        description: 'Formation + 12 months London registered office & director service address (£100 Companies House fee included).',
        features: [
          '£100 Companies House statutory fee included',
          'Digital Certificate, Memorandum & Articles',
          '12 months London EC1V registered office',
          'Director service address privacy & mail scan'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_uk_launch'
      },
      {
        id: 'uk-complete',
        name: 'Complete',
        badge: 'Best Value',
        price: '£399',
        billingCycle: 'one-off',
        description: 'Everything in Launch plus 1 director identity verification and business banking readiness file.',
        features: [
          'Everything in Launch (£100 gov. fee included)',
          '1 director identity verification (additional £74 each)',
          'Business banking & EMI readiness dossier',
          'Formed, or refunded guarantee'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_uk_complete',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'uk-1', category: 'Company Formation', question: "Can I register a UK company if I don't live in the UK?", answer: 'Yes. There is no residency or nationality requirement to be a director or shareholder of a UK private limited company. You need a UK registered office address, which both our packages include for 12 months, and every director must verify their identity.' },
      { id: 'uk-2', category: 'Company Formation', question: 'How much does it cost, all in?', answer: 'Launch is £299 and Complete is £399. Both include the £100 Companies House incorporation fee and a London registered office and director service address for 12 months. No VAT is added. Additional directors\' ID verification is £74 each.' },
      { id: 'uk-3', category: 'Company Formation', question: 'How long does registration take?', answer: 'Most companies are incorporated within 24–48 hours once identity checks are complete and Companies House accepts the application. Preparing documents and verifying identity usually takes a few days before that.' },
      { id: 'uk-4', category: 'Compliance', question: 'Do all directors need to verify their identity?', answer: 'Yes. Since 18 November 2025 every new director must verify their identity before Companies House accepts the incorporation. Complete includes this for one director through our authorised ACSP partner; additional directors cost £74 each, or £0 if they already have a personal code.' },
      { id: 'uk-5', category: 'Banking', question: 'Can you guarantee a UK bank account?', answer: 'No one honestly can. Banks and payment providers decide independently. Complete includes preparation of your business profile and application for a suitable provider, which gives you the strongest possible application.' },
      { id: 'uk-6', category: 'Visas', question: 'Does owning a UK company let me live or work in the UK?', answer: 'No. Owning or directing a UK company does not grant any immigration rights. Visas are a separate matter.' },
      { id: 'uk-7', category: 'Tax', question: 'Where will my company pay tax?', answer: 'A UK company is generally UK tax resident, but where it is managed and controlled can also matter. If you run the company from another country, check your position with a tax adviser in that country. We can introduce you to one.' },
      { id: 'uk-8', category: 'Renewals', question: 'What does it cost after the first year?', answer: 'Every UK company files annual accounts, a Corporation Tax return and a Confirmation Statement (£50 Companies House fee). If you keep our London addresses, the registered office renews at £59 a year and the director service address at £35 a year.' }
    ],
    comparison: {
      heading: 'The £100 route versus the done-for-you route',
      subtitle: 'See what is included when filing directly versus instructing our London team.',
      columns: ['Item', 'Direct DIY (£100)', 'Launch (£299)', 'Complete (£399)'],
      rows: [
        ['£100 Companies House fee', 'Paid separately', 'Included', 'Included'],
        ['London registered office (12 mo)', 'Not included', 'Included', 'Included'],
        ['Director service address privacy', 'Home address public', 'Included', 'Included'],
        ['Director ID verification', 'Self-managed', 'Optional (£74)', '1 Director Included'],
        ['Banking & EMI readiness file', 'Not included', 'Optional (£300)', 'Included']
      ]
    },
    guarantee: {
      title: 'Formed, or refunded',
      summary: 'If we cannot incorporate your UK company after you supply valid KYC documents, we refund our advisory fee in full.'
    },
    feeNotes: [
      '£100 Companies House statutory fee is included in both Launch (£299) and Complete (£399). No VAT is added.',
      'Additional directors: identity verification £74 each (£0 if they already hold a Companies House personal code).',
      'Year two (optional): London registered office £59/yr · director service address £35/yr · Confirmation Statement £50 CH fee.'
    ],
    specialCallout: {
      eyebrow: 'Legal requirement since 18 November 2025',
      heading: 'No verified directors, no company.',
      description: 'Every new director must verify their identity before Companies House accepts the incorporation. It is the step where overseas applications most often stall, so we take it off your hands.',
      steps: [
        { num: '01', title: 'We check your documents first', detail: 'Passport and proof of address reviewed during secure onboarding, before anything is submitted.' },
        { num: '02', title: 'Verified through our authorised ACSP partner', detail: 'Your personal code is usually issued within minutes of passing KYC. No GOV.UK app struggles.' },
        { num: '03', title: 'Clear pricing', detail: 'Included for one director in Complete. £74 per additional director, or £0 if they already have a code.' }
      ]
    },
    bankingSupport: {
      eyebrow: 'Included in Complete',
      heading: 'A banking application that reads well.',
      description: 'We prepare your business profile, supporting documents and application for the provider that fits your activity and country of residence.',
      providers: [
        { name: 'Wise' },
        { name: 'Airwallex' },
        { name: 'Revolut Business' },
        { name: 'Payoneer' },
        { name: 'WorldFirst' },
        { name: 'NatWest', note: 'UK-resident directors' },
        { name: 'Lloyds', note: 'UK-resident directors' }
      ],
      disclaimer: 'UK Business Experts is independent and not affiliated with or endorsed by these providers. Names are trade marks of their owners and are shown only to indicate where clients commonly apply. Each provider decides every application under its own criteria; approval is never guaranteed.'
    },
    postFormationTimeline: {
      eyebrow: 'Your first two years',
      heading: 'What happens after day one.',
      subtitle: 'Every UK limited company meets the same milestones. Here they are in advance, so nothing arrives as a surprise.',
      milestones: [
        { time: 'Day 1', title: 'Your company is live', detail: 'Certificate of incorporation, articles and share certificates emailed to you.' },
        { time: 'Weeks 1–4', title: 'Bank & tax reference', detail: 'Open your business account. HMRC posts your Corporation Tax reference to your London office; we scan it to you.' },
        { time: 'Month 12', title: 'Confirmation Statement', detail: 'Filed within 14 days of your review date, with a £50 Companies House fee.' },
        { time: 'Month 21', title: 'First annual accounts', detail: 'Due at Companies House 21 months after incorporation.' },
        { time: 'Every year', title: 'Corporation Tax', detail: 'Pay within 9 months and 1 day of your year end; file the CT600 within 12 months.' }
      ],
      callout: {
        highlight: 'Never miss a deadline',
        text: 'Essential Accounting covers your annual accounts, CT600 and Confirmation Statement for £699 a year.',
        ctaLabel: 'Explore UK accounting',
        ctaTo: '/tax-accounting-compliance'
      }
    },
    heroCard: {
      eyebrow: 'YOUR UK COMPANY · PREVIEW',
      title: 'YOUR COMPANY LTD',
      subtitle: 'PRIVATE LIMITED BY SHARES · ENGLAND & WALES',
      rows: [
        { label: 'Registered office', value: 'London EC1V' },
        { label: 'Government fee', value: '£100 · included' },
        { label: 'Directors', value: 'Any nationality' },
        { label: 'Typical timing', value: '24–48h after KYC' }
      ],
      steps: [
        { label: 'Name checked on the register', badge: 'STEP 1' },
        { label: 'Director identity verified', badge: 'STEP 2' },
        { label: 'Filed with Companies House', badge: 'STEP 3' },
        { label: 'Company live · documents emailed', badge: 'LIVE', live: true }
      ],
      note: 'Illustration of a typical journey. Timing depends on identity checks and Companies House.'
    },
    seo: {
      title: 'UK Company Formation for Non-Residents from £299 | UK Business Experts',
      description: 'Register a UK Limited Company from £299 (including £100 Companies House fee) with London registered office, director ID verification, and banking readiness.',
      h1: 'Your UK company, filed in 24–48 hours. From wherever you live.',
      h2: 'Two ways in. No hidden extras.'
    }
  },
  {
    slug: 'united-states',
    name: 'United States',
    officialName: 'US Limited Liability Company (LLC) / C-Corp',
    region: 'North America',
    flagCode: 'us',
    photoUrl: '/img/photos/us.jpg',
    startingPrice: 'from $479',
    currency: 'USD',
    timeline: 'Same day – 10 days',
    summary: 'Form a US company from anywhere in the world. From $479 + state fee, with the EIN application, a registered agent and your operating agreement included.',
    heroSubtitle: 'Form a US company from anywhere in the world. From $479 + state fee, with the EIN application, a registered agent and your operating agreement included. One London adviser checks everything before it is filed.',
    isCoreEight: true,
    highlights: [
      'Wyoming, Delaware, New Mexico or Florida',
      'IRS EIN application (Form SS-4) included',
      'Registered agent for 12 months included',
      'Operating agreement included'
    ],
    formationDetails: {
      entityType: 'Limited Liability Company (LLC) or C-Corporation',
      taxSummary: 'Pass-through federal taxation for single-member foreign-owned LLCs (Form 5472 / 1120 compliance required annually).',
      residencyRule: '100% foreign ownership permitted; no US resident director required.',
      remoteSetup: 'Fully remote state filing and IRS SS-4 EIN processing.'
    },
    requirements: [
      'Preferred state (Wyoming for low cost/privacy, Delaware for investor-ready structure)',
      'Unique LLC or Corp name',
      'Member / Manager details and ownership percentages',
      'Registered Agent in the state of formation'
    ],
    documents: [
      'Valid passport copy for each beneficial owner',
      'Proof of residential address outside or inside the US',
      'Signed SS-4 authorisation for IRS EIN application'
    ],
    processSteps: [
      { step: '01', title: 'State & Entity Selection', description: 'Confirm Wyoming vs. Delaware LLC or C-Corp with your adviser.', duration: 'Day 1' },
      { step: '02', title: 'State Articles Filing', description: 'File Articles of Organization with the Secretary of State.', duration: '2–5 working days' },
      { step: '03', title: 'Operating Agreement & EIN', description: 'Draft Operating Agreement and submit IRS Form SS-4 for EIN.', duration: '5–15 working days' },
      { step: '04', title: 'Banking & Compliance Prep', description: 'Prepare Mercury / Wise / Relay onboarding pack and BOI guidance.', duration: 'Upon EIN issue' }
    ],
    packages: [
      {
        id: 'us-launch',
        name: 'Launch',
        price: '$479',
        billingCycle: 'one-off',
        description: 'US LLC formation + IRS EIN + 12 months Registered Agent (+ state filing fee, from $100).',
        features: [
          'State Articles of Organization filing (+ state fee)',
          'IRS EIN (no SSN or ITIN required)',
          '12 months Registered Agent service',
          'Operating Agreement & name check'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_us_launch'
      },
      {
        id: 'us-complete',
        name: 'Complete',
        badge: 'Best Value',
        price: '$849',
        billingCycle: 'one-off',
        description: 'Everything in Launch + 12 months US business address, banking readiness file, priority EIN, and compliance plan.',
        features: [
          'Everything in Launch (+ state filing fee)',
          '12 months US business address & mail scan ($349 value)',
          'US fintech & bank account readiness file',
          'Priority EIN & Form 5472 compliance plan'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_us_complete',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'us-1', category: 'Company Formation', question: 'Can a non-US resident form a US LLC?', answer: 'Yes. Anyone, of any nationality, can own and manage a US LLC without living in the US, without a US visa and without a Social Security Number. You need a registered agent in the state of formation, which both packages include for the first year.' },
      { id: 'us-2', category: 'Tax & EIN', question: 'Do I need an SSN or ITIN to get an EIN?', answer: 'No. Non-residents can obtain an EIN by applying to the IRS with Form SS-4. Both packages include the application. Timing is set by the IRS and is usually a few weeks for applicants without an SSN.' },
      { id: 'us-3', category: 'States', question: 'Which state should I choose?', answer: 'Wyoming suits most non-resident founders: low fees, privacy and no state income tax. Delaware suits companies planning to raise investment or convert to a C-Corp. New Mexico has the lowest filing fee and no annual report. Florida suits founders who want a presence in a large consumer state. Tell us your plans and we recommend one in writing.' },
      { id: 'us-4', category: 'Pricing', question: 'How much is it in total for year one?', answer: 'Your package ($479 or $849) plus the state filing fee, which is shown before you pay. In Wyoming, Launch comes to $579 for year one. There is no yearly subscription to us.' },
      { id: 'us-5', category: 'Company Formation', question: 'How do I check if my LLC name is available?', answer: 'There is no single national register like Companies House in the UK: each state keeps its own. Search the official register of the state you choose (the links are in the order form and the state comparison). Also search the USPTO trademark database, because a name that is free in one state can still infringe a registered US trademark. We run both checks again before filing.' },
      { id: 'us-6', category: 'Company Formation', question: 'Can you form a C-Corp instead of an LLC?', answer: 'Yes, usually in Delaware, for founders planning to raise venture capital. Ask us for a quote: C-Corps have different filings and taxes.' },
      { id: 'us-7', category: 'Banking', question: 'Can you guarantee a US bank account?', answer: 'No one honestly can. Providers decide independently and each has its own list of eligible countries. Complete prepares your profile and application for the provider most likely to accept your profile.' },
      { id: 'us-8', category: 'Tax', question: 'Will my LLC pay US tax?', answer: 'A single-member LLC owned by a non-resident is usually treated as a disregarded entity, and many pay no US income tax if they have no US trade or business. The rules depend on your activity and your home country. You must still file Form 5472 every year. We can introduce you to our US tax partner.' },
      { id: 'us-9', category: 'Visas', question: 'Does a US LLC give me a US visa?', answer: 'No. Owning a US company does not grant any right to live or work in the US.' }
    ],
    comparison: {
      heading: 'Four states. One honest comparison.',
      subtitle: 'We confirm your state filing fee in writing before you pay.',
      columns: ['State', 'State Filing Fee', 'Annual Report', 'Best For'],
      rows: [
        ['Wyoming', '$100', 'From $60 / yr (no state income tax)', 'Low-cost remote & online businesses'],
        ['Delaware', '$110', '$300 franchise tax / yr', 'VC-backed startups & investors'],
        ['New Mexico', '$50', '$0 annual report', 'Low maintenance holding LLCs'],
        ['Florida', '$125', '$138.75 / yr', 'US physical operations & East Coast trade']
      ]
    },
    guarantee: {
      title: 'Formed, or refunded',
      summary: 'Your US LLC and IRS EIN coordinated remotely — no SSN, no visa, and no flight required.'
    },
    feeNotes: [
      'Launch ($479 + state fee) includes LLC filing, IRS EIN, and 12 months Registered Agent; Complete ($849 + state fee) adds US business address ($349 value), banking file, priority EIN, and compliance plan.',
      'Foreign-owned single-member US LLCs must file IRS Form 5472 + pro-forma Form 1120 annually.',
      'Year two (optional): Registered Agent $149/yr · Annual report filing $149 + state fee.'
    ],
    specialCallout: {
      eyebrow: 'The EIN, explained · Form SS-4 · No SSN required',
      heading: 'The number that makes your LLC usable.',
      description: 'Without an EIN you cannot open a US business account, get paid by Stripe or Amazon, or file US taxes. Non-residents without an SSN cannot apply online, which is where most DIY applications stall.',
      steps: [
        { num: '01', title: 'Prepared for non-SSN applicants', detail: 'We complete Form SS-4 for you, with the right responsible party and entity details, so the IRS does not bounce it back.' },
        { num: '02', title: 'Submitted and followed up', detail: 'We submit it to the IRS and chase it until your EIN is issued. Timing is set by the IRS and is usually a few weeks without an SSN.' },
        { num: '03', title: 'Included in both packages', detail: 'No separate EIN fee. Complete adds priority handling so yours is prepared and sent first.' }
      ]
    },
    bankingSupport: {
      eyebrow: 'Included in Complete',
      heading: 'A US account application that reads well.',
      description: 'Once your EIN is issued, we prepare your business profile, documents and application for the provider that fits your activity and country of residence.',
      providers: [
        { name: 'Mercury' },
        { name: 'Wise Business' },
        { name: 'Airwallex' },
        { name: 'Relay' },
        { name: 'Payoneer' },
        { name: 'Stripe Payments' }
      ],
      disclaimer: 'UK Business Experts is independent and not affiliated with or endorsed by these providers. Names are trade marks of their owners and are shown only to indicate where clients commonly apply. Each provider decides every application under its own criteria and country list; approval is never guaranteed.'
    },
    postFormationTimeline: {
      eyebrow: 'Your first year',
      heading: 'What a US LLC needs after day one.',
      subtitle: 'The milestones every non-resident LLC meets. Complete maps each date for your state, so nothing arrives as a surprise.',
      milestones: [
        { time: 'Days 1–10', title: 'LLC approved', detail: 'Articles filed and approved by the state. Documents and operating agreement emailed to you.' },
        { time: 'Weeks 1–6', title: 'EIN issued', detail: 'The IRS issues your EIN. Timing depends on the IRS for applicants without an SSN.' },
        { time: 'After the EIN', title: 'Bank & payments', detail: 'Open your business account and connect Stripe, PayPal or Amazon.' },
        { time: 'Each year', title: 'State annual report', detail: 'Due in most states, with a state fee. Delaware charges an annual LLC tax instead.' },
        { time: 'By 15 April', title: 'Form 5472 + 1120', detail: 'Required for foreign-owned single-member LLCs, even with no US income.' }
      ],
      callout: {
        highlight: '$25,000 IRS Penalty',
        text: 'The penalty most non-resident founders have never heard of. The IRS can charge $25,000 for each missed Form 5472. We arrange the filing every year with our US tax partner.',
        ctaLabel: 'Discuss US compliance',
        ctaTo: '/contact'
      }
    },
    heroCard: {
      eyebrow: 'YOUR US LLC · LIVE QUOTE',
      title: 'YOUR COMPANY LLC',
      subtitle: 'LIMITED LIABILITY COMPANY · WYOMING (MOST POPULAR)',
      rows: [
        { label: 'Launch package', value: '$479' },
        { label: 'State filing fee (WY)', value: '$100' },
        { label: 'EIN · registered agent · OA', value: 'INCL.' },
        { label: 'First-year total from', value: '$579' }
      ],
      note: 'Annual report from $60 a year. No state income tax.'
    },
    seo: {
      title: 'US LLC Formation for Non-Residents from $479 + State Fees | UK Business Experts',
      description: 'Form a US LLC from anywhere, no SSN or US visit needed. From $479 + state fee with EIN, registered agent and operating agreement included. Wyoming, Delaware, New Mexico or Florida.',
      h1: 'Your US LLC, with an EIN. No SSN, no visa, no flight.',
      h2: 'Everything to trade in the US. Nothing you won\'t use.'
    }
  },
  {
    slug: 'united-arab-emirates',
    name: 'United Arab Emirates',
    officialName: 'UAE Free Zone or Mainland Company',
    region: 'Middle East',
    flagCode: 'ae',
    photoUrl: '/img/photos/ae.jpg',
    startingPrice: 'from AED 13,300',
    currency: 'AED',
    timeline: 'Same day – few days',
    summary: 'Free zone or Dubai mainland, licence, visa route and bank account, mapped by one adviser. From AED 13,300, with a fixed quote in writing before you pay anything.',
    heroSubtitle: 'Free zone or Dubai mainland, licence, visa route and bank account, mapped by one adviser. From AED 13,300, with a fixed quote in writing before you pay anything.',
    isCoreEight: true,
    highlights: [
      '100% foreign ownership in free zones & most mainland',
      '0% personal income tax',
      'Corporate tax: 0% up to AED 375,000, 9% above',
      'Fixed written quote before you pay anything'
    ],
    formationDetails: {
      entityType: 'Free Zone Establishment (FZE/FZCO) or Mainland LLC',
      taxSummary: '0% personal income tax; 9% UAE Corporate Tax above AED 375,000 taxable profit (0% Qualifying Free Zone rules where eligible).',
      residencyRule: 'No local Emirati sponsor required for Free Zones and most commercial Mainland activities.',
      remoteSetup: 'Licence & incorporation completed remotely; in-person visit only required for residence visa biometrics.'
    },
    requirements: [
      'Three proposed trade names',
      'Selected business activity / licence category',
      'Free Zone vs. Mainland jurisdiction choice',
      'Passport and digital photograph of shareholders'
    ],
    documents: [
      'High-resolution passport scan (valid 6+ months)',
      'Digital passport-style photograph on white background',
      'Proof of residential address and brief business plan summary'
    ],
    processSteps: [
      { step: '01', title: 'Activity & Zone Matching', description: 'Match your business model to the right Dubai/UAE Free Zone or Mainland authority.', duration: 'Day 1–2' },
      { step: '02', title: 'Security & Name Approval', description: 'Submit initial approval and trade name reservation.', duration: '2–3 working days' },
      { step: '03', title: 'Trade Licence Issuance', description: 'Receive Certificate of Incorporation, MOA, and Trade Licence.', duration: '5–10 working days' },
      { step: '04', title: 'Visas & Banking Prep', description: 'Optional establishment card, visa medical/biometrics, and UAE bank intro.', duration: 'Optional 5–7 days' }
    ],
    packages: [
      {
        id: 'uae-free-zone',
        name: 'UAE Free Zone',
        price: 'AED 13,300',
        billingCycle: 'one-off',
        description: '100% foreign-owned Free Zone licence with 0% corporate tax on qualifying income.',
        features: [
          '100% foreign-owned Free Zone entity',
          '1-year Trade Licence & MOA',
          '0% corporate tax on qualifying income',
          'Flexi-desk / virtual office lease'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_uae_freezone'
      },
      {
        id: 'uae-dubai-free-zone',
        name: 'Dubai Free Zone',
        badge: 'Most Popular',
        price: 'AED 15,020',
        billingCycle: 'one-off',
        description: 'Dubai Free Zone trade licence with establishment card eligibility and UAE banking prep.',
        features: [
          'Dubai Free Zone company & Trade Licence',
          '0% corporate tax on qualifying income',
          'Establishment card & visa route options',
          'AED / USD / EUR / GBP banking prep'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_uae_dubai_fz',
        isPopular: true
      },
      {
        id: 'uae-dubai-mainland',
        name: 'Dubai Mainland',
        price: 'AED 16,500',
        billingCycle: 'one-off',
        description: 'Direct UAE onshore trading licence (0% corporate tax up to AED 375k, then 9%).',
        features: [
          'Dubai Mainland DED licence & MOA',
          '0% to AED 375k profit, 9% thereafter',
          'Trade across all UAE & international markets',
          'UAE corporate bank account preparation'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_uae_mainland'
      }
    ],
    faqs: [
      { id: 'ae-1', category: 'Company Formation', question: 'Can I set up a UAE company without living there?', answer: 'Yes. Foreign nationals can own 100% of a free zone company and, for most activities, a Dubai mainland company. The licence can usually be obtained remotely. A residence visa needs one short visit for the medical test and Emirates ID biometrics.' },
      { id: 'ae-2', category: 'Pricing', question: 'How much does it really cost?', answer: 'Starting prices are AED 13,300 for a UAE free zone, AED 15,020 for a Dubai free zone and AED 16,500 for Dubai mainland. The final price depends on your activities, visas and office. Your written quote lists every fee before you pay.' },
      { id: 'ae-3', category: 'Structure', question: 'Free zone or mainland?', answer: 'A free zone suits international trade, consulting, e-commerce and holding activities at a lower cost. Mainland lets you trade directly anywhere in the UAE, open premises and bid for government work, with more visa flexibility. We recommend one in writing.' },
      { id: 'ae-4', category: 'Timeline', question: 'How long does it take?', answer: 'Many free zone licences are issued within a few working days once documents are approved. Mainland usually takes one to three weeks. Visas and bank accounts follow after the licence.' },
      { id: 'ae-5', category: 'Tax', question: 'Will I pay tax in the UAE?', answer: 'There is no personal income tax. Corporate tax is 0% on taxable profit up to AED 375,000 and 9% above. Qualifying free zone income can be taxed at 0% if the conditions are met. VAT at 5% applies once taxable supplies pass AED 375,000. Your home country may also tax you, so take local advice.' },
      { id: 'ae-6', category: 'Banking', question: 'Can you guarantee a bank account?', answer: 'No one honestly can. UAE banks decide independently and many prefer applicants with a residence visa. We prepare a strong file and match you with the bank or platform most likely to accept your profile.' },
      { id: 'ae-7', category: 'Address', question: 'Do I need an office?', answer: 'Free zones offer flexi-desk options that satisfy licensing rules. Mainland companies need a registered office lease (Ejari). Your office size can affect how many visas you can apply for.' },
      { id: 'ae-8', category: 'Compliance', question: 'What happens every year?', answer: 'You renew the trade licence (and office lease), file the corporate tax return, register for VAT if you pass the threshold, and keep the UBO register up to date. We send reminders and can handle the filings with our accounting partner.' }
    ],
    comparison: {
      heading: 'Choose your route. We confirm the exact price.',
      subtitle: 'Nine steps — we handle eight. Company formed remotely; visit in person only if applying for a UAE visa.',
      columns: ['Route', 'Starting From', 'Corporate Tax Rule', 'Best For'],
      rows: [
        ['UAE Free Zone', 'AED 13,300', '0% on qualifying income', 'Remote international trading & consulting'],
        ['Dubai Free Zone', 'AED 15,020', '0% on qualifying income', 'Dubai prestige + UAE banking & visa access'],
        ['Dubai Mainland', 'AED 16,500', '0% up to AED 375k, then 9%', 'Direct UAE onshore contracts & retail']
      ]
    },
    guarantee: {
      title: 'The quote you accept is the price you pay',
      summary: 'Every UAE licence, establishment card, and visa fee is confirmed in AED in writing before any payment is taken.'
    },
    feeNotes: [
      '0% personal income tax; 9% UAE Corporate Tax applies only above AED 375,000 taxable profit (since 2023; Qualifying Free Zone income can stay at 0%).',
      'Pound amounts are indicative — official UAE quotes are issued in AED.'
    ],
    specialCallout: {
      eyebrow: 'The honest part about the UAE',
      heading: 'Company remotely. Visa in person.',
      description: 'Your licence can usually be issued without travelling. A residence visa is different: you visit once for the medical test and Emirates ID biometrics. We book everything in advance so the trip is short.',
      steps: [
        { num: '01', title: 'Entry permit', detail: 'Issued through your company so you can enter to complete the visa.' },
        { num: '02', title: 'Medical & biometrics', detail: 'A short appointment, usually completed within a few days in the UAE.' },
        { num: '03', title: 'Residence visa & Emirates ID', detail: 'Your visa is stamped and Emirates ID issued, which helps a great deal with banking.' }
      ],
      note: 'Visa eligibility depends on nationality, route and office size. UAE banks decide every account independently and many prefer applicants with a residence visa; approval is never guaranteed.'
    },
    taxAndRules: {
      eyebrow: 'Why founders choose the UAE · Real rules since 2023',
      heading: 'Low tax, open ownership, a door to three continents.',
      subtitle: 'The UAE combines a modern legal system, world-class banking and a time zone that reaches Europe, Africa and Asia in the same working day.',
      facts: [
        { metric: '0%', label: 'Personal income tax', detail: 'No tax on salaries or dividends you receive as an individual in the UAE.' },
        { metric: '100%', label: 'Foreign ownership', detail: 'Own your free zone company outright, and most mainland activities too. No local partner needed.' },
        { metric: '0% / 9%', label: 'Corporate tax', detail: '0% up to AED 375,000 of taxable profit, 9% above. Qualifying free zone income can stay at 0%.' },
        { metric: '5% VAT', label: 'Over AED 375,000', detail: 'Mandatory VAT registration once taxable supplies pass AED 375,000 a year, plus yearly licence renewal & UBO register.' },
        { metric: '100%', label: 'Profit repatriation', detail: 'No currency controls. Move profits and capital in and out freely.' },
        { metric: '40+', label: 'Free zones', detail: 'Focused on sectors from media and tech to trading and logistics. We match yours.' }
      ]
    },
    heroCard: {
      eyebrow: 'YOUR UAE COMPANY · LIVE ESTIMATE',
      title: 'YOUR COMPANY FZ-LLC',
      subtitle: 'UAE FREE ZONE · TRADE LICENCE',
      rows: [
        { label: 'Licence & incorporation', value: 'INCL.' },
        { label: 'Establishment card', value: 'INCL.' },
        { label: 'Bank account assistance', value: 'INCL.' },
        { label: 'Starting from', value: 'AED 13,300' }
      ],
      note: 'Starting price. Your fixed quote depends on activity, visas and office.'
    },
    seo: {
      title: 'UAE Company Formation for Non-Residents from AED 13,300 | UK Business Experts',
      description: 'Set up a UAE Free Zone, Dubai Free Zone, or Dubai Mainland company from AED 13,300. 100% foreign ownership, 0% personal income tax, and fixed written quotes.',
      h1: 'Your UAE company, 0% personal income tax. Planned from wherever you are.',
      h2: 'Choose your route. We confirm the exact price.'
    }
  },
  {
    slug: 'hong-kong',
    name: 'Hong Kong',
    officialName: 'Private Company Limited by Shares',
    region: 'Asia-Pacific',
    flagCode: 'hk',
    photoUrl: '/img/photos/hk.jpg',
    startingPrice: 'from £1,295',
    currency: 'GBP',
    timeline: 'Within 1 hour online',
    summary: 'Incorporate a Hong Kong limited company from anywhere. From £1,295, with the HK$3,895 government fees, a licensed company secretary and a registered address in Hong Kong included.',
    heroSubtitle: 'Incorporate a Hong Kong limited company from anywhere. From £1,295, with the HK$3,895 government fees, a licensed company secretary and a registered address in Hong Kong included. No hidden add-ons in year one.',
    isCoreEight: true,
    highlights: [
      'HK$3,895 government fees included',
      'Licensed TCSP company secretary (12 months)',
      'Hong Kong registered address (12 months)',
      'Significant Controllers Register prepared'
    ],
    formationDetails: {
      entityType: 'Hong Kong Private Company Limited by Shares',
      taxSummary: '8.25% on first HKD 2M profits (16.5% thereafter); offshore-sourced profits may qualify for tax exemption.',
      residencyRule: '100% foreign directors/shareholders allowed; local Hong Kong Company Secretary is mandatory (included).',
      remoteSetup: '100% remote incorporation without visiting Hong Kong.'
    },
    requirements: [
      'Proposed English (and optional Chinese) company name',
      'At least one individual director and one shareholder',
      'Hong Kong registered office & local Company Secretary (included)',
      'Significant Controllers Register (SCR) details'
    ],
    documents: [
      'Certified/clear passport copy of all directors and shareholders',
      'Proof of residential address (utility bill or bank statement within 3 months)',
      'Completed KYC onboarding form'
    ],
    processSteps: [
      { step: '01', title: 'Name & KYC Check', description: 'Verify company name with HK Companies Registry and complete KYC.', duration: 'Day 1' },
      { step: '02', title: 'Registry Filing', description: 'Submit NNC1 incorporation form and Business Registration.', duration: '1–2 working days' },
      { step: '03', title: 'Statutory Kit & SCR', description: 'Deliver Certificate of Incorporation, BRC, Articles, and SCR.', duration: 'Day 2–3' }
    ],
    packages: [
      {
        id: 'hk-launch',
        name: 'Launch',
        price: '£1,295',
        billingCycle: 'one-off',
        description: 'All-in Hong Kong company + local Company Secretary + HK address (HK$3,895 government fees included).',
        features: [
          'Companies Registry (HK$1,545) & BRC (HK$2,350) incl.',
          '12 months Licensed Company Secretary',
          '12 months Hong Kong registered office',
          'SCR maintenance & digital company kit'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_hk_launch'
      },
      {
        id: 'hk-complete',
        name: 'Complete',
        badge: 'Best Value',
        price: '£1,695',
        billingCycle: 'one-off',
        description: 'Everything in Launch plus business banking readiness file, company chop, priority filing, and compliance plan.',
        features: [
          'Everything in Launch (HK$3,895 gov. fees incl.)',
          'Business banking readiness file (£300 value)',
          'Official company chop & priority handling',
          'Annual Return (NAR1) & Profits Tax calendar'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_hk_complete',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'hk-1', category: 'Company Formation', question: 'Can a foreigner set up a Hong Kong company without visiting?', answer: 'Yes. A non-resident can own 100% of a Hong Kong private limited company and be its sole director. No local director or shareholder is required. The company needs a Hong Kong company secretary and registered address, both included in our packages.' },
      { id: 'hk-2', category: 'Pricing', question: 'Are the government fees really included?', answer: 'Yes. Both packages include the HK$3,895 government fees: HK$1,545 to the Companies Registry and HK$2,350 for the one-year Business Registration Certificate.' },
      { id: 'hk-3', category: 'Timeline', question: 'How long does it take?', answer: 'Once your documents and identity checks are complete, an electronic filing is usually approved within about an hour. Allow a few working days in total for name checks, onboarding and signatures.' },
      { id: 'hk-4', category: 'Pricing', question: 'Can I pay in Hong Kong dollars or US dollars?', answer: 'You can view prices in HKD or USD, but payment is taken in GBP. Your card provider converts at its own rate, so the HKD and USD figures on this page are indicative.' },
      { id: 'hk-5', category: 'Tax', question: 'What tax will my company pay?', answer: 'Hong Kong taxes profits sourced in Hong Kong: 8.25% on the first HK$2 million and 16.5% above. There is no VAT, capital gains tax or dividend tax. Profits sourced outside Hong Kong may be exempt, but this must be claimed and supported. Your home country may also tax you, so take local advice.' },
      { id: 'hk-6', category: 'Compliance', question: 'Do I need an audit even with no revenue?', answer: 'Yes. Every Hong Kong limited company must have its accounts audited by a Hong Kong CPA each year, even when dormant or loss-making, unless it is formally declared dormant. Our accounting partner quotes this based on your activity.' },
      { id: 'hk-7', category: 'Banking', question: 'Can you guarantee a bank account?', answer: 'No one honestly can. Banks decide independently. Complete prepares your application for the bank or platform most likely to accept your profile, and tells you upfront if an in-person interview will be needed.' },
      { id: 'hk-8', category: 'Visas', question: 'Does a Hong Kong company give me a visa?', answer: 'No. Owning a Hong Kong company does not grant the right to live or work there. An employment or investment visa is a separate application.' }
    ],
    comparison: {
      heading: 'What you pay, and what others leave out',
      subtitle: 'All-in from day one with HK$3,895 government fees included.',
      columns: ['Included Item', 'Launch (£1,295)', 'Complete (£1,695)'],
      rows: [
        ['Companies Registry fee (HK$1,545)', 'Included', 'Included'],
        ['Business Registration Certificate (HK$2,350)', 'Included', 'Included'],
        ['12 months Licensed Company Secretary & HK Address', 'Included', 'Included'],
        ['Business banking readiness file (£300 value)', 'Optional (£300)', 'Included'],
        ['Official company chop & priority handling', 'Not included', 'Included']
      ]
    },
    guarantee: {
      title: 'Formed, or refunded',
      summary: 'All-in Hong Kong incorporation with HK$3,895 statutory fees included and no hidden secretary surcharges.'
    },
    feeNotes: [
      'HK$3,895 government fees included (Companies Registry HK$1,545 + 1-year Business Registration Certificate HK$2,350).',
      '8.25% Profits Tax on the first HK$2M of Hong Kong-sourced profits (16.5% thereafter); offshore profits exemption available where eligible.',
      'Annual obligations after year one: Annual Return (NAR1) HK$105 gov. fee within 42 days of anniversary, Business Registration renewal, and mandatory annual audit by a Hong Kong CPA + Profits Tax Return.'
    ],
    specialCallout: {
      eyebrow: 'The honest part about Hong Kong',
      heading: 'Incorporating is easy. Banking is the real work.',
      description: 'Most traditional Hong Kong banks ask non-resident directors to attend an interview in person. Digital banks and payment platforms open remotely for many profiles. Complete prepares the application that fits yours.',
      steps: [
        { num: '01', title: 'Remote first', detail: 'Digital banks and platforms such as Airwallex, Statrys, Wise, ZA Bank or Aspire, where your nationality and activity qualify.' },
        { num: '02', title: 'Traditional banks when it matters', detail: 'If you need HSBC, Hang Seng, DBS or OCBC, we prepare the file and the meeting so one trip is enough.' },
        { num: '03', title: 'A file that reads well', detail: 'Business plan summary, source of funds and expected flows written in the language compliance teams expect.' }
      ],
      note: 'UK Business Experts is not affiliated with these institutions. Names are trade marks of their owners. Each decides every application independently; approval is never guaranteed.'
    },
    postFormationTimeline: {
      eyebrow: 'Tax and compliance · Low tax. Real obligations.',
      heading: 'Hong Kong is simple, but not maintenance-free.',
      subtitle: '8.25% profits tax on the first HK$2m (16.5% above); 0% VAT/GST, capital gains or dividend tax. Every limited company is audited each year.',
      milestones: [
        { time: 'Day 1', title: 'Company incorporated', detail: 'Certificate of Incorporation and Business Registration Certificate issued. Documents emailed.' },
        { time: 'Weeks 1–6', title: 'Bank account', detail: 'Digital banks often within days; traditional banks longer, usually with an interview.' },
        { time: 'Month 12', title: 'Annual Return & BR', detail: 'Annual Return filed within 42 days of the anniversary; Business Registration renewed.' },
        { time: 'Month 18', title: 'First Profits Tax Return', detail: 'Issued by the Inland Revenue Department about 18 months after incorporation.' },
        { time: 'Every year', title: 'Mandatory CPA Audit', detail: 'Accounts audited by a Hong Kong CPA and filed with the tax return, even with zero revenue.' }
      ],
      callout: {
        highlight: 'Never miss a filing',
        text: 'Our Hong Kong CPA partner handles the annual audit and Profits Tax Return, quoted on your activity.',
        ctaLabel: 'Request HK quote',
        ctaTo: '/contact'
      }
    },
    heroCard: {
      eyebrow: 'YOUR HK COMPANY · LIVE QUOTE',
      title: 'YOUR COMPANY LIMITED',
      subtitle: 'PRIVATE COMPANY LIMITED BY SHARES · HONG KONG SAR',
      rows: [
        { label: 'Government fees (HK$3,895)', value: 'INCL.' },
        { label: 'Company secretary · 12m', value: 'INCL.' },
        { label: 'Registered address · 12m', value: 'INCL.' },
        { label: 'Launch, all-in', value: '£1,295' }
      ],
      note: 'You pay in GBP. HKD and USD amounts are indicative.'
    },
    seo: {
      title: 'Hong Kong Company Formation for Non-Residents from £1,295 | UK Business Experts',
      description: 'Form a Hong Kong limited company 100% remotely. From £1,295 with HK$3,895 government fees, licensed company secretary and registered address included. Prices in GBP, HKD or USD.',
      h1: 'Your Hong Kong company, all-in. Without the flight.',
      h2: 'All-in from day one. Not just the filing.'
    }
  },
  {
    slug: 'singapore',
    name: 'Singapore',
    officialName: 'Private Limited Company (Pte Ltd)',
    region: 'Asia-Pacific',
    flagCode: 'sg',
    photoUrl: '/img/photos/sg.jpg',
    startingPrice: 'from £1,895',
    currency: 'GBP',
    timeline: '1–3 working days',
    summary: 'Incorporate a Singapore Pte Ltd with ACRA filing, Company Secretary, and optional nominee resident director coordination.',
    heroSubtitle: 'Establish in Asia’s highest-trust financial centre with ACRA registration, territorial tax incentives, and global banking credibility.',
    isCoreEight: true,
    highlights: [
      '100% foreign shareholding permitted',
      'ACRA registration within 1–3 working days',
      '17% headline corporate tax with startup exemptions',
      'Nominee resident director arrangement available'
    ],
    formationDetails: {
      entityType: 'Private Company Limited by Shares (Pte Ltd)',
      taxSummary: '17% headline corporate tax with partial exemptions for qualifying new startups.',
      residencyRule: 'Requires at least one locally resident director (nominee service available) and local Company Secretary.',
      remoteSetup: '100% remote incorporation via ACRA BizFile+.'
    },
    requirements: [
      'Company name approval via ACRA',
      'At least one shareholder (100% foreign allowed)',
      'Locally resident director (or nominee resident director)',
      'Singapore registered office & Company Secretary'
    ],
    documents: [
      'Passport and proof of address for all directors and UBOs',
      'Brief description of business activities'
    ],
    processSteps: [
      { step: '01', title: 'ACRA Name Reservation', description: 'Reserve your Pte Ltd name with ACRA.', duration: 'Same day' },
      { step: '02', title: 'KYC & Nominee Appointment', description: 'Complete due diligence and appoint local director/secretary.', duration: '1–2 days' },
      { step: '03', title: 'BizFile+ Incorporation', description: 'Receive ACRA Business Profile and Certificate of Incorporation.', duration: '1–3 working days' }
    ],
    packages: [
      {
        id: 'sg-standard',
        name: 'Singapore Pte Ltd',
        badge: 'Core Package',
        price: '£1,895',
        billingCycle: 'one-off',
        description: 'ACRA incorporation, 12 months Company Secretary, and Singapore registered address.',
        features: [
          'ACRA name reservation & registration',
          '12 months Singapore registered office',
          '12 months Qualified Company Secretary',
          'Nominee director option available on quote'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_sg_standard',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'sg-1', category: 'Company Formation', question: 'Do I need a local director in Singapore?', answer: 'Yes, Singapore law requires at least one ordinarily resident director. We can arrange a vetted nominee resident director as part of your scope.' }
    ],
    seo: {
      title: 'Singapore Company Formation (Pte Ltd) from £1,895 | UK Business Experts',
      description: 'Register a Singapore Private Limited Company remotely with ACRA filing, Company Secretary, and nominee director options.',
      h1: 'Singapore Pte Ltd Company Formation',
      h2: 'Fast ACRA incorporation in Asia-Pacific’s premier business hub'
    }
  },
  {
    slug: 'ireland',
    name: 'Ireland',
    officialName: 'Private Company Limited by Shares (LTD)',
    region: 'Europe',
    flagCode: 'ie',
    photoUrl: '/img/photos/ie.jpg',
    startingPrice: 'from £399',
    currency: 'GBP',
    timeline: '5–10 working days',
    summary: 'Form an Irish private limited company (LTD) from abroad. From £399 with the CRO fee, company secretary, Dublin registered office and VIN application included.',
    heroSubtitle: 'Form an Irish limited company from anywhere. We file with the Companies Registration Office, act as your company secretary, give you a Dublin registered office and handle the VIN non-resident directors need. We also tell you upfront if your company needs an EEA-resident director or a Section 137 bond.',
    isCoreEight: true,
    highlights: [
      'Company secretary included',
      'Dublin registered office, 12 months',
      'PPSN or VIN handled',
      'EEA-director rule solved'
    ],
    formationDetails: {
      entityType: 'Private company limited by shares (LTD)',
      taxSummary: '12.5% Corporation Tax on trading profits carried on in Ireland; 25% on passive income and wholly non-Irish trades.',
      residencyRule: 'At least one director resident in the EEA (UK no longer counts), or a Section 137 non-resident director bond (€2,000 for 2 years).',
      remoteSetup: '100% remote CRO filing; Form VIF signed in wet ink before a notary/solicitor where you live (since 30 April 2026).'
    },
    requirements: [
      'Two or three company name options ending in Limited, Ltd, Teoranta or Teo',
      'Business activity (matched to a NACE code; must intend to carry on activity in Ireland)',
      'At least 1 director (18+), 1 shareholder, and 1 separate company secretary (included)',
      'EEA-resident director, Section 137 bond (€2,000), or EEA nominee director',
      'PPSN or Verified Identity Number (VIN) via Form VIF for each director'
    ],
    documents: [
      'Passport and proof of address for every director and every owner with 25% or more',
      'Directors\' full name, date of birth, nationality, home address and occupation',
      'Shareholders and percentages adding up to 100%',
      'PPSN, or wet-ink Form VIF witnessed in person by a notary or solicitor'
    ],
    processSteps: [
      { step: '01', title: 'Check Your Setup', description: 'Where your directors live decides whether you need a Section 137 bond or an EEA-resident director.', duration: 'Day 1' },
      { step: '02', title: 'Name, Activity & Shares', description: 'Select a name ending in Limited or Teoranta, NACE activity code, and shareholdings totalling 100%.', duration: 'Day 1–2' },
      { step: '03', title: 'KYC & Identity Numbers', description: 'Passport and proof of address for each director and owner. PPSN, or a Form VIF signed in wet ink before a notary.', duration: 'Depends on notary' },
      { step: '04', title: 'Sign Constitution & Form A1', description: 'We prepare everything with our Dublin office and UK Business Experts as company secretary.', duration: '1–2 working days' },
      { step: '05', title: 'CRO Registration', description: 'We file and follow up. You receive the certificate, constitution and share certificates.', duration: '5–10 working days' },
      { step: '06', title: 'After Incorporation', description: 'Beneficial owners filed with the RBO within five months, and tax registration with Revenue (included in Prestige).', duration: 'Included in Prestige' }
    ],
    packages: [
      {
        id: 'ie-signature',
        name: 'Dublin Signature',
        price: '£399',
        billingCycle: 'one-off',
        description: 'Your Irish LTD formed and compliant from day one, including CRO fee, company secretary, Dublin office, and PPSN/VIN handling.',
        features: [
          'Irish LTD incorporation with the CRO (Form A1 & Constitution)',
          'UK Business Experts as company secretary, 12 months',
          'Dublin registered office, 12 months (official post scanned)',
          'PPSN validation or VIN application (Form VIF prepared)',
          'Digital certificate, constitution, share certificates & statutory registers'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_ie_signature'
      },
      {
        id: 'ie-prestige',
        name: 'Dublin Prestige',
        badge: 'Best Value',
        price: '£599',
        billingCycle: 'one-off',
        description: 'Everything in Dublin Signature, plus RBO filing, Revenue tax registration, banking readiness pack, and priority WhatsApp support.',
        features: [
          'Everything in Dublin Signature',
          'RBO beneficial ownership filing (due within 5 months)',
          'Revenue Corporation Tax & VAT registration prep',
          'Banking & EMI readiness pack + first-year compliance calendar',
          'Priority handling & one adviser on WhatsApp'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_ie_prestige',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'ie-1', category: 'Company Formation', question: 'Can a non-resident form a company in Ireland?', answer: 'Yes. Anyone aged 18 or over can form an Irish private company limited by shares (LTD) without living in Ireland. The company needs a registered office in Ireland, a company secretary, and either at least one director resident in the European Economic Area or a Section 137 bond.' },
      { id: 'ie-2', category: 'Directors', question: 'Do I need an Irish or EEA-resident director?', answer: 'Section 137 of the Companies Act 2014 requires at least one director to be resident in an EEA country. It is about where the director lives, not their nationality, and since Brexit a UK resident no longer counts. If no director lives in the EEA, the company needs a Section 137 bond, an EEA-resident director, or a section 140 certificate from Revenue.' },
      { id: 'ie-3', category: 'Pricing', question: 'How much is the Section 137 bond?', answer: 'We arrange the Section 137 non-resident director bond for €2,000, our fees included. It covers two years and is then renewed. The bond guarantees up to €25,000 of certain company fines and tax penalties to the State; you pay the bond fee, not the €25,000.' },
      { id: 'ie-4', category: 'Directors', question: 'What is a VIN and how do I get one?', answer: 'A Verified Identity Number (VIN) identifies a director who has no Irish PPS number. You get it by completing a Form VIF. Since 30 April 2026 the CRO only accepts this form signed in wet ink and witnessed in person, so you sign it before a notary or solicitor where you live. We prepare the form in both packages.' },
      { id: 'ie-5', category: 'Company Secretary', question: 'Does every Irish company need a company secretary?', answer: 'Yes. Every Irish company must have a secretary. In an LTD with a single director, the director cannot also be the secretary. UK Business Experts Ltd acts as your company secretary for 12 months in both packages.' },
      { id: 'ie-6', category: 'Timeline', question: 'How long does it take to register a company in Ireland?', answer: 'The CRO usually registers a company in 5 to 10 working days once complete documents are filed, and longer in busy periods. For non-resident directors, getting the Form VIF signed before a notary is often the longest step, so we send it first.' },
      { id: 'ie-7', category: 'Company Formation', question: 'Can I have only one director and one shareholder?', answer: 'Yes. An Irish LTD can have one director and one shareholder, who can be the same person. It still needs a separate company secretary, which we provide, and shareholdings must add up to 100%.' },
      { id: 'ie-8', category: 'Tax', question: 'What is the corporation tax rate in Ireland?', answer: 'Trading profits from a trade carried on in Ireland are generally taxed at 12.5%. Passive income, such as interest or rent, and profits from a trade carried on wholly outside Ireland are taxed at 25%. Very large groups with turnover of €750 million or more pay a 15% minimum rate.' },
      { id: 'ie-9', category: 'Compliance', question: 'What must I file after incorporation?', answer: 'Beneficial owners must be filed with the Register of Beneficial Ownership (RBO) within five months of incorporation, the company registers for tax with Revenue, and an annual return is filed with the CRO each year. Dublin Prestige includes the RBO filing and the Revenue registration.' },
      { id: 'ie-10', category: 'Pricing', question: 'Is there VAT on your Irish formation packages?', answer: 'No. The prices shown are the final prices with no VAT added. The Section 137 bond and any nominee director fee are quoted separately, and notary fees for the Form VIF are paid directly by you.' }
    ],
    comparison: {
      heading: 'Irish LTD vs UK Ltd at a glance',
      subtitle: 'Many of our clients weigh both. We form in both, so here is a straight comparison.',
      columns: ['Feature', 'Ireland (LTD)', 'United Kingdom (Ltd)'],
      rows: [
        ['Corporation tax', '12.5% on trading profits; 25% on passive income', '19% to 25% depending on profits'],
        ['Market', 'EU single market, euro', 'UK market, outside the EU'],
        ['Director residency', 'One EEA-resident director, or a Section 137 bond', 'No residency rule'],
        ['Company secretary', 'Always required (included)', 'Optional for private companies'],
        ['Director ID', 'PPSN or VIN (Form VIF)', 'Identity verification with Companies House'],
        ['Our price', 'From £399', 'From £299']
      ]
    },
    feeNotes: [
      'Both packages are one-off fees with no VAT added and include the standard CRO filing fee, 12 months company secretary (Section 129), and 12 months Dublin registered office.',
      'Non-EEA boards: Section 137 bond €2,000 for 2 years (guarantees up to €25,000), EEA-resident nominee director (quoted after KYC), or Revenue Section 140 certificate.',
      'EEA countries that meet the rule: Austria, Belgium, Bulgaria, Croatia, Cyprus, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Ireland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden. The UK and Switzerland are not in the EEA.',
      'Notary or solicitor witness fees for Form VIF (required in wet ink since 30 April 2026) are paid directly by you.'
    ],
    specialCallout: {
      eyebrow: 'Companies Act 2014 · Section 137 & Form VIF',
      heading: 'No director in the EEA? You have two routes.',
      description: 'Since Brexit, a director living in the UK no longer counts as an EEA-resident director. Nationality does not matter — only where the director lives.',
      steps: [
        { num: '01', title: 'Section 137 non-resident director bond', detail: 'Arranged through our insurance partner for €2,000 (2 years, our fees included), guaranteeing up to €25,000 of certain company fines and tax penalties.' },
        { num: '02', title: 'EEA-resident nominee director', detail: 'An identity-checked professional director living in the EEA joins your board under a written service agreement (quoted after KYC).' },
        { num: '03', title: 'PPSN or VIN (Form VIF)', detail: 'Directors without an Irish PPSN need a VIN. Since 30 April 2026, Form VIF must be signed in wet ink and witnessed in person by a notary or solicitor.' }
      ]
    },
    taxAndRules: {
      eyebrow: 'Irish Company Rules',
      heading: 'Key figures and statutory rules in Ireland',
      subtitle: 'Rules summarised from the Companies Act 2014 and CRO guidance.',
      facts: [
        { metric: '12.5%', label: 'Trading Corporation Tax', detail: 'Applies to trading profits from a trade carried on in Ireland.' },
        { metric: '25%', label: 'Passive & Non-Irish Rate', detail: 'Applies to passive income and profits from a trade run wholly outside Ireland.' },
        { metric: '€2,000', label: 'Section 137 Bond (2 yrs)', detail: 'Guarantees up to €25,000 of certain fines/penalties when no director lives in the EEA.' }
      ],
      footerNote: 'Very large groups with turnover of €750 million or more pay a 15% minimum rate. General information, not legal or tax advice.'
    },
    postFormationTimeline: {
      eyebrow: 'After incorporation',
      heading: 'What must be filed after incorporation',
      subtitle: 'Irish LTDs meet clear statutory milestones in year one and every year after.',
      milestones: [
        { time: '5–10 working days', title: 'CRO Certificate issued', detail: 'Certificate of incorporation, constitution and share certificates delivered.' },
        { time: 'Within 5 months', title: 'RBO Beneficial Ownership', detail: 'Beneficial owners filed with the Register of Beneficial Ownership (included in Dublin Prestige).' },
        { time: 'After formation', title: 'Revenue Tax Registration', detail: 'Corporation Tax registration prepared, and VAT where your activity needs it (included in Dublin Prestige).' },
        { time: 'Every year', title: 'Annual Return (Form B1)', detail: 'Filed with the CRO each year; statutory registers and minutes kept up to date.' }
      ],
      callout: {
        highlight: 'Need an EEA-resident director?',
        text: 'We arrange either a €2,000 Section 137 bond (2 years) or an identity-checked EEA-resident nominee director.',
        ctaLabel: 'Explore Nominee Directors',
        ctaTo: '/nominee-director-services'
      }
    },
    heroCard: {
      eyebrow: 'IRELAND · PRIVATE COMPANY LIMITED BY SHARES (LTD)',
      title: 'YOUR IRISH COMPANY',
      subtitle: 'DUBLIN REGISTERED OFFICE · CRO FILING',
      rows: [
        { label: 'Dublin Signature', value: '£399' },
        { label: 'Dublin Prestige', value: '£599' },
        { label: 'CRO fee & secretary · 12m', value: 'INCL.' },
        { label: 'Section 137 bond (non-EEA)', value: '€2,000 / 2 yrs' }
      ],
      note: '£399 one-off · CRO filing fee included · no VAT added.'
    },
    seo: {
      title: 'Ireland Company Formation for Non-Residents | Irish LTD from £399 | UK Business Experts',
      description: 'Form an Irish private limited company (LTD) from abroad. From £399 with the CRO fee, company secretary, Dublin registered office and VIN application included.',
      h1: 'Ireland company formation for non-residents. Your Irish LTD, set up correctly.',
      h2: 'Two packages. Everything Ireland requires.'
    }
  },
  {
    slug: 'germany',
    name: 'Germany',
    officialName: 'GmbH or UG (haftungsbeschränkt)',
    region: 'Europe',
    flagCode: 'de',
    photoUrl: '/img/photos/de.jpg',
    startingPrice: 'from €4,810',
    currency: 'EUR',
    timeline: '2–4 weeks',
    summary: 'Form a German UG or GmbH without travelling to Germany. UG from €4,810, all-in: notary and register fees, remote signing, English documents, bank account support and registrations.',
    heroSubtitle: 'Form a German UG or GmbH without travelling to Germany. UG from €4,810, all-in: notary and register fees, remote signing, English documents, bank account support and registrations. Formed by a specialist German law firm, no VAT added.',
    isCoreEight: true,
    highlights: [
      'Notary & Commercial Register fees included',
      'Remote signing by power of attorney',
      'Bilingual German / English documents',
      'Business bank account & Transparency Register support'
    ],
    formationDetails: {
      entityType: 'GmbH or Unternehmergesellschaft (UG)',
      taxSummary: '~30% combined corporate + trade tax depending on municipality.',
      residencyRule: 'Foreign directors and shareholders permitted.',
      remoteSetup: 'Possible via apostilled Power of Attorney or video notary.'
    },
    requirements: [
      'Share capital deposit in German/EU business account',
      'Notarised Articles of Association',
      'German business address'
    ],
    documents: [
      'Passport and apostilled Power of Attorney (if remote)',
      'Shareholder structure & business description'
    ],
    processSteps: [
      { step: '01', title: 'Name & Documents', description: 'Name checked with the court and chamber of commerce; articles and formation deed drafted with the notary.', duration: 'Days 1–3' },
      { step: '02', title: 'Your Signatures', description: 'Power of attorney and managing director declaration signed abroad (legalised or apostilled).', duration: 'Week 1' },
      { step: '03', title: 'Notarisation', description: 'Deed notarised in Germany; the company exists "in formation".', duration: 'Week 1–2' },
      { step: '04', title: 'Bank & Capital', description: 'Company account opened and share capital paid in (from €1 UG / €12,500 GmbH).', duration: 'Week 2–3' },
      { step: '05', title: 'Registered', description: 'Commercial Register entry, then business (Gewerbe), tax and Transparency Register.', duration: 'Week 2–4' }
    ],
    packages: [
      {
        id: 'de-ug',
        name: 'UG (haftungsbeschränkt)',
        price: '€4,810',
        billingCycle: 'one-off',
        description: 'The "mini-GmbH": full limited liability with share capital from €1 and one adviser on WhatsApp throughout.',
        features: [
          'Minimum share capital from €1',
          'Notary & Handelsregister coordination',
          '25% annual profit retention until €25k',
          'Convertible to GmbH once capital reaches €25k'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_de_ug'
      },
      {
        id: 'de-gmbh',
        name: 'GmbH',
        badge: 'Full GmbH',
        price: '€7,010',
        billingCycle: 'one-off',
        description: 'Standard German GmbH (€25,000 share capital; at least €12,500 paid into the company account at formation).',
        features: [
          'Full GmbH €25,000 capital structure',
          'Remote POA / video notary coordination',
          'Handelsregister & Steuernummer guidance',
          'Optional German office (€250/month)'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_de_gmbh',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'de-1', category: 'Company Formation', question: 'Can I form a German company without going to Germany?', answer: 'Yes. Shareholders sign a notarised power of attorney in their own country and the managing director signs the required declaration abroad. Our law firm partner represents you at the German notary. No residence permit is needed.' },
      { id: 'de-2', category: 'Structure', question: 'UG or GmbH: which should I choose?', answer: 'Choose a UG to start with very little capital; it must keep 25% of its yearly profit until its capital reaches €25,000, then it can become a GmbH. Choose a GmbH if you have the capital and want the strongest standing with banks and large customers.' },
      { id: 'de-3', category: 'Pricing', question: 'What exactly is included in the price?', answer: 'Name check, articles and formation deed, notary and Commercial Register fees (for up to two shareholders), remote signing by power of attorney, bilingual German/English documents, bank account support, Transparency Register entry and business registration. No VAT is added. Not included: the German registered office (€250/month), tax office registration and VAT ID (fixed price on request), and ongoing accounting.' },
      { id: 'de-4', category: 'Address', question: 'Do I need a German address?', answer: 'Yes. Every German company needs a business address in Germany as its seat. A virtual office is usually not enough for tax purposes. We can arrange a real registered office €250 a month, billed yearly.' },
      { id: 'de-5', category: 'Banking', question: 'Can I open the bank account remotely?', answer: 'Many German banks ask the managing director to identify in person, but some open accounts remotely, and our partner works with a bank that does. Bank decisions are always the bank\'s own.' },
      { id: 'de-6', category: 'Capital', question: 'What happens to the share capital?', answer: 'It is paid into the company\'s own bank account and remains the company\'s money, available for business expenses once the company is registered.' },
      { id: 'de-7', category: 'Timeline', question: 'How long does it take?', answer: 'Usually two to four weeks from instruction. Documents can be ready within a few business days; the register confirmation usually follows about two weeks after filing.' },
      { id: 'de-8', category: 'Accounting', question: 'Who does the accounting afterwards?', answer: 'German companies need a German tax adviser for bookkeeping, annual accounts and tax returns. We introduce you to one and quote it with your formation.' }
    ],
    comparison: {
      heading: 'UG or GmbH. Same protection, different start.',
      subtitle: 'One London adviser on WhatsApp throughout; register extract in 2–4 weeks.',
      columns: ['Feature', 'UG (haftungsbeschränkt)', 'GmbH'],
      rows: [
        ['Minimum share capital', 'From €1', '€25,000 (€12,500 paid in at formation)'],
        ['Profit retention', '25% of yearly profit until €25k', 'No mandatory retention'],
        ['Can convert to GmbH', 'Yes, once capital reaches €25k', 'Already a full GmbH'],
        ['Our all-in formation price', '€4,810', '€7,010']
      ]
    },
    guarantee: {
      title: 'Formed, or refunded',
      summary: 'German notary coordination and Handelsregister filing backed by one London point of contact.'
    },
    feeNotes: [
      'German registered office required as the company seat: €250/month (billed yearly), or use your own German business address (a virtual office is usually not enough for tax purposes).',
      'Includes notary and Commercial Register fees for up to 2 individual shareholders. Foreign corporate shareholder (parent company abroad): +€1,145.',
      'Tax office registration & VAT ID: through our German tax adviser partner, fixed price on request. No VAT added to our €4,810 (UG) or €7,010 (GmbH) formation prices.'
    ],
    specialCallout: {
      eyebrow: 'How remote formation works · Vollmacht signed abroad',
      heading: 'German notary rules. Signed from your country.',
      description: 'Every German company must be founded before a notary. You do not need to be in the room: you sign a power of attorney where you live, and our law firm partner represents you at the German notary.',
      steps: [
        { num: '01', title: 'Sign a power of attorney at home', detail: 'Before a local notary, then legalised or apostilled as your country requires. We send the exact wording.' },
        { num: '02', title: 'We represent you at the German notary', detail: 'The formation deed is notarised in Germany. Your company exists from that moment as a GmbH or UG "in formation".' },
        { num: '03', title: 'Capital paid, register entry follows', detail: 'Once the share capital is in the company account, the notary files with the Commercial Register.' }
      ]
    },
    taxAndRules: {
      eyebrow: 'Who forms your company · German rules',
      heading: 'A German law firm. One London adviser.',
      subtitle: 'Your company is formed by our partner, a specialist German law firm in commercial and corporate law, working with a German notary and tax advisers.',
      facts: [
        { metric: '~30%', label: 'Typical combined tax', detail: 'Typical total tax on company profits (15% corporate income tax + 5.5% solidarity surcharge + municipal trade tax).' },
        { metric: '19% / 7%', label: 'German VAT rates', detail: '19% standard VAT rate; 7% reduced rate on some goods. Tax office & VAT ID registration quoted on request.' },
        { metric: 'Law Firm', label: 'Commercial & corporate law', detail: 'Bilingual German/English formation deed, Transparency Register entry, and Commercial Register filing.' },
        { metric: 'Tax Adviser', label: 'Ongoing German accounting', detail: 'Yearly annual accounts published and tax returns filed through a German tax adviser we introduce.' }
      ],
      footerNote: 'Trade tax depends on where the company is seated. Your home country may also tax you. This is general information, not tax advice.'
    },
    heroCard: {
      eyebrow: 'YOUR GERMAN COMPANY · LIVE QUOTE',
      title: 'YOUR COMPANY UG',
      subtitle: 'UG (HAFTUNGSBESCHRÄNKT) · COMMERCIAL REGISTER',
      rows: [
        { label: 'Notary & register fees', value: 'INCL.' },
        { label: 'Remote signing · English docs', value: 'INCL.' },
        { label: 'Bank support · registrations', value: 'INCL.' },
        { label: 'All-in formation', value: '€4,810 (UG) / €7,010 (GmbH)' }
      ],
      note: 'No VAT added. German registered office €250/month, required as the company seat.'
    },
    seo: {
      title: 'Germany Company Formation (UG & GmbH) for Non-Residents from €4,810 | UK Business Experts',
      description: 'Incorporate a German UG (from €4,810) or GmbH (from €7,010) with remote notary coordination, Handelsregister filing, and one London adviser.',
      h1: 'Your German company, notarised and registered. Signed from home.',
      h2: 'UG or GmbH. Same protection, different start.'
    }
  },
  {
    slug: 'estonia',
    name: 'Estonia',
    officialName: 'Osaühing (OÜ)',
    region: 'Europe',
    flagCode: 'ee',
    photoUrl: '/img/photos/ee.jpg',
    startingPrice: 'from £495',
    currency: 'GBP',
    timeline: '1–3 working days',
    summary: 'Launch a digital-first Estonian OÜ via e-Residency with 0% corporate tax on retained and reinvested profits.',
    heroSubtitle: 'Designed for location-independent founders and digital businesses operating across the EU.',
    isCoreEight: true,
    highlights: [
      '0% corporate tax on retained/reinvested profits',
      '99% online company administration',
      'Mandatory local Contact Person & Tallinn address included',
      'Fast e-Business Register filing'
    ],
    formationDetails: {
      entityType: 'Estonian Private Limited Company (OÜ)',
      taxSummary: '0% tax on retained profits; 20%–22% only when dividends are distributed.',
      residencyRule: '100% foreign ownership; requires a licensed local Contact Person when managed from abroad.',
      remoteSetup: 'Digital formation with e-Residency card (collected at an embassy/pickup point).'
    },
    requirements: [
      'Estonian e-Residency digital ID card (or Power of Attorney)',
      'Estonian legal address & Contact Person (included)'
    ],
    documents: [
      'e-Residency card or passport + PoA',
      'KYC questionnaire'
    ],
    processSteps: [
      { step: '01', title: 'Address & Contact Person', description: 'Assign Tallinn legal address and licensed Contact Person.', duration: 'Day 1' },
      { step: '02', title: 'e-Business Register Filing', description: 'Submit digital articles and receive OÜ registration.', duration: '1–3 working days' }
    ],
    packages: [
      {
        id: 'ee-standard',
        name: 'Estonia OÜ Formation',
        price: '£495',
        billingCycle: 'one-off',
        description: 'OÜ incorporation plus 12 months Tallinn address and Contact Person.',
        features: [
          'e-Business Register filing',
          '12 months Tallinn legal address',
          '12 months licensed Contact Person',
          'EU VAT registration guidance'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_ee_standard',
        isPopular: true
      }
    ],
    faqs: [],
    seo: {
      title: 'Estonia OÜ Company Formation from £495 | e-Residency | UK Business Experts',
      description: 'Form an Estonian OÜ from £495 with legal address and Contact Person included. 0% corporate tax on reinvested profits.',
      h1: 'Estonia Company Formation (OÜ)',
      h2: 'Digital-first EU incorporation with 0% tax on retained profits'
    }
  },
  {
    slug: 'malta',
    name: 'Malta',
    officialName: 'Malta Private Limited Liability Company (Ltd)',
    region: 'Europe',
    flagCode: 'mt',
    photoUrl: '/img/photos/mt.jpg',
    startingPrice: 'from £1,895',
    currency: 'GBP',
    timeline: '5–10 working days',
    summary: 'EU English-speaking Mediterranean jurisdiction with an imputation tax system and strong international holding/trading appeal.',
    heroSubtitle: 'Combine EU Single Market membership with English-language company law and structured corporate governance.',
    isCoreEight: false,
    highlights: [
      'EU Member State & English official language',
      'Full imputation tax refund system',
      'MBR electronic registration'
    ],
    formationDetails: {
      entityType: 'Malta Private Limited Liability Company (Ltd)',
      taxSummary: '35% standard rate with shareholder tax refund mechanisms reducing effective rate for qualifying trading/holding structures.',
      residencyRule: '100% foreign ownership permitted; local Company Secretary recommended.',
      remoteSetup: 'Completed remotely via Malta Business Registry (MBR).'
    },
    requirements: ['Company name', 'Minimum €1,165 share capital (20% paid up)', 'Malta registered office'],
    documents: ['Certified passport', 'Proof of address', 'Bank reference letter'],
    processSteps: [
      { step: '01', title: 'KYC & Capital', description: 'Complete due diligence and deposit initial share capital.', duration: 'Days 1–3' },
      { step: '02', title: 'MBR Incorporation', description: 'File Memorandum & Articles with Malta Business Registry.', duration: '5–10 working days' }
    ],
    packages: [
      {
        id: 'mt-standard',
        name: 'Malta Ltd Formation',
        price: '£1,895',
        billingCycle: 'one-off',
        description: 'MBR registration, Company Secretary setup, and Malta registered office.',
        features: ['MBR filing', '12 months Malta registered office', 'Company Secretary coordination'],
        stripePaymentLink: 'https://buy.stripe.com/test_mt_standard',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'mt-1', category: 'Company Formation', question: 'What is the minimum share capital for a Malta Ltd?', answer: 'The minimum authorised share capital is €1,165, with at least 20% paid up upon incorporation.' }
    ],
    seo: {
      title: 'Malta Company Formation from £1,895 | UK Business Experts',
      description: 'Register a Malta Limited Company remotely with MBR filing, local registered office, and tax structuring guidance.',
      h1: 'Malta Company Formation (Ltd)',
      h2: 'English-speaking EU incorporation in the Mediterranean'
    }
  },
  {
    slug: 'france',
    name: 'France',
    officialName: 'SAS / SASU or SARL',
    region: 'Europe',
    flagCode: 'fr',
    photoUrl: '/img/photos/fr.jpg',
    startingPrice: 'from £1,695',
    currency: 'GBP',
    timeline: '7–14 working days',
    summary: 'Form a French SAS or SASU to trade across France and the EU with flexible governance and a Kbis extract.',
    heroSubtitle: 'Establish a credible French corporate presence with SAS/SASU formation, capital deposit, and Infogreffe registration.',
    isCoreEight: false,
    highlights: [
      'Flexible SAS / SASU corporate structure',
      'Official Extrait Kbis issued',
      'Direct access to Eurozone & French market'
    ],
    formationDetails: {
      entityType: 'SAS / SASU (Société par Actions Simplifiée)',
      taxSummary: '25% standard Corporate Tax (15% reduced rate on first €42,500 for qualifying SMEs).',
      residencyRule: 'Foreign directors and shareholders permitted.',
      remoteSetup: 'Completed remotely via digital capital deposit and Guichet Unique.'
    },
    requirements: ['French registered office / domiciliation', 'Share capital deposit certificate', 'Legal notice publication'],
    documents: ['Passport', 'Proof of address', 'Non-conviction declaration'],
    processSteps: [
      { step: '01', title: 'Statutes & Capital Deposit', description: 'Draft French statutes and deposit share capital.', duration: 'Days 1–5' },
      { step: '02', title: 'Kbis Issuance', description: 'Publish legal notice and file via Guichet Unique for Kbis.', duration: '7–14 working days' }
    ],
    packages: [
      {
        id: 'fr-sas',
        name: 'France SAS / SASU Formation',
        price: '£1,695',
        billingCycle: 'one-off',
        description: 'Complete French SAS/SASU incorporation, legal notice, and Kbis registration.',
        features: ['Statutes drafting', 'Legal notice & Guichet Unique filing', 'Extrait Kbis & SIREN/SIRET'],
        stripePaymentLink: 'https://buy.stripe.com/test_fr_sas',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'fr-1', category: 'Company Formation', question: 'Why choose a French SAS or SASU?', answer: 'An SAS (or single-shareholder SASU) provides flexible corporate governance, limited liability, and an official Extrait Kbis recognised across France and the EU.' }
    ],
    seo: {
      title: 'France Company Formation (SAS / SASU) from £1,695 | UK Business Experts',
      description: 'Incorporate a French SAS or SASU remotely from £1,695 with statutes, capital deposit guidance, and Extrait Kbis.',
      h1: 'France Company Formation (SAS & SASU)',
      h2: 'Flexible French incorporation for European market expansion'
    }
  },
  {
    slug: 'bulgaria',
    name: 'Bulgaria',
    officialName: 'EOOD / OOD (Limited Liability Company)',
    region: 'Europe',
    flagCode: 'bg',
    photoUrl: '/img/photos/bg.jpg',
    startingPrice: 'from £895',
    currency: 'EUR',
    timeline: '5–7 working days',
    summary: 'Form a Bulgarian EOOD or OOD remotely and benefit from the EU’s lowest headline 10% flat corporate tax rate.',
    heroSubtitle: 'Incorporate a Bulgarian private limited company (EOOD for single owner, OOD for multiple owners) with Commercial Register filing, capital account, and local registered office.',
    isCoreEight: false,
    highlights: [
      '10% flat Corporate Income Tax (lowest in EU)',
      '5% dividend withholding tax',
      'Minimum 2 BGN (~€1) share capital',
      'Remote setup via apostilled Power of Attorney'
    ],
    formationDetails: {
      entityType: 'EOOD (Single-member) / OOD (Multi-member) LLC',
      taxSummary: '10% flat Corporate Income Tax; 5% dividend withholding tax; 20% standard VAT.',
      residencyRule: 'No statutory residency rule for the manager; a Bulgarian-resident manager is recommended for tax residency and banking.',
      remoteSetup: 'Completed remotely via notarised & apostilled Power of Attorney and capital deposit account.'
    },
    requirements: [
      'Bulgarian registered office address',
      'Capital deposit account (minimum 2 BGN / ~€1)',
      'Bulgarian Commercial Register (TR) filing'
    ],
    documents: [
      'Passport and proof of address for every shareholder and manager',
      'Notarised & apostilled Power of Attorney and specimen signature',
      'Company name, business activity, and shareholding split'
    ],
    processSteps: [
      { step: '01', title: 'KYC & Document Prep', description: 'Check name availability and prepare bilingual Articles, Power of Attorney, and specimen signature.', duration: 'Days 1–2' },
      { step: '02', title: 'Notarise & Capital Deposit', description: 'Sign and apostille documents abroad; we open the capital deposit account in Bulgaria.', duration: 'Days 2–4' },
      { step: '03', title: 'Commercial Register Entry', description: 'Submit to the Bulgarian Commercial Register and obtain your EIK registration number.', duration: '5–7 working days' }
    ],
    packages: [
      {
        id: 'bg-eood',
        name: 'Bulgaria EOOD / OOD Formation',
        price: '£895',
        billingCycle: 'one-off',
        description: 'Complete Bulgarian EOOD or OOD incorporation via remote Power of Attorney, including Commercial Register filing.',
        features: [
          'Name check & bilingual incorporation documents',
          'Remote Power of Attorney coordination',
          'Capital deposit account & Commercial Register filing',
          'EIK registration & optional Bulgarian registered office'
        ],
        stripePaymentLink: 'https://buy.stripe.com/test_bg_eood',
        isPopular: true
      }
    ],
    faqs: [
      { id: 'bg-1', category: 'Company Formation', question: 'Can a non-resident form a Bulgarian EOOD or OOD remotely?', answer: 'Yes. Foreign nationals and companies can own 100% of a Bulgarian EOOD or OOD. Incorporation can be completed remotely using a notarised and apostilled Power of Attorney.' },
      { id: 'bg-2', category: 'Tax', question: 'What is the corporate tax rate in Bulgaria?', answer: 'Bulgaria has a flat 10% Corporate Income Tax rate and a 5% dividend withholding tax. Where the company is managed can affect tax residency, so a local manager is often recommended for substance.' }
    ],
    taxAndRules: {
      eyebrow: 'Bulgarian Company Rules',
      heading: 'Key figures for a Bulgarian EOOD / OOD',
      subtitle: 'EU single-market access with a 10% flat corporate tax rate.',
      facts: [
        { metric: '10%', label: 'Flat Corporate Tax', detail: 'One of the lowest corporate income tax rates in the European Union.' },
        { metric: '5%', label: 'Dividend Tax', detail: '5% withholding tax on distributed dividends.' },
        { metric: '20%', label: 'Standard VAT', detail: 'EU VAT registration available where trading thresholds or needs apply.' }
      ]
    },
    heroCard: {
      eyebrow: 'YOUR BULGARIAN COMPANY · LIVE QUOTE',
      title: 'YOUR COMPANY EOOD',
      subtitle: 'LIMITED LIABILITY · BULGARIA (EU)',
      rows: [
        { label: 'Commercial Register', value: 'INCL.' },
        { label: 'Remote signing', value: 'POA' },
        { label: 'Corporate tax', value: '10% flat' },
        { label: 'Starting from', value: '£895' }
      ],
      note: 'Registered office, VAT registration, and resident manager services available.'
    },
    seo: {
      title: 'Bulgaria Company Formation (EOOD & OOD) from £895 | UK Business Experts',
      description: 'Incorporate a Bulgarian EOOD or OOD remotely from £895 with 10% flat corporate tax, Power of Attorney setup, and Commercial Register filing.',
      h1: 'Bulgaria EOOD / OOD Company Formation',
      h2: 'EU incorporation with 10% flat corporate tax'
    }
  }
]

export const SERVICES: ServiceItem[] = [
  {
    slug: 'company-formation',
    title: 'Company Formation',
    shortDesc: 'UK and international incorporations across 11 jurisdictions with written scope and timelines.',
    icon: 'building',
    to: '/company-formation',
    badge: 'From £299'
  },
  {
    slug: 'bank-account-assistance',
    title: 'Business Banking Prep',
    shortDesc: 'Compliance-ready onboarding packs for UK high-street banks, global EMIs, and US/UAE accounts.',
    icon: 'bank',
    to: '/bank-account-assistance'
  },
  {
    slug: 'tax-accounting-compliance',
    title: 'UK Accounting & Tax',
    shortDesc: 'Statutory annual accounts, CT600 Corporation Tax returns, and non-resident director support.',
    icon: 'calc',
    to: '/tax-accounting-compliance',
    badge: 'From £699/yr'
  },
  {
    slug: 'bookkeeping',
    title: 'Managed Bookkeeping',
    shortDesc: 'Monthly reconciliations, FreeAgent/Xero ledgers, and clear management figures.',
    icon: 'receipt',
    to: '/bookkeeping',
    badge: 'From £89/mo'
  },
  {
    slug: 'vat-compliance',
    title: 'VAT & Statutory Filings',
    shortDesc: 'UK VAT registration (£100 with plan / £144 standalone), quarterly VAT returns (£119/qtr), and statutory filings.',
    icon: 'shield',
    to: '/vat-compliance',
    badge: 'From £100'
  },
  {
    slug: 'corporate-services',
    title: 'London Registered Office',
    shortDesc: 'Prestigious 124 City Road, London EC1V 2NX registered office and director service address.',
    icon: 'pin',
    to: '/company-formation#london-address'
  },
  {
    slug: 'commodity-code-classification',
    title: 'Commodity Code Classification',
    shortDesc: 'Accurate UK HS tariff codes for imports and exports to avoid customs delays and wrong duty rates.',
    icon: 'box',
    to: '/commodity-code-classification',
    badge: 'From £149'
  }
]

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Company Formation',
    question: 'Can I form a company as a non-resident?',
    answer: 'Yes. All ten jurisdictions allow foreign ownership. Some require a local person: Singapore requires a resident director, Hong Kong a local company secretary, Ireland an EEA-resident director (or Section 137 bond), and Estonia a licensed contact person — all of which we can coordinate.'
  },
  {
    id: 'faq-2',
    category: 'Company Formation',
    question: 'Can everything be done remotely?',
    answer: 'Company setup can be completed remotely in all ten jurisdictions. Two optional or one-off steps need you in person: biometrics for a UAE residence visa (only if you request one) and collecting your Estonian e-Residency card at a pickup point. Some traditional banks may also request a video or in-person meeting.'
  },
  {
    id: 'faq-3',
    category: 'Company Formation',
    question: 'Which jurisdiction registers fastest?',
    answer: 'Hong Kong (within 1 hour online for straightforward cases) and Singapore (minutes after filing, 1–3 business days overall) are the fastest, followed by the UK (24–48 hours after identity checks). Germany is the slowest, typically 4–6 weeks.'
  },
  {
    id: 'faq-4',
    category: 'Accounting & Tax',
    question: 'Can I buy accounting separately?',
    answer: 'Yes. New and existing companies can use our UK accounting, bookkeeping, VAT, and Corporation Tax services — even if your company was registered elsewhere.'
  },
  {
    id: 'faq-5',
    category: 'Banking',
    question: 'Does formation guarantee a bank account?',
    answer: 'No. Banks and electronic money institutions make independent compliance decisions. We assess your residency, sector, and transaction profile first, then prepare a clean application pack to maximise approval.'
  },
  {
    id: 'faq-6',
    category: 'Accounting & Tax',
    question: 'Where will my company pay tax?',
    answer: 'Tax residence depends on where the company is centrally managed and controlled, its trading activities, and applicable double-taxation treaties — not solely where it is registered. Always obtain advice for your specific circumstances.'
  },
  {
    id: 'faq-7',
    category: 'Commodity Codes',
    question: 'What is a UK commodity code?',
    answer: 'A 10-digit UK Trade Tariff classification for physical goods, used in customs declarations to determine import duty, import VAT, and trade measures. It differs from a SIC code, which classifies business activity at Companies House.'
  },
  {
    id: 'faq-8',
    category: 'General',
    question: 'Are you a government agency?',
    answer: 'No. UK Business Experts Ltd (Company No. 17359654) is an independent private corporate advisory firm. Official registrations and certificates are issued by the relevant government registries.'
  },
  {
    id: 'faq-9',
    category: 'Pricing',
    question: 'Where can I see prices?',
    answer: 'Each jurisdiction has its own page with packages, inclusions and government fees. Choose a jurisdiction above to view them.'
  }
]

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'choosing-between-uk-ltd-us-llc-and-uae-free-zone',
    title: 'UK Ltd vs US LLC vs UAE Free Zone: How Non-Resident Founders Should Choose in 2026',
    h1: 'UK Ltd vs US LLC vs UAE Free Zone: How Non-Resident Founders Should Choose',
    h2: 'Comparing setup cost, banking realities, tax compliance, and customer trust',
    excerpt: 'A practical, hype-free comparison for international founders deciding where to incorporate their next trading or holding company.',
    category: 'Jurisdiction Guides',
    tags: ['UK Ltd', 'US LLC', 'UAE Free Zone', 'Non-Resident Founders'],
    featuredImage: '/img/photos/london-city.jpg',
    imageAlt: 'London financial district skyline representing international corporate structuring',
    authorName: 'UK Business Experts Advisory Team',
    publishedAt: '2026-11-18',
    readingTime: '6 min read',
    seoTitle: 'UK Ltd vs US LLC vs UAE Free Zone for Non-Residents | UK Business Experts',
    seoDescription: 'Compare UK Limited Companies (from £199), US LLCs (from $329), and UAE Free Zones (from £2,495) on banking, tax compliance, and setup speed.',
    body: [
      'International founders rarely struggle to find a formation agent — they struggle to get a straight answer on which jurisdiction actually fits their customers, banking needs, and compliance budget.',
      'A UK Private Limited Company (starting from £199) remains one of the most versatile structures globally: 24–48 hour digital filing, no resident director requirement, and immediate recognition across European and Commonwealth payment providers.',
      'A US LLC in Wyoming or Delaware (starting from $329 plus state fees) is often the strongest choice when your primary customers or SaaS payment rails are in North America, provided you budget for annual IRS Form 5472 reporting.',
      'Meanwhile, a UAE Free Zone company (starting from £2,495) makes commercial sense when you are serving Middle East clients, relocating personally, or building a regional base — rather than simply chasing zero-tax headlines without considering banking substance.',
      'Before paying any government fee, we review your residency, customer geography, and banking profile in writing so you incorporate once and avoid costly restructuring later.'
    ]
  },
  {
    slug: 'why-non-resident-uk-bank-applications-get-declined',
    title: 'Why Non-Resident UK Bank Applications Get Declined — And How to Prepare',
    h1: 'Why Non-Resident UK Bank Applications Get Declined — And How to Prepare',
    h2: 'What compliance teams actually check before approving a UK business account',
    excerpt: 'Banks and EMIs reject incomplete or vague applications within days. Learn how to structure your KYC pack, website, and source-of-funds narrative before applying.',
    category: 'Banking & KYC',
    tags: ['Business Banking', 'KYC', 'UK Ltd', 'EMIs'],
    featuredImage: '/img/photos/office-meeting.jpg',
    imageAlt: 'London corporate advisers reviewing business banking compliance documentation',
    authorName: 'UK Business Experts Advisory Team',
    publishedAt: '2026-11-24',
    readingTime: '5 min read',
    seoTitle: 'Why Non-Resident UK Bank Applications Get Declined | UK Business Experts',
    seoDescription: 'Understand why UK banks and EMIs decline non-resident applications and how to prepare a compliance-ready KYC and source-of-funds pack.',
    body: [
      'Incorporating a UK Limited Company takes 24–48 hours, yet many international founders hit a wall when opening a business bank or Electronic Money Institution (EMI) account.',
      'Most rejections are not caused by the founder’s nationality alone — they happen because the application lacks a coherent commercial narrative, verifiable website, or clear source-of-funds documentation.',
      'Compliance teams expect your Companies House SIC codes, trading website, supplier/customer countries, and expected monthly turnover to align seamlessly.',
      'Before you submit an application, we pre-assess your residency and industry profile against UK high-street banks and regulated EMIs, then assemble a clean onboarding dossier to maximise approval readiness.'
    ]
  },
  {
    slug: 'uk-statutory-accounts-ct600-and-cs01-deadlines',
    title: 'UK Statutory Accounts, CT600 & Confirmation Statement Deadlines Explained',
    h1: 'UK Statutory Accounts, CT600 & Confirmation Statement Deadlines Explained',
    h2: 'Every annual Companies House and HMRC filing obligation for non-resident directors',
    excerpt: 'Missing a UK filing deadline triggers automatic penalties even if your company made zero profit. Here is the exact compliance calendar every director should follow.',
    category: 'Tax & Accounting',
    tags: ['UK Accounting', 'CT600', 'CS01', 'HMRC'],
    featuredImage: '/img/photos/gb.jpg',
    imageAlt: 'London skyline representing UK Companies House and HMRC statutory compliance',
    authorName: 'UK Business Experts Advisory Team',
    publishedAt: '2026-11-29',
    readingTime: '5 min read',
    seoTitle: 'UK Statutory Accounts, CT600 & CS01 Deadlines | UK Business Experts',
    seoDescription: 'A clear calendar of Companies House annual accounts, Confirmation Statement (CS01), and HMRC Corporation Tax (CT600) deadlines for UK Ltds.',
    body: [
      'A common misconception among overseas founders is that a UK company with no UK-based customers does not need to file annual accounts or tax returns. In reality, every active or dormant UK Limited Company has strict statutory duties.',
      'First, a Confirmation Statement (CS01) must be filed with Companies House at least once every 12 months to confirm directors, shareholders, share capital, and PSCs.',
      'Second, statutory annual accounts are due at Companies House 9 months after your financial year-end (or 21 months from incorporation for your first period), with automatic late-filing penalties starting at £150.',
      'Third, Corporation Tax is payable 9 months and 1 day after the accounting period ends, and the CT600 return is due to HMRC within 12 months — handled cleanly through our London accounting partner.'
    ]
  },
  {
    slug: 'uk-trade-tariff-commodity-codes-for-importers',
    title: 'UK Trade Tariff Commodity Codes: Avoiding Customs Holds & Overpaid Duty',
    h1: 'UK Trade Tariff Commodity Codes: Avoiding Customs Holds & Overpaid Duty',
    h2: 'How accurate 10-digit HS/CN classification protects margins and prevents border delays',
    excerpt: 'Guessing an HS code on a commercial invoice can trigger HMRC border inspections, back-dated duty bills, or blocked VAT reclaims.',
    category: 'Trade & Customs',
    tags: ['Commodity Codes', 'UK Trade Tariff', 'Import / Export', 'EORI'],
    featuredImage: '/img/photos/office-team.jpg',
    imageAlt: 'Trade compliance specialists classifying 10-digit UK Trade Tariff commodity codes',
    authorName: 'UK Business Experts Advisory Team',
    publishedAt: '2026-12-01',
    readingTime: '4 min read',
    seoTitle: 'UK Trade Tariff Commodity Codes Guide | UK Business Experts',
    seoDescription: 'Learn how accurate 10-digit UK Trade Tariff commodity code classification prevents customs holds, overpaid duty, and HMRC penalties.',
    body: [
      'Every physical product imported into or exported from the United Kingdom requires an accurate 10-digit UK Trade Tariff commodity code on customs declarations.',
      'Even a small misclassification between materials, assembly state, or end use can change the applicable Customs Duty rate, anti-dumping measures, or import VAT treatment.',
      'Relying on generic supplier invoices or automated guesses exposes the UK importer of record to post-clearance HMRC audits and unexpected duty demands.',
      'Our specialists classify your SKUs against the official UK Global Tariff and General Rules for Interpretation, delivering a written classification schedule you can hand directly to your freight forwarder.'
    ]
  }
]
