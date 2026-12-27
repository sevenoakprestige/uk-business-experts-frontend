<script setup lang="ts">
type Currency = 'GBP' | 'USD' | 'EUR'

const mode = ref<'classify' | 'review'>('classify')
const standardCount = ref<number>(1)
const complexCount = ref<number>(0)
const reviewTier = ref<'10' | '25'>('10')
const includeAtar = ref<boolean>(false)
const includeC285 = ref<boolean>(false)
const includePriority = ref<boolean>(false)
const currency = ref<Currency>('GBP')
const rcEmail = ref<string>('')

const rates: Record<Currency, { symbol: string; mult: number }> = {
  GBP: { symbol: '£', mult: 1 },
  USD: { symbol: 'US$', mult: 1.28 },
  EUR: { symbol: '€', mult: 1.18 }
}

const baseGbp = computed(() => {
  const cr = calcRates.value
  if (mode.value === 'review') {
    return reviewTier.value === '10' ? Number(cr.reviewUpTo10 ?? 795) : Number(cr.reviewUpTo25 ?? 1495)
  }
  return standardCount.value * Number(cr.singleProduct ?? 149) + complexCount.value * Number(cr.complexProduct ?? 249)
})

const estimatedGbp = computed(() => {
  const cr = calcRates.value
  const addons = (includeAtar.value ? Number(cr.atarRuling ?? 349) : 0) + (includeC285.value ? Number(cr.c285Claim ?? 195) : 0)
  const subtotal = baseGbp.value + addons
  return includePriority.value ? Math.round(subtotal * Number(cr.priorityMultiplier ?? 1.5)) : subtotal
})

function fmt(gbp: number): string {
  const r = rates[currency.value]
  const val = Math.round(gbp * r.mult)
  return `${r.symbol}${val.toLocaleString()}`
}

const summaryLabel = computed(() => {
  if (mode.value === 'review') {
    return reviewTier.value === '10' ? 'Code review · up to 10 codes' : 'Code review · up to 25 codes'
  }
  const parts: string[] = []
  if (standardCount.value > 0) parts.push(`${standardCount.value} standard`)
  if (complexCount.value > 0) parts.push(`${complexCount.value} complex`)
  return parts.length ? parts.join(' + ') : '0 products'
})

const whatsappUrl = computed(() => {
  const lines = [
    'Hello UK Business Experts, I would like a commodity code classification:',
    `Service: ${summaryLabel.value}`,
    includeAtar.value ? 'Add-on: HMRC Advance Tariff Ruling (ATaR)' : '',
    includeC285.value ? 'Add-on: Overpaid duty refund claim (C285)' : '',
    includePriority.value ? 'Add-on: Priority turnaround (+50%)' : '',
    `Estimated total: £${estimatedGbp.value.toLocaleString()} (no VAT added)`,
    rcEmail.value ? `Email: ${rcEmail.value}` : ''
  ].filter(Boolean)
  return `https://wa.me/447883307447?text=${encodeURIComponent(lines.join('\n'))}`
})

function recordCommodityEstimate() {
  useApi().submitLead({
    leadType: 'commodity_estimate',
    email: rcEmail.value || undefined,
    jurisdiction: 'United Kingdom',
    service: 'Commodity Code Classification',
    sourcePage: '/commodity-code-classification',
    metadata: {
      mode: mode.value,
      standardCount: standardCount.value,
      complexCount: complexCount.value,
      reviewTier: reviewTier.value,
      includeAtar: includeAtar.value,
      includeC285: includeC285.value,
      includePriority: includePriority.value,
      estimatedGbp: estimatedGbp.value
    }
  }).catch(() => {})
}

const pillars = [
  {
    eyebrow: '01 · 10-Digit Accuracy',
    title: 'UK Import & Export Codes',
    description: 'Verified 10-digit UK Trade Tariff import codes and 8-digit export codes aligned with the UK Global Tariff.'
  },
  {
    eyebrow: '02 · Duty & VAT',
    title: 'Landed Cost & Controls',
    description: 'Confirm applicable customs duty, import VAT, preferential origin rules, and any import licensing requirements.'
  },
  {
    eyebrow: '03 · HMRC Certainty',
    title: 'Advance Tariff Rulings (ATaR)',
    description: 'Where binding legal certainty is needed, we prepare and submit HMRC Advance Tariff Ruling applications.'
  }
]

