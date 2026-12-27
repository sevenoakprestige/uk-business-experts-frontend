<script setup lang="ts">
const fallbackSiteTitle = 'Nominee Director Services in 11 Countries | UK, Ireland, Bulgaria, Germany | UK Business Experts'
const fallbackSiteDesc =
  'Nominee and resident director services in the UK, Ireland, Bulgaria, Germany, Singapore, Hong Kong, the UAE, the US, Estonia, Malta and France. See which countries require a local director, what a nominee can and cannot do, and request a written quote.'

const { templateProps, extraSections } = await useAdvisoryPage('nominee-director-services', {
  seoTitle: fallbackSiteTitle,
  seoDescription: fallbackSiteDesc,
  eyebrow: '11 Jurisdictions · Quoted per structure',
  heroTitle: 'Nominee directors in eleven countries. Appointed properly, explained honestly.',
  heroSubtitle: 'Identity-verified nominee and resident directors for companies in the UK, Ireland, Bulgaria, Germany, Singapore and six more jurisdictions. Each appointment runs under a written service agreement, and we quote it after checking what your company actually needs.',
  pillarsEyebrow: 'Transparent Governance',
  pillarsHeading: 'Compliant local representation, never secrecy',
  pillars: [],
  bandEyebrow: 'Compliance Boundaries',
  bandTitle: 'What a nominee director does — and does not do',
  bandSubtitle: 'Beneficial owners are always disclosed on PSC/UBO registers and to banks.',
  bandBullets: [],
  plansEyebrow: 'Engagement Scope',
  plansHeading: 'Quoted per jurisdiction and risk profile',
  plans: [],
  stepsEyebrow: 'Appointment Process',
  stepsHeading: 'How to appoint a nominee director',
  steps: [],
  faqsEyebrow: 'Nominee FAQs',
  faqsHeading: 'Nominee director questions',
  faqs: []
})

useHead({
  link: [{ rel: 'canonical', href: 'https://www.ukbusinessexperts.com/nominee-director-services' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () => JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://www.ukbusinessexperts.com/#org',
            name: 'UK Business Experts Ltd',
            url: 'https://www.ukbusinessexperts.com/',
            email: 'advisory@ukbusinessexperts.com',
            identifier: 'Companies House 17359654',
            address: {
              '@type': 'PostalAddress',
              streetAddress: '124 City Road',
              addressLocality: 'London',
              postalCode: 'EC1V 2NX',
              addressCountry: 'GB'
            }
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ukbusinessexperts.com/' },
              { '@type': 'ListItem', position: 2, name: 'Additional services', item: 'https://www.ukbusinessexperts.com/corporate-services' },
              { '@type': 'ListItem', position: 3, name: 'Nominee director services', item: 'https://www.ukbusinessexperts.com/nominee-director-services' }
            ]
          },
          {
            '@type': 'Service',
            name: 'Nominee and resident director services',
            serviceType: 'Nominee director',
            provider: { '@id': 'https://www.ukbusinessexperts.com/#org' },
            areaServed: countries.value.map(c => c.name),
            description: 'Appointment of identity-verified nominee and resident directors under a written service agreement, quoted per jurisdiction after KYC.'
          },
          {
            '@type': 'HowTo',
            name: 'How to appoint a nominee director',
            step: steps.value.map((s: any) => ({
              '@type': 'HowToStep',
              name: s.title,
              text: s.desc
            }))
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqs.value.map((f: any) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a }
            }))
          }
        ]
      })
    }
  ]
})

interface CountryRule {
  name: string
  slug?: string
  status: 'required' | 'recommended' | 'optional'
  statusLabel: string
  rule: string
  whenUsed: string
}