const bandBullets = [
  'Prevents overpaying customs duty on every UK import shipment',
  'Avoids UK border holds, clearance delays & retrospective HMRC penalties',
  'Clarifies commodity codes (for goods) vs. SIC codes (for company activity)',
  'Written rationale ready to hand straight to your freight forwarder or broker'
]

const plans = [
  {
    name: 'Single Product',
    audience: 'Garments, homeware, standard consumer goods',
    price: '£149',
    unit: 'per product',
    features: [
      '10-digit UK import & 8-digit export code',
      'Duty rate and import VAT',
      'Licence or control flags',
      'Written reasoning with tariff references'
    ]
  },
  {
    name: 'Complex Product',
    audience: 'Machinery, electronics, chemicals, kits & multi-material',
    price: '£249',
    unit: 'from, per product',
    featured: true,
    features: [
      'Everything in Single Product',
      'Section and chapter notes analysed',
      'General Interpretative Rules (GIR) applied step by step',
      'Alternatives considered and ruled out · Optional ATaR (from £349)'
    ]
  },
  {
    name: 'Code Review',
    audience: 'Up to 10 codes from £795 · Up to 25 codes from £1,495',
    price: '£795',
    unit: 'from, up to 10 codes',
    features: [
      'Each existing code checked and confirmed or corrected',
      'Duty impact of every correction',
      'Up to 25 codes from £1,495 · Larger catalogues by day rate',
      'Optional C285 overpaid duty refund claim (from £195)'
    ]
  }
]

const steps = [
  { num: '01', time: 'Review', title: 'Product review', desc: 'What it is made of, what it does, and how it is presented.' },
  { num: '02', time: 'Analysis', title: 'Headings compared', desc: 'Every plausible heading, and why one applies under HMRC rules.' },
  { num: '03', time: 'Report', title: 'Code & measures', desc: 'Import (10-digit) and export (8-digit) codes, duty, import VAT, and controls.' },
  { num: '04', time: 'Optional', title: 'Next steps', desc: 'Advance Tariff Ruling (ATaR £349), C285 refund (£195), or broker instructions.' }
]

const faqs = [
  {
    q: 'What is a commodity code?',
    a: 'The number that classifies goods on customs declarations. It sets the customs duty and import VAT and shows whether licences, controls or preferential rates apply. UK imports use 10 digits and exports use 8.'
  },
  {
    q: 'Is an HS code the same as a commodity code?',
    a: 'No. The HS code is the 6-digit international code set by the World Customs Organization. A UK commodity code starts with those 6 digits and adds more detail for UK duties and measures.'
  },
  {
    q: 'Can I use the code my supplier gives me?',
    a: 'Only after checking it. Later digits are national and classification can differ between countries. As the importer, you are responsible for the code you declare in the UK.'
  },
  {
    q: 'What information do you need from me?',
    a: 'A product description, what it is made of and in what proportions, what it does, photos and, for technical goods, a datasheet or specification. We tell you if anything else is needed.'
  },
  {
    q: 'How long does it take?',
    a: 'Standard products are usually classified within a few working days of receiving complete product information. Complex products and reviews depend on volume; we confirm the timing before starting. Priority turnaround is available.'
  },
  {
    q: 'What is an Advance Tariff Ruling and do I need one?',
    a: 'A legally binding decision from HMRC on your code, free to apply for and generally valid for three years. It is worth it for high-value or regular imports, or products where the code is genuinely uncertain.'
  },
  {
    q: "I think I've been paying too much duty. Can I get it back?",
    a: 'Often, yes. If goods were declared under a higher-rate code, overpaid duty can be claimed back with form C285, within time limits. We check the classification first, then prepare the claim.'
  },
  {
    q: 'Is your recommendation legally binding?',
    a: 'No. Our recommendation is professional advice with full reasoning. Only an HMRC Advance Tariff Ruling is legally binding, and we can apply for one on your behalf.'
  }
]

const { templateProps, extraSections } = await useAdvisoryPage('commodity-code-classification', {
  seoTitle: 'UK Commodity Code Classification Service from £149 | UK Business Experts',
  seoDescription: 'Find the correct UK commodity code (HS code) for your imports and exports. Written classification with the duty and VAT position from £149 per product. Code reviews, HMRC Advance Tariff Ruling and C285 refund support.',
  eyebrow: 'UK Global Tariff · Imports & Exports',
  heroTitle: 'The right commodity code. The right duty. In writing.',
  heroSubtitle: 'Ten digits decide what you pay at the border. We classify your products under the UK Global Tariff and send a written recommendation with the code, duty and import VAT, and the reasoning behind it. From £149 per product, no VAT added.',
  pillarsEyebrow: 'Trade Tariff Classification',
  pillarsHeading: 'Accurate UK HS codes for every shipment',
  pillars,
  bandEyebrow: 'Why It Matters',
  bandTitle: 'A wrong code costs in both directions',
  bandSubtitle: "Overpaying duty erodes your margin; underpaying or using a supplier's guess risks border holds and HMRC penalties.",
  bandBullets,
  plansEyebrow: 'Services · Fixed Prices',
  plansHeading: 'From one product to your whole catalogue',
  plans,
  stepsEyebrow: 'What you receive',
  stepsHeading: 'A recommendation you can rely on',
  steps,
  faqsEyebrow: 'Commodity code FAQ',
  faqsHeading: 'Questions importers ask us most',
  faqs
})

const calcRates = computed<Record<string, any>>(() => extraSections.value?.calculatorRates ?? {})

useHead({
  link: [{ rel: 'canonical', href: 'https://www.ukbusinessexperts.com/commodity-code-classification' }],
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
              { '@type': 'ListItem', position: 2, name: 'Commodity code classification', item: 'https://www.ukbusinessexperts.com/commodity-code-classification' }
            ]
          },
          {
            '@type': 'Service',
            name: 'UK commodity code classification',
            serviceType: 'Tariff classification',
            areaServed: 'GB',
            provider: { '@id': 'https://www.ukbusinessexperts.com/#org' },
            offers: [
              { '@type': 'Offer', name: 'Single product classification', price: String(calcRates.value.singleProduct ?? 149), priceCurrency: 'GBP' },
              { '@type': 'Offer', name: 'Complex product classification', price: String(calcRates.value.complexProduct ?? 249), priceCurrency: 'GBP', description: 'From' },
              { '@type': 'Offer', name: 'Code review up to 10 codes', price: String(calcRates.value.reviewUpTo10 ?? 795), priceCurrency: 'GBP', description: 'From' }
            ]
          },
          {
            '@type': 'FAQPage',
            mainEntity: templateProps.value.faqs.slice(0, 4).map((f: any) => ({
              '@type': 'Question',
              name: f.q ?? f.question ?? '',
              acceptedAnswer: { '@type': 'Answer', text: f.a ?? f.answer ?? '' }
            }))
          }
        ]
      })
    }
  ]
})
</script>