const fallbackCountries: CountryRule[] = [
  {
    name: 'Ireland',
    slug: 'ireland',
    status: 'required',
    statusLabel: 'Required by law',
    rule: 'At least one director must be resident in the European Economic Area (Companies Act 2014, section 137). Since Brexit, a UK resident no longer counts.',
    whenUsed: 'Founders outside the EEA, including the UK, appoint an EEA-resident director at incorporation (or arrange a €2,000 Section 137 bond).'
  },
  {
    name: 'Singapore',
    slug: 'singapore',
    status: 'required',
    statusLabel: 'Required by law',
    rule: 'Every company needs at least one locally resident director. Since 9 June 2025, a paid nominee can only be arranged through a registered corporate service provider.',
    whenUsed: 'Foreign founders without a Singapore work pass need a resident director to incorporate.'
  },
  {
    name: 'Bulgaria',
    slug: 'bulgaria',
    status: 'recommended',
    statusLabel: 'Recommended in practice',
    rule: 'No residency rule for the manager of an EOOD or OOD. Where the company is managed, and who manages it, decides whether the 10% corporate tax stays in Bulgaria.',
    whenUsed: 'A Bulgarian-resident manager supports tax residency, substance and local bank onboarding.'
  },
  {
    name: 'Germany',
    slug: 'germany',
    status: 'recommended',
    statusLabel: 'Recommended in practice',
    rule: 'No residency rule for the Geschäftsführer of a GmbH or UG. Tax residency and treaty access depend on the place of effective management.',
    whenUsed: 'German banks and authorities often expect at least one German- or EU-resident managing director.'
  },
  {
    name: 'Estonia',
    slug: 'estonia',
    status: 'recommended',
    statusLabel: 'Recommended in practice',
    rule: 'The management board can live abroad. A licensed contact person is needed when the address is abroad, and a VAT number now requires proof of an economic connection to Estonia.',
    whenUsed: 'A resident board member is one way to evidence that connection for VAT and banking.'
  },
  {
    name: 'Malta',
    slug: 'malta',
    status: 'recommended',
    statusLabel: 'Recommended in practice',
    rule: 'No residency rule for directors. Directors who meet and decide in Malta help evidence management and control for tax and treaty purposes.',
    whenUsed: 'Malta-resident directors are commonly used to show substance to banks and tax authorities.'
  },
  {
    name: 'United Kingdom',
    slug: 'united-kingdom',
    status: 'optional',
    statusLabel: 'Not required by law',
    rule: 'No residency rule. A UK company needs at least one individual director, and every director and PSC must verify their identity with Companies House.',
    whenUsed: 'UK-resident director for banking, payment providers, marketplaces or a local point of contact.'
  },
  {
    name: 'France',
    slug: 'france',
    status: 'optional',
    statusLabel: 'Not required by law',
    rule: 'No residency rule for the président of an SAS or the gérant of a SARL.',
    whenUsed: 'A France-resident officer can help with bank account opening and local administration.'
  },
  {
    name: 'Hong Kong',
    slug: 'hong-kong',
    status: 'optional',
    statusLabel: 'Not required by law',
    rule: 'No local director rule. The company secretary must be a Hong Kong resident or a Hong Kong company.',
    whenUsed: 'Local director for banking relationships or a Hong Kong presence with suppliers.'
  },
  {
    name: 'UAE',
    slug: 'united-arab-emirates',
    status: 'optional',
    statusLabel: 'Not required by law',
    rule: 'Mainland and free-zone companies can be managed by a non-resident manager.',
    whenUsed: 'A UAE-resident manager helps with banking, visas and day-to-day signing.'
  },
  {
    name: 'United States',
    slug: 'united-states',
    status: 'optional',
    statusLabel: 'Not required by law',
    rule: 'No state requires a US-resident director, officer or manager. A registered agent in the state of formation is required.',
    whenUsed: 'US-based officer for banking, payment processors or US contracts.'
  }
]

const countries = computed<CountryRule[]>(() => {
  const apiList = extraSections.value?.countryRules
  return Array.isArray(apiList) && apiList.length ? apiList : fallbackCountries
})

const selectedCheckCountry = ref<string>('Ireland')
const activeFilter = ref<'all' | 'required' | 'recommended' | 'optional'>('all')

const checkedCountryInfo = computed(() =>
  countries.value.find(c => c.name === selectedCheckCountry.value)
)

const filteredCountries = computed(() => {
  if (activeFilter.value === 'all') return countries.value
  return countries.value.filter(c => c.status === activeFilter.value)
})

const doesList = [
  'Meets a local or EEA residency requirement, where the law has one',
  'Is recorded on the public register and verifies identity where required',
  'Signs statutory documents, resolutions and filings agreed in the service agreement',
  'Gives the company local management for tax residency, substance or banking',
  'Reviews what they sign and keeps proper board records'
]

const doesNotList = [
  'Hide the beneficial owner. Owners are still reported on the PSC or beneficial-ownership register',
  'Run your business day to day or take commercial decisions for you',
  'Sign anything that would breach the law or their duties as a director',
  'Replace your obligation to keep books, file accounts and pay tax',
  'Make a company with no real activity look like it has substance'
]

const reasons = [
  {
    eyebrow: 'Reason 01',
    title: 'The law requires it',
    desc: 'Singapore needs a locally resident director. Ireland needs at least one director resident in the EEA.'
  },
  {
    eyebrow: 'Reason 02',
    title: 'Tax residency and substance',
    desc: 'Where a company is managed can decide where it pays tax. A resident director helps keep management where the company is registered.'
  },
  {
    eyebrow: 'Reason 03',
    title: 'Banking and local partners',
    desc: 'Banks, payment providers and marketplaces often expect a director who lives in the country.'
  }
]

const fallbackSteps = [
  { num: '01', title: 'Request a quote', desc: 'Tell us the country, the company and why you need a local director.' },
  { num: '02', title: 'Identity and AML checks', desc: 'Passport, proof of address, business description, ownership structure and source of funds.' },
  { num: '03', title: 'Service agreement', desc: 'What the director signs, how you report to them, fees, term and how the role ends.' },
  { num: '04', title: 'Appointment filed', desc: 'The director verifies identity where required and is registered with the company registry.' },
  { num: '05', title: 'Ongoing governance', desc: 'Resolutions, annual filings and renewal, documented throughout the year.' }
]

const steps = computed(() => {
  const apiSteps = templateProps.value.steps
  return Array.isArray(apiSteps) && apiSteps.length ? apiSteps : fallbackSteps
})

const quoteFactors = [
  { title: 'Jurisdiction', desc: 'Residency rules, local liability for directors and registry costs differ from country to country.' },
  { title: 'Business activity', desc: 'The sector, countries you trade with and expected transactions set the level of due diligence.' },
  { title: 'Signing scope', desc: 'Statutory documents only, or also bank mandates, contracts and tax filings.' },
  { title: 'New or existing company', desc: 'An existing company needs a review of its records and filings before a director joins.' },
  { title: 'What comes with it', desc: 'Registered office, company secretary, accounting and formation can be quoted together.' }
]

const wontOffer = [
  'Arrangements designed to hide who owns or controls a company',
  'Directors who sign without seeing what they sign',
  'Appointments before identity and AML checks are approved',
  'Structures for companies with no real business purpose'
]

const bundleCards = [
  { title: 'Company formation', desc: 'Incorporation in all eleven jurisdictions, with the director appointed at formation.', label: 'See jurisdictions →', to: '/jurisdictions' },
  { title: 'Accounting and tax', desc: 'Annual accounts and tax returns the director can sign with confidence.', label: 'Accounting →', to: '/tax-accounting-compliance' },
  { title: 'Registered office', desc: 'A local address for the registry and official mail.', label: 'Registered office →', to: '/company-formation/london-office-address' },
  { title: 'Business banking', desc: 'Introductions and bank-ready documents for the company.', label: 'Banking →', to: '/bank-account-assistance' }
]