<template>
  <AdvisoryPageTemplate v-bind="templateProps" primary-cta-to="#builder">
    <template #interactive>
      <!-- Key Stats Strip -->
      <section class="bg-midnight text-white py-6 border-b border-white/10">
        <div class="container-site grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 text-center sm:text-left">
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">6</p>
            <p class="text-xs text-white/80">HS digits shared worldwide</p>
          </div>
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">8</p>
            <p class="text-xs text-white/80">digits for UK export declarations</p>
          </div>
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">10</p>
            <p class="text-xs text-white/80">digits for UK import declarations</p>
          </div>
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">97</p>
            <p class="text-xs text-white/80">chapters in the Harmonized System</p>
          </div>
          <div>
            <p class="font-display text-2xl sm:text-3xl font-normal text-champagne">£149</p>
            <p class="text-xs text-white/80">per product, written recommendation</p>
          </div>
        </div>
      </section>

      <section id="builder" class="section-spacious bg-canvas-depth border-b border-line">
        <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <!-- Left: How the 10 digits work -->
          <div class="hero-midnight lg:col-span-5 rounded-2xl border border-white/10 shadow-elevated p-6 sm:p-8 space-y-5">
            <h2 class="font-display text-2xl sm:text-3xl font-normal text-white">Commodity code decoder</h2>
            <p class="text-xs sm:text-sm text-white leading-relaxed">
              The first 6 digits follow the global Harmonized System (HS); digits 7–8 set UK export declarations; digits 9–10 set UK-specific import duty, VAT, and controls.
            </p>
            <div class="flex flex-wrap gap-2 font-display text-xl sm:text-2xl font-normal tracking-wider tabular-nums">
              <span class="rounded-md bg-ultramarine px-3 py-1.5 text-white">6109</span>
              <span class="rounded-md bg-white/10 border border-white/15 px-3 py-1.5 text-white">10</span>
              <span class="rounded-md bg-white/10 border border-white/15 px-3 py-1.5 text-white">00</span>
              <span class="rounded-md bg-white/10 border border-white/15 px-3 py-1.5 text-champagne">10</span>
            </div>
            <dl class="divide-y divide-white/10 text-xs">
              <div class="py-2.5 flex justify-between gap-3">
                <dt class="font-semibold text-white">Digits 1–2 (Chapter)</dt>
                <dd class="text-white">Broad material / product group</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-3">
                <dt class="font-semibold text-white">Digits 3–4 (Heading)</dt>
                <dd class="text-white">Specific item category</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-3">
                <dt class="font-semibold text-white">Digits 5–6 (HS Worldwide)</dt>
                <dd class="text-white">Global WCO composition split</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-3">
                <dt class="font-semibold text-white">Digits 7–8 (UK Export)</dt>
                <dd class="text-white">UK export declaration level</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-3">
                <dt class="font-semibold text-champagne">Digits 9–10 (UK Import)</dt>
                <dd class="text-white">UK duty rate, VAT &amp; controls</dd>
              </div>
            </dl>
            <p class="text-[11px] text-white/75">
              Illustrative example from published UK guidance. Always confirm a code against your exact product and the current UK Trade Tariff.
            </p>
          </div>

          <!-- Right: Interactive Line-by-Line Calculator -->
          <div class="lg:col-span-7">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <p class="text-[11px] font-bold uppercase tracking-wider text-ultramarine">Price my products · 30 seconds</p>
                <h2 class="font-display text-2xl sm:text-3xl font-normal text-midnight">Your classification, priced line by line.</h2>
              </div>
              <div class="inline-flex rounded-lg bg-surface p-1 border border-line" role="group" aria-label="Currency selector">
                <button
                  v-for="c in (['GBP', 'USD', 'EUR'] as Currency[])"
                  :key="c"
                  type="button"
                  class="px-2.5 py-1 rounded text-xs font-semibold transition-colors"
                  :class="currency === c ? 'bg-midnight text-white' : 'text-midnight hover:text-ultramarine'"
                  @click="currency = c"
                >
                  {{ c === 'GBP' ? '£ GBP' : c === 'USD' ? 'US$' : '€ EUR' }}
                </button>
              </div>
            </div>

            <div class="rounded-2xl bg-surface border border-line p-6 sm:p-8 space-y-5 shadow-card">
              <div>
                <span class="block text-xs font-semibold text-midnight mb-2">What do you need?</span>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    class="rounded-lg border px-4 py-3 text-left transition-colors"
                    :class="mode === 'classify' ? 'bg-midnight text-white border-midnight' : 'bg-white text-midnight border-line'"
                    @click="mode = 'classify'"
                  >
                    <span class="block text-xs font-bold">Classify products</span>
                    <span class="block text-[11px] opacity-80">New codes, with duty and VAT</span>
                  </button>
                  <button
                    type="button"
                    class="rounded-lg border px-4 py-3 text-left transition-colors"
                    :class="mode === 'review' ? 'bg-midnight text-white border-midnight' : 'bg-white text-midnight border-line'"
                    @click="mode = 'review'"
                  >
                    <span class="block text-xs font-bold">Review my codes</span>
                    <span class="block text-[11px] opacity-80">Check codes you already use</span>
                  </button>
                </div>
              </div>

              <div v-if="mode === 'classify'" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="rounded-xl bg-white border border-line p-4 space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-midnight">Standard products</span>
                    <span class="text-xs font-semibold text-ultramarine">{{ fmt(149) }} each</span>
                  </div>
                  <p class="text-[11px] text-black">Clearly defined goods.</p>
                  <div class="flex items-center gap-3 pt-1">
                    <button type="button" class="w-8 h-8 rounded-lg border border-line font-bold text-midnight hover:border-ultramarine" @click="standardCount = Math.max(0, standardCount - 1)">−</button>
                    <span class="font-display text-xl tabular-nums w-6 text-center">{{ standardCount }}</span>
                    <button type="button" class="w-8 h-8 rounded-lg border border-line font-bold text-midnight hover:border-ultramarine" @click="standardCount++">+</button>
                  </div>
                </div>

                <div class="rounded-xl bg-white border border-line p-4 space-y-2">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-bold text-midnight">Complex products</span>
                    <span class="text-xs font-semibold text-ultramarine">from {{ fmt(249) }}</span>
                  </div>
                  <p class="text-[11px] text-black">Machinery, electronics, chemicals, kits, multi-material.</p>
                  <div class="flex items-center gap-3 pt-1">
                    <button type="button" class="w-8 h-8 rounded-lg border border-line font-bold text-midnight hover:border-ultramarine" @click="complexCount = Math.max(0, complexCount - 1)">−</button>
                    <span class="font-display text-xl tabular-nums w-6 text-center">{{ complexCount }}</span>
                    <button type="button" class="w-8 h-8 rounded-lg border border-line font-bold text-midnight hover:border-ultramarine" @click="complexCount++">+</button>
                  </div>
                </div>
              </div>

              <div v-else class="space-y-2">
                <span class="block text-xs font-semibold text-midnight">How many codes?</span>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    class="rounded-lg border px-4 py-3 text-left transition-colors"
                    :class="reviewTier === '10' ? 'bg-midnight text-white border-midnight' : 'bg-white text-midnight border-line'"
                    @click="reviewTier = '10'"
                  >
                    <span class="block text-xs font-bold">Up to 10 codes</span>
                    <span class="block text-[11px] opacity-80">From {{ fmt(795) }}</span>
                  </button>
                  <button
                    type="button"
                    class="rounded-lg border px-4 py-3 text-left transition-colors"
                    :class="reviewTier === '25' ? 'bg-midnight text-white border-midnight' : 'bg-white text-midnight border-line'"
                    @click="reviewTier = '25'"
                  >
                    <span class="block text-xs font-bold">Up to 25 codes</span>
                    <span class="block text-[11px] opacity-80">From {{ fmt(1495) }}</span>
                  </button>
                </div>
                <p class="text-[11px] text-black">More than 25 codes? We quote a day rate after seeing your list.</p>
              </div>

              <div class="space-y-2">
                <span class="block text-xs font-semibold text-midnight">Add-ons</span>
                <label class="flex items-center justify-between gap-2.5 rounded-lg bg-white border border-line px-4 py-2.5 text-xs sm:text-sm text-black cursor-pointer">
                  <span class="flex items-center gap-2.5">
                    <input v-model="includeAtar" type="checkbox" class="accent-ultramarine">
                    <span>HMRC Advance Tariff Ruling (ATaR) — binding ruling for one product</span>
                  </span>
                  <span class="font-semibold text-midnight shrink-0">from {{ fmt(349) }}</span>
                </label>
                <label class="flex items-center justify-between gap-2.5 rounded-lg bg-white border border-line px-4 py-2.5 text-xs sm:text-sm text-black cursor-pointer">
                  <span class="flex items-center gap-2.5">
                    <input v-model="includeC285" type="checkbox" class="accent-ultramarine">
                    <span>Overpaid duty refund claim (C285)</span>
                  </span>
                  <span class="font-semibold text-midnight shrink-0">from {{ fmt(195) }}</span>
                </label>
                <label class="flex items-center justify-between gap-2.5 rounded-lg bg-white border border-line px-4 py-2.5 text-xs sm:text-sm text-black cursor-pointer">
                  <span class="flex items-center gap-2.5">
                    <input v-model="includePriority" type="checkbox" class="accent-ultramarine">
                    <span>Priority turnaround — moved to the front of the queue</span>
                  </span>
                  <span class="font-semibold text-ultramarine shrink-0">+50%</span>
                </label>
              </div>

              <div class="pt-4 border-t border-line space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span class="text-xs text-black block">UKBE-CC · {{ summaryLabel }} · GBP, no VAT added</span>
                    <strong class="font-display text-4xl font-normal text-midnight tabular-nums">{{ fmt(estimatedGbp) }}</strong>
                    <span v-if="currency !== 'GBP'" class="block text-[11px] text-black mt-0.5">
                      US$ and € are indicative. You are charged in GBP (£{{ estimatedGbp.toLocaleString() }}).
                    </span>
                  </div>
                </div>
                <div class="flex flex-col sm:flex-row gap-3">
                  <input
                    v-model="rcEmail"
                    type="email"
                    placeholder="Email for your written recommendation"
                    class="flex-1 rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none"
                  >
                  <NuxtLink to="/contact" class="btn-primary whitespace-nowrap" @click="recordCommodityEstimate">
                    Start my classification →
                  </NuxtLink>
                  <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn-secondary whitespace-nowrap" @click="recordCommodityEstimate">
                    WhatsApp details
                  </a>
                </div>
                <p class="text-[11px] text-black">
                  If a product turns out more complex than ordered, we confirm the price before starting. Nothing is charged extra without your agreement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- The Guide: 10-Digit Breakdown, HS vs Commodity Code, How to find, Supplier code, ATaR -->
      <section id="guide" class="section-spacious bg-surface border-b border-line">
        <div class="container-site space-y-12">
          <div class="max-w-3xl space-y-3">
            <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
              What is a commodity code, and how does it work?
            </h2>
            <p class="text-base text-black leading-relaxed">
              A commodity code identifies your goods on a customs declaration. It decides how much customs duty and import VAT you pay, whether a preferential rate under a trade agreement applies, and whether the goods need a licence or face controls such as veterinary checks or export restrictions. In the UK, imports are classified to 10 digits and exports to 8 digits.
            </p>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div class="lg:col-span-7 rounded-2xl bg-white border border-line p-6 sm:p-7 shadow-card space-y-4">
              <h3 class="font-display text-2xl font-normal text-midnight">How a men's knitted cotton T-shirt is built up</h3>
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="border-b border-line text-[11px] font-bold uppercase tracking-wider text-black">
                      <th class="py-2.5 pr-3">Digits</th>
                      <th class="py-2.5 pr-3">Level</th>
                      <th class="py-2.5">Example</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-line">
                    <tr>
                      <td class="py-2.5 pr-3 font-mono font-semibold text-ultramarine">61</td>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">Chapter (HS-2)</td>
                      <td class="py-2.5 text-black">Articles of apparel, knitted or crocheted</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-mono font-semibold text-ultramarine">6109</td>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">Heading (HS-4)</td>
                      <td class="py-2.5 text-black">T-shirts, singlets and other vests, knitted</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-mono font-semibold text-ultramarine">6109 10</td>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">Subheading (HS-6)</td>
                      <td class="py-2.5 text-black">Of cotton</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-mono font-semibold text-ultramarine">6109 10 00</td>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">8 digits</td>
                      <td class="py-2.5 text-black">The level used on UK export declarations</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-mono font-semibold text-midnight">6109 10 00 10</td>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">10 digits</td>
                      <td class="py-2.5 text-black">The full code for UK import declarations: men's or boys'</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div class="lg:col-span-5 rounded-2xl bg-white border border-line p-6 sm:p-7 shadow-card space-y-4">
              <h3 class="font-display text-2xl font-normal text-midnight">HS code vs commodity code</h3>
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr class="border-b border-line text-[11px] font-bold uppercase tracking-wider text-black">
                      <th class="py-2.5 pr-3">Feature</th>
                      <th class="py-2.5 pr-3">HS code</th>
                      <th class="py-2.5">UK commodity code</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-line">
                    <tr>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">Length</td>
                      <td class="py-2.5 pr-3 text-black">6 digits</td>
                      <td class="py-2.5 text-midnight font-medium">8 (exports), 10 (imports)</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">Set by</td>
                      <td class="py-2.5 pr-3 text-black">World Customs Organization</td>
                      <td class="py-2.5 text-midnight font-medium">UK Global Tariff</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">Used</td>
                      <td class="py-2.5 pr-3 text-black">Worldwide</td>
                      <td class="py-2.5 text-midnight font-medium">UK customs declarations</td>
                    </tr>
                    <tr>
                      <td class="py-2.5 pr-3 font-semibold text-midnight">Sets UK duty?</td>
                      <td class="py-2.5 pr-3 text-black">Not on its own</td>
                      <td class="py-2.5 text-ultramarine font-semibold">Yes, with import VAT</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p class="text-xs text-black leading-relaxed pt-2 border-t border-line">
                So an HS code is the shared international start of a commodity code, not a replacement for it.
              </p>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="rounded-2xl bg-white border border-line p-6 space-y-3 shadow-card">
              <h3 class="font-display text-xl font-normal text-midnight">How to find your commodity code</h3>
              <ul class="space-y-2 text-xs sm:text-sm text-black">
                <li>• Search the UK Trade Tariff on GOV.UK, then work down from chapter to heading to subheading.</li>
                <li>• Read the section and chapter notes, which often decide where a product belongs.</li>
                <li>• Apply the General Interpretative Rules, in order, for kits, sets, multi-material and multi-function goods.</li>
                <li>• Ask HMRC for informal advice, or apply for an Advance Tariff Ruling for certainty.</li>
              </ul>
            </div>
            <div class="rounded-2xl bg-white border border-line p-6 space-y-3 shadow-card">
              <h3 class="font-display text-xl font-normal text-midnight">Can I use my supplier's code?</h3>
              <p class="text-xs sm:text-sm text-black leading-relaxed">
                Treat it as a starting point. The first six digits are usually the same internationally, but the later digits are national, and some products are classified differently from country to country. As the importer, you are responsible for the code declared in the UK.
              </p>
            </div>
            <div class="rounded-2xl bg-white border border-line p-6 space-y-3 shadow-card">
              <h3 class="font-display text-xl font-normal text-midnight">Advance Tariff Rulings (ATaR)</h3>
              <p class="text-xs sm:text-sm text-black leading-relaxed">
                An Advance Tariff Ruling is a legally binding decision from HMRC on the code for your goods. It is free to apply for and is generally valid for three years, which gives you certainty for regular imports. We prepare the application, product description and supporting evidence so HMRC has what it needs first time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Why it matters: A wrong code costs in both directions -->
      <section class="section-spacious bg-canvas-depth border-b border-line">
        <div class="container-site space-y-10">
          <div class="max-w-2xl space-y-3">
            <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
              A wrong code costs in both directions.
            </h2>
            <p class="text-base text-black leading-relaxed">
              Classification errors are one of the most common customs problems. They are rarely noticed until an audit, a delay or a refund that never happens.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <div class="card-premium p-6 space-y-2">
              <h3 class="font-display text-xl font-normal text-midnight">Overpaying duty</h3>
              <p class="text-sm text-black leading-relaxed">A code with a higher rate than your goods deserve means paying too much on every shipment, often for years.</p>
            </div>
            <div class="card-premium p-6 space-y-2">
              <h3 class="font-display text-xl font-normal text-midnight">Underpaying duty</h3>
              <p class="text-sm text-black leading-relaxed">HMRC can demand the shortfall for past imports, with interest and possible penalties.</p>
            </div>
            <div class="card-premium p-6 space-y-2">
              <h3 class="font-display text-xl font-normal text-midnight">Lost preferences</h3>
              <p class="text-sm text-black leading-relaxed">The wrong code can mean missing a zero or reduced rate under a UK trade agreement.</p>
            </div>
            <div class="card-premium p-6 space-y-2">
              <h3 class="font-display text-xl font-normal text-midnight">Missed controls</h3>
              <p class="text-sm text-black leading-relaxed">Some codes trigger licences, certificates or checks. Missing them can hold goods at the border.</p>
            </div>
            <div class="card-premium p-6 space-y-2">
              <h3 class="font-display text-xl font-normal text-midnight">Delays and storage</h3>
              <p class="text-sm text-black leading-relaxed">Queries on a declaration mean goods waiting at the port, and costs while they wait.</p>
            </div>
            <div class="card-premium p-6 space-y-2">
              <h3 class="font-display text-xl font-normal text-midnight">Wrong landed cost</h3>
              <p class="text-sm text-black leading-relaxed">Duty and import VAT feed your pricing. A wrong code means wrong margins.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Sample Classification Recommendation Card -->
      <section class="hero-midnight section-spacious border-b border-white/10">
        <CommonPortalLineArt variant="dark" position="right" />
        <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-5">
            <span class="badge-champagne">Importing through a UK company?</span>
            <h2 class="font-display text-3xl sm:text-4xl font-normal text-white">
              Form it, run it, trade with it.
            </h2>
            <p class="text-base text-white leading-relaxed">
              UK company formation from £299 and accounting from £699 a year, from the same team. Every product gets a written record of how the code was reached, which you can keep on file and share with your customs broker or freight forwarder.
            </p>
            <div class="flex flex-wrap gap-3 pt-2">
              <NuxtLink to="/jurisdictions/united-kingdom" class="btn-champagne !py-2.5 !px-4 !text-xs">UK formation from £299 →</NuxtLink>
              <NuxtLink to="/tax-accounting-compliance" class="btn-outline !py-2.5 !px-4 !text-xs">UK accounting from £699/yr</NuxtLink>
              <NuxtLink to="/jurisdictions/united-states" class="btn-outline !py-2.5 !px-4 !text-xs">USA</NuxtLink>
              <NuxtLink to="/jurisdictions" class="btn-outline !py-2.5 !px-4 !text-xs">All jurisdictions</NuxtLink>
            </div>
          </div>

          <div class="lg:col-span-6 rounded-2xl bg-white text-black p-6 sm:p-8 shadow-elevated border-t-4 border-champagne space-y-4">
            <div class="flex items-center justify-between gap-2 pb-3 border-b border-line">
              <span class="text-[11px] font-bold uppercase tracking-wider text-ultramarine">Classification Recommendation · Sample</span>
              <span class="font-mono text-xs font-semibold text-black">UKBE-CC-0001</span>
            </div>
            <dl class="divide-y divide-line text-sm">
              <div class="py-2.5 flex justify-between gap-4">
                <dt class="text-black">Product</dt>
                <dd class="font-semibold text-midnight text-right">Men's T-shirt, knitted, 100% cotton</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-4">
                <dt class="text-black">Import code</dt>
                <dd class="font-mono font-bold text-ultramarine text-right">6109 10 00 10</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-4">
                <dt class="text-black">Export code</dt>
                <dd class="font-mono font-semibold text-midnight text-right">6109 10 00</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-4">
                <dt class="text-black">Chapter</dt>
                <dd class="text-midnight text-right">61 · Apparel, knitted or crocheted</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-4">
                <dt class="text-black">Heading</dt>
                <dd class="text-midnight text-right">6109 · T-shirts, singlets and other vests</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-4">
                <dt class="text-black">Reasoning</dt>
                <dd class="text-black text-right max-w-xs">Knitted construction places the garment in chapter 61, not 62. Cotton is the predominant fibre, giving subheading 6109 10.</dd>
              </div>
              <div class="py-2.5 flex justify-between gap-4">
                <dt class="text-black">Duty &amp; VAT</dt>
                <dd class="text-black text-right max-w-xs">Rates confirmed against the UK Trade Tariff on the date of the report</dd>
              </div>
            </dl>
            <p class="text-[11px] text-black">Sample layout for illustration. Your report reflects your exact product.</p>
          </div>
        </div>
      </section>
    </template>
  </AdvisoryPageTemplate>
</template>