const fallbackFaqs = [
  {
    q: 'What is a nominee director?',
    a: 'A nominee director is a real, registered director appointed under a written service agreement, usually to meet a residency rule, support banking or give the company local management. They are recorded on the public register like any other director and carry the same legal duties.'
  },
  {
    q: 'Is a nominee director legal?',
    a: 'Yes, in all eleven jurisdictions we cover, provided the director is properly appointed, identity-verified and acts within their legal duties. The arrangement is not legal when it is used to hide who owns or controls a company from the authorities or banks, and we do not offer that.'
  },
  {
    q: 'Will a nominee director keep my name off public records?',
    a: 'No. The nominee appears as a director, but the beneficial owner is still reported: on the PSC register in the UK and on beneficial-ownership registers across the EU, including Germany, Ireland and Bulgaria. Banks and service providers also identify the owner. In the UK every director and person with significant control must verify their identity with Companies House.'
  },
  {
    q: 'Which countries require a local or resident director?',
    a: 'Of the jurisdictions we cover, Singapore requires a locally resident director and Ireland requires at least one director resident in the European Economic Area. Bulgaria, Germany, Estonia and Malta have no legal residency rule, but a resident director is often recommended for tax residency, substance or banking. The UK, France, Hong Kong, the UAE and the US have no residency rule for directors.'
  },
  {
    q: 'How much does a nominee director cost?',
    a: 'Every nominee appointment is quoted. The fee depends on the jurisdiction, the business activity and its risk level, whether the director signs only statutory documents or also acts as a bank signatory, and whether the company is new or existing. We confirm the fee and any deposit in writing before anything is signed.'
  },
  {
    q: 'Who controls the company and its bank account?',
    a: 'You remain the owner. The service agreement sets out exactly what the nominee signs, what information you provide and how decisions are documented. A director must always act lawfully and in the company\'s interest, so a nominee will not sign anything that breaches their legal duties.'
  },
  {
    q: 'What documents do you need from me?',
    a: 'A passport, proof of address, a short description of the business and its expected transactions, the ownership structure, and evidence of the source of funds. A nominee is only appointed after identity and anti-money laundering checks are approved.'
  },
  {
    q: 'Can I add a nominee director to an existing company?',
    a: 'Yes. We review the company, complete the checks and file the change of director with the relevant registry. If you are forming a new company, the nominee can be appointed at incorporation.'
  }
]

const faqs = computed(() => {
  const apiFaqs = templateProps.value.faqs
  const list = Array.isArray(apiFaqs) && apiFaqs.length ? apiFaqs : fallbackFaqs
  return list.map((f: any) => ({
    q: f.q ?? f.question ?? '',
    a: f.a ?? f.answer ?? ''
  }))
})

const qName = ref('')
const qLive = ref('')
const qJurisdiction = ref('Ireland')
const qCompanyStatus = ref('Not formed yet')
const qReason = ref('Legal residency requirement')
const qActivity = ref('')
const qMessage = ref('')

function pickCountryForQuote(countryName: string) {
  qJurisdiction.value = countryName
  const el = document.getElementById('quote')
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const whatsappQuoteUrl = computed(() => {
  const lines = [
    'Hello UK Business Experts, I would like a nominee director quote:',
    qName.value ? `Name: ${qName.value}` : '',
    qLive.value ? `Resident in: ${qLive.value}` : '',
    `Jurisdiction: ${qJurisdiction.value}`,
    `Company status: ${qCompanyStatus.value}`,
    `Main reason: ${qReason.value}`,
    qActivity.value ? `Activity: ${qActivity.value}` : '',
    qMessage.value ? `Notes: ${qMessage.value}` : ''
  ].filter(Boolean)
  return `https://wa.me/447883307447?text=${encodeURIComponent(lines.join('\n'))}`
})

function recordNomineeQuote() {
  useApi().submitLead({
    leadType: 'nominee_quote',
    fullName: qName.value || undefined,
    residentCountry: qLive.value || undefined,
    jurisdiction: qJurisdiction.value,
    service: 'Nominee Director Services',
    message: qMessage.value || undefined,
    sourcePage: '/nominee-director-services',
    metadata: {
      companyStatus: qCompanyStatus.value,
      mainReason: qReason.value,
      businessActivity: qActivity.value
    }
  }).catch(() => {})
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-midnight relative overflow-hidden py-16 lg:py-24">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-7 space-y-6">
            <span class="badge-champagne">{{ templateProps.eyebrow || '11 Jurisdictions · Quoted per structure' }}</span>
            <h1 class="font-display text-4xl sm:text-5xl lg:text-[54px] font-normal text-white leading-[1.06] tracking-tight">
              {{ templateProps.title }}
            </h1>
            <p class="text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              {{ templateProps.subtitle }}
            </p>
            <div class="flex flex-wrap gap-4 pt-2">
              <a href="#quote" class="btn-champagne">Request a written quote →</a>
              <a href="#countries" class="btn-outline">Does my country require one?</a>
            </div>
          </div>

          <!-- Quick 11-Country Checker -->
          <div class="lg:col-span-5 rounded-2xl bg-white text-black p-6 sm:p-7 shadow-elevated border-t-4 border-champagne space-y-4">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-ultramarine">Free check</span>
              <span class="text-xs font-semibold text-midnight">11 countries</span>
            </div>
            <h2 class="font-display text-2xl font-normal text-midnight">Do you need a local director?</h2>
            <div>
              <label for="chk-country" class="block text-xs font-semibold text-midnight mb-2">
                Where is, or will be, your company registered?
              </label>
              <select
                id="chk-country"
                v-model="selectedCheckCountry"
                class="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm font-medium text-midnight focus:border-ultramarine focus:outline-none"
              >
                <option v-for="c in countries" :key="c.name" :value="c.name">{{ c.name }}</option>
                <option value="Several jurisdictions">Several jurisdictions</option>
                <option value="Not sure yet">Not sure yet</option>
              </select>
            </div>

            <div v-if="checkedCountryInfo" class="rounded-xl bg-surface border border-line p-4 space-y-2">
              <span
                class="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                :class="checkedCountryInfo.status === 'required'
                  ? 'bg-ultramarine text-white'
                  : checkedCountryInfo.status === 'recommended'
                    ? 'bg-champagne/30 text-midnight'
                    : 'bg-white border border-line text-midnight'"
              >
                {{ checkedCountryInfo.statusLabel }}
              </span>
              <p class="text-xs text-black leading-relaxed">{{ checkedCountryInfo.rule }}</p>
            </div>
            <div v-else class="rounded-xl bg-surface border border-line p-4 space-y-1">
              <p class="text-xs font-semibold text-midnight">Multi-jurisdiction or unsure?</p>
              <p class="text-xs text-black leading-relaxed">Tell us where you live, what you sell and where your customers are — we will confirm which structure fits in writing.</p>
            </div>

            <button
              type="button"
              class="btn-primary w-full"
              @click="pickCountryForQuote(selectedCheckCountry)"
            >
              Request a quote →
            </button>
          </div>
        </div>

        <!-- 5 Hero Stats -->
        <div class="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">11</p>
            <p class="text-xs text-white/80 mt-1">jurisdictions, one point of contact</p>
          </div>
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">2</p>
            <p class="text-xs text-white/80 mt-1">countries where a local director is required by law</p>
          </div>
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">ID-verified</p>
            <p class="text-xs text-white/80 mt-1">every director, before appointment</p>
          </div>
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">In writing</p>
            <p class="text-xs text-white/80 mt-1">service agreement, scope and fee</p>
          </div>
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">1 day</p>
            <p class="text-xs text-white/80 mt-1">written reply to every quote request</p>
          </div>
        </div>
      </div>
    </section>

    <!-- What a nominee director is (Does vs Does Not + Not anonymity) -->
    <section id="what" class="section-spacious bg-canvas-depth border-b border-line">
      <div class="container-site space-y-10">
        <div class="max-w-3xl space-y-3">
          <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-ultramarine">What a nominee director is</p>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            A real director, with real duties.
          </h2>
          <p class="text-base text-black leading-relaxed">
            A nominee director is a person registered as a director of your company under a service agreement. They count for residency rules, banks and local authorities, and they carry the same legal duties as any other director. Knowing exactly what they do, and don't, is the difference between a sound structure and a risky one.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div class="rounded-2xl bg-white border border-line p-7 shadow-card space-y-4">
            <h3 class="font-display text-2xl font-normal text-midnight">What our nominee director does</h3>
            <ul class="space-y-3 text-sm text-black">
              <li v-for="item in doesList" :key="item" class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-[#E6F4EC] text-ok flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>

          <div class="rounded-2xl bg-surface border border-line p-7 shadow-card space-y-4">
            <h3 class="font-display text-2xl font-normal text-midnight">What it does not do</h3>
            <ul class="space-y-3 text-sm text-black">
              <li v-for="item in doesNotList" :key="item" class="flex items-start gap-2.5">
                <span class="w-5 h-5 rounded-full bg-midnight/10 text-midnight flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✕</span>
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="rounded-2xl bg-champagne-soft border border-champagne/50 p-6 sm:p-7">
          <p class="text-xs font-bold uppercase tracking-wider text-midnight mb-1.5">Not anonymity</p>
          <p class="text-sm text-black leading-relaxed">
            Many offers still sell nominee directors as a way to keep your name off the record. That is no longer true anywhere we work. In the UK, every director and person with significant control must verify their identity with Companies House, and EU countries keep beneficial-ownership registers. A nominee is useful for residency, substance and banking. We tell you upfront if your goal needs a different solution.
          </p>
        </div>
      </div>
    </section>

    <!-- 3 Reasons + Filterable 11-Country Grid -->
    <section id="countries" class="section-spacious bg-surface border-b border-line">
      <div class="container-site space-y-10">
        <div class="max-w-3xl space-y-3">
          <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-ultramarine">Country by country</p>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Where a local director is required, recommended or optional.
          </h2>
          <p class="text-base text-black leading-relaxed">
            Two of our jurisdictions require a resident director by law. In four more, a resident director is what banks and tax authorities usually expect. In the rest it is a choice. Pick a country to request a quote.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div v-for="r in reasons" :key="r.eyebrow" class="card-premium p-6 space-y-2">
            <span class="text-[11px] font-bold uppercase tracking-wider text-ultramarine">{{ r.eyebrow }}</span>
            <h3 class="font-display text-xl font-normal text-midnight">{{ r.title }}</h3>
            <p class="text-sm text-black leading-relaxed">{{ r.desc }}</p>
          </div>
        </div>

        <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter jurisdictions by director rule">
          <button
            v-for="tab in [
              { id: 'all', label: 'All 11' },
              { id: 'required', label: 'Required by law (2)' },
              { id: 'recommended', label: 'Recommended (4)' },
              { id: 'optional', label: 'Not required (5)' }
            ]"
            :key="tab.id"
            type="button"
            role="tab"
            :aria-selected="activeFilter === tab.id"
            class="px-4 py-2 rounded-full text-xs font-semibold border transition-colors"
            :class="activeFilter === tab.id ? 'bg-midnight text-white border-midnight' : 'bg-white text-midnight border-line hover:border-ultramarine'"
            @click="activeFilter = tab.id as typeof activeFilter"
          >
            {{ tab.label }}
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <article
            v-for="c in filteredCountries"
            :key="c.name"
            class="card-premium p-6 flex flex-col justify-between gap-4"
          >
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-2">
                <h3 class="font-display text-xl font-normal text-midnight">
                  Nominee director in {{ c.name }}
                </h3>
                <span
                  class="rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shrink-0"
                  :class="c.status === 'required'
                    ? 'bg-ultramarine text-white'
                    : c.status === 'recommended'
                      ? 'bg-champagne/30 text-midnight'
                      : 'bg-surface border border-line text-midnight'"
                >
                  {{ c.statusLabel }}
                </span>
              </div>
              <p class="text-sm text-black leading-relaxed">{{ c.rule }}</p>
              <p class="text-xs text-black/90 bg-surface rounded-lg p-3 border border-line/70 leading-relaxed">
                <strong class="text-midnight">When founders use one:</strong> {{ c.whenUsed }}
              </p>
            </div>

            <div class="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2 text-xs">
              <button
                type="button"
                class="font-semibold text-ultramarine hover:underline"
                @click="pickCountryForQuote(c.name)"
              >
                Request {{ c.name }} quote →
              </button>
              <NuxtLink
                v-if="c.slug"
                :to="`/jurisdictions/${c.slug}`"
                class="text-midnight hover:text-ultramarine font-medium"
              >
                Form in {{ c.name }}
              </NuxtLink>
            </div>
          </article>
        </div>

        <p class="text-xs text-black">
          Summaries of the general rules for private limited companies, checked in December 2026. Your structure, activity and banking needs can change the answer. We confirm the position for your company before you commit.
        </p>
      </div>
    </section>

    <!-- How it works (5 steps) -->
    <section id="how" class="hero-midnight section-spacious border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site space-y-10">
        <div class="max-w-2xl space-y-3">
          <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-champagne">How it works</p>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-white">
            Five steps, all in writing.
          </h2>
          <p class="text-base text-white/90 leading-relaxed">
            No director is appointed before identity and anti-money laundering checks are approved and the service agreement is signed by both sides.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div
            v-for="s in steps"
            :key="s.num"
            class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-5 space-y-2.5"
          >
            <span class="inline-flex w-8 h-8 rounded-lg bg-champagne text-midnight font-sans text-xs font-bold items-center justify-center">
              {{ s.num }}
            </span>
            <h3 class="font-display text-lg font-normal text-white">{{ s.title }}</h3>
            <p class="text-xs text-white/90 leading-relaxed">{{ s.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Quote factors & What we won't offer -->
    <section id="pricing" class="section-spacious bg-canvas-depth border-b border-line">
      <div class="container-site space-y-10">
        <div class="max-w-3xl space-y-3">
          <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-ultramarine">Nominee director cost</p>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Quoted for your company, not from a price list.
          </h2>
          <p class="text-base text-black leading-relaxed">
            The real cost of a director depends on the responsibility they take on. Fixed prices for every case would mean overcharging simple companies or underpricing complex ones. You receive a written fee, including any deposit, before you sign anything.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div v-for="f in quoteFactors" :key="f.title" class="card-premium p-5 space-y-2">
            <h3 class="font-display text-lg font-normal text-midnight">{{ f.title }}</h3>
            <p class="text-xs text-black leading-relaxed">{{ f.desc }}</p>
          </div>
        </div>

        <div class="rounded-2xl bg-surface border border-line p-6 sm:p-8 space-y-4">
          <h3 class="font-display text-2xl font-normal text-midnight">What we won't offer</h3>
          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-black">
            <li v-for="w in wontOffer" :key="w" class="flex items-start gap-2.5">
              <span class="text-midnight font-bold shrink-0">✕</span>
              <span>{{ w }}</span>
            </li>
          </ul>
          <p class="text-xs text-black pt-2 border-t border-line">
            If a nominee director is not the right answer for your goal, we tell you, and suggest what is.
          </p>
        </div>
      </div>
    </section>

    <!-- One team for the whole structure -->
    <section class="section-spacious bg-surface border-b border-line">
      <div class="container-site space-y-10">
        <div class="max-w-2xl space-y-3">
          <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-ultramarine">One team for the whole structure</p>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Director, formation and accounting. Together.
          </h2>
          <p class="text-base text-black leading-relaxed">
            A local director works best when the company's formation, registered office and accounts are handled by the same team, so every filing matches what the director signs.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <NuxtLink
            v-for="b in bundleCards"
            :key="b.title"
            :to="b.to"
            class="card-premium p-6 flex flex-col justify-between gap-4 hover:border-ultramarine transition-colors"
          >
            <div class="space-y-2">
              <h3 class="font-display text-xl font-normal text-midnight">{{ b.title }}</h3>
              <p class="text-sm text-black leading-relaxed">{{ b.desc }}</p>
            </div>
            <span class="text-xs font-semibold text-ultramarine">{{ b.label }}</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section id="faq" class="section-spacious bg-canvas-depth border-b border-line">
      <div class="container-site max-w-3xl space-y-4">
        <div class="space-y-2 mb-6">
          <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-ultramarine">Nominee director FAQ</p>
          <h2 class="font-display text-3xl font-normal text-midnight">Straight answers before you sign.</h2>
          <p class="text-xs text-black">General information, not legal advice for your situation. We confirm the rules for your company in writing as part of your quote.</p>
        </div>
        <details
          v-for="(faq, idx) in faqs"
          :key="faq.q"
          :open="idx === 0"
          class="group rounded-xl border border-line bg-white px-6 py-4 hover:border-ultramarine transition-all"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-base font-semibold text-midnight">
            <span>{{ faq.q }}</span>
            <span class="w-7 h-7 rounded-full border border-line flex items-center justify-center text-midnight font-bold shrink-0 group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p class="mt-3 pt-3 border-t border-line/70 text-sm text-black leading-relaxed">{{ faq.a }}</p>
        </details>
      </div>
    </section>

    <!-- Dedicated Quote Form -->
    <section id="quote" class="hero-midnight section-spacious">
      <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-5 space-y-5">
          <span class="badge-champagne">Request a nominee director quote</span>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-white">
            Tell us where and why. We'll reply in writing.
          </h2>
          <p class="text-sm sm:text-base text-white/90 leading-relaxed">
            Our client team replies within one business day on WhatsApp or by email, with the rules for your jurisdiction, the scope we recommend and a written fee. No obligation.
          </p>
          <ul class="space-y-2.5 text-sm text-white/90">
            <li class="flex items-center gap-2"><span class="text-champagne font-bold">✓</span> Written quote, including any deposit</li>
            <li class="flex items-center gap-2"><span class="text-champagne font-bold">✓</span> Identity and AML checks before appointment</li>
            <li class="flex items-center gap-2"><span class="text-champagne font-bold">✓</span> Formation, office and accounting quoted together if you need them</li>
          </ul>
          <p class="text-xs text-white/80 pt-2">
            Prefer email? <a href="mailto:advisory@ukbusinessexperts.com" class="underline text-champagne">advisory@ukbusinessexperts.com</a>
          </p>
        </div>

        <div class="lg:col-span-7 rounded-2xl bg-white text-black p-6 sm:p-8 shadow-elevated space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="q-name" class="block text-xs font-semibold text-midnight mb-1.5">Your name</label>
              <input id="q-name" v-model="qName" type="text" class="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
            </div>
            <div>
              <label for="q-live" class="block text-xs font-semibold text-midnight mb-1.5">Where do you live?</label>
              <input id="q-live" v-model="qLive" type="text" class="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
            </div>
            <div>
              <label for="q-jur" class="block text-xs font-semibold text-midnight mb-1.5">Jurisdiction</label>
              <select id="q-jur" v-model="qJurisdiction" class="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
                <option v-for="c in countries" :key="c.name" :value="c.name">{{ c.name }}</option>
                <option value="Several jurisdictions">Several jurisdictions</option>
                <option value="Not sure yet">Not sure yet</option>
              </select>
            </div>
            <div>
              <label for="q-co" class="block text-xs font-semibold text-midnight mb-1.5">Your company is</label>
              <select id="q-co" v-model="qCompanyStatus" class="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
                <option value="Not formed yet">Not formed yet</option>
                <option value="Already registered">Already registered</option>
                <option value="Changing an existing director">Changing an existing director</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label for="q-why" class="block text-xs font-semibold text-midnight mb-1.5">Main reason</label>
              <select id="q-why" v-model="qReason" class="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
                <option value="Legal residency requirement">Legal residency requirement</option>
                <option value="Bank account or payment provider">Bank account or payment provider</option>
                <option value="Tax residency and substance">Tax residency and substance</option>
                <option value="Local presence with partners">Local presence with partners</option>
                <option value="Not sure, please advise">Not sure, please advise</option>
              </select>
            </div>
            <div>
              <label for="q-act" class="block text-xs font-semibold text-midnight mb-1.5">What does the business do? (one line)</label>
              <input id="q-act" v-model="qActivity" type="text" class="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
            </div>
          </div>

          <div>
            <label for="q-msg" class="block text-xs font-semibold text-midnight mb-1.5">Anything else? (optional)</label>
            <textarea id="q-msg" v-model="qMessage" rows="3" class="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none" />
          </div>

          <div class="flex flex-wrap items-center justify-between gap-4 pt-2">
            <a :href="whatsappQuoteUrl" target="_blank" rel="noopener noreferrer" class="btn-primary" @click="recordNomineeQuote">
              Continue on WhatsApp →
            </a>
            <NuxtLink to="/contact" class="text-xs font-semibold text-ultramarine hover:underline" @click="recordNomineeQuote">
              Or send via email form →
            </NuxtLink>
          </div>
          <p class="text-[11px] text-black">
            Nothing is sent until you press Send in WhatsApp. Please don't include passport numbers or identity documents here.
          </p>
        </div>
      </div>
    </section>
  </div>
</template>
