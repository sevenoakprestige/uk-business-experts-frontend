<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()
const api = useApi()

const fallbackPage = {
  title: 'UK Company Formation for UK Residents',
  subtitle: 'Incorporate your UK Limited Company from £299 with the £100 Companies House fee included, a London EC1V address to protect your home privacy, and human adviser review before filing.',
  seoTitle: 'UK Company Formation for UK Residents from £299 | UK Business Experts',
  seoDescription: 'Register a UK Private Limited Company (Ltd) as a UK resident director from £299, including the £100 Companies House fee, London EC1V registered office privacy, and UK tax & banking readiness.',
  highlights: [
    '£100 Companies House fee included',
    '12 months London EC1V privacy address',
    '24–48 hour electronic registration',
    'VAT, PAYE & UK accounting ready'
  ],
  plans: [],
  faqs: []
}

const { data: subpageData } = await useAsyncData('formation-uk-resident', () =>
  api.getFormationSubpage('uk-resident', fallbackPage)
)

if (!subpageData.value) {
  throw createError({ statusCode: 404, statusMessage: 'Formation page not found' })
}

const page = computed(() => subpageData.value ?? fallbackPage)

useSeoMeta({
  title: () => page.value.seoTitle || fallbackPage.seoTitle,
  description: () => page.value.seoDescription || fallbackPage.seoDescription
})

useHead({
  link: [{ rel: 'canonical', href: 'https://ukbusinessexperts.com/company-formation/uk-resident' }]
})

const fallbackPackages = [
  {
    id: 'launch',
    name: 'Launch',
    price: 299,
    subtitle: 'Clean UK formation with London EC1V address privacy.',
    stripeLink: 'https://buy.stripe.com/test_uk_launch',
    features: [
      '£100 Companies House statutory fee included',
      'Digital Certificate of Incorporation, Memorandum & Articles',
      '12 months London EC1V Registered Office address',
      'Director Service Address (keeps your home address off public record)',
      'Share certificates & statutory registers'
    ]
  },
  {
    id: 'complete',
    name: 'Complete',
    badge: 'Most Popular',
    price: 399,
    subtitle: 'Formation, ACSP director ID verification, and UK bank readiness.',
    stripeLink: 'https://buy.stripe.com/test_uk_complete',
    popular: true,
    features: [
      'Everything in Launch (£100 government fee included)',
      '1 director ACSP identity verification included (or £0 if using existing personal code)',
      'UK business bank & EMI readiness pack (Tide, Starling, Wise, Revolut)',
      'Corporation Tax (CT41G) & UTR activation guidance',
      'Formed, or refunded guarantee'
    ]
  },
  {
    id: 'executive',
    name: 'Executive',
    price: 699,
    subtitle: 'Full year-one setup with VAT, PAYE, EORI & London adviser call.',
    stripeLink: 'https://buy.stripe.com/test_uk_executive',
    features: [
      'Everything in Complete',
      '1-to-1 London adviser onboarding & tax-year structuring call',
      'UK VAT & PAYE employer registration (where required)',
      'GB EORI registration for UK importers & exporters',
      'First Confirmation Statement (CS01) filing prep'
    ]
  }
]

const residentBenefits = [
  {
    title: 'Keep your home address private',
    desc: 'Every UK company must publish a Registered Office and Director Service Address on Companies House. Using our 124 City Road, London EC1V address keeps your personal residence off the public register.'
  },
  {
    title: 'ACSP ID checks handled cleanly',
    desc: 'All new directors must verify their identity with Companies House. Use an existing Companies House personal code at £0, or verify in minutes through our authorised ACSP workflow.'
  },
  {
    title: 'Ready for UK banks, VAT & PAYE',
    desc: 'We align your SIC codes, share split, and business description so onboarding with UK high-street banks, Tide, Starling, or Wise Business — plus HMRC VAT & PAYE — is friction-free.'
  }
]

const packages = computed(() => {
  const apiPlans = page.value.plans
  if (Array.isArray(apiPlans)) {
    return apiPlans.map((p: any, idx: number) => ({
      id: p.id || p.name?.toLowerCase().replace(/\s+/g, '-') || `plan-${idx}`,
      name: p.name,
      badge: p.badge || (p.featured ? 'Most Popular' : undefined),
      price: typeof p.price === 'number' ? p.price : Number(String(p.price ?? '').replace(/[^0-9.]/g, '')) || 299,
      subtitle: p.subtitle || p.audience || '',
      stripeLink: p.stripeLink || fallbackPackages[idx]?.stripeLink || 'https://buy.stripe.com/test_uk_launch',
      popular: Boolean(p.popular ?? p.featured),
      features: Array.isArray(p.features) ? p.features : []
    }))
  }
  return fallbackPackages
})

const heroHighlights = computed(() =>
  Array.isArray(page.value.highlights) && page.value.highlights.length
    ? page.value.highlights
    : fallbackPage.highlights
)

const comparisonRows = [
  { item: '£100 Companies House statutory fee', diy: 'Paid separately (£100)', launch: 'Included', complete: 'Included' },
  { item: 'London EC1V Registered Office (12 months)', diy: 'Your home address published', launch: 'Included', complete: 'Included' },
  { item: 'Director Service Address privacy', diy: 'Not included', launch: 'Included', complete: 'Included' },
  { item: 'Adviser pre-filing review (IN01 & SIC)', diy: 'Self-filed', launch: 'Included', complete: 'Included' },
  { item: 'Director ACSP ID verification', diy: 'Self-verified', launch: '£74 / director', complete: '1 included' },
  { item: 'UK bank & EMI readiness dossier', diy: 'Not included', launch: '—', complete: 'Included' }
]

const fallbackFaqs = [
  {
    q: 'Why not just register directly on Companies House for £100?',
    a: 'You can file directly for £100, but your home address becomes permanently searchable on the public Companies House register, and mistakes in SIC codes or share structure require paid amendments. Launch (£299) includes the £100 fee plus 12 months of London EC1V Registered Office and Director Service Address privacy, plus human pre-filing review.'
  },
  {
    q: 'Do I pay £74 if I already verified my identity on Companies House?',
    a: 'No. If you already hold a Companies House personal verification code, you pay £0 extra for identity verification.'
  },
  {
    q: 'How quickly will my UK Limited Company be registered?',
    a: 'Most UK resident applications are approved by Companies House within 24–48 hours once director ID checks are complete.'
  },
  {
    q: 'Can you also handle my UK accounting, VAT, and Self Assessment?',
    a: 'Yes. Our London ACCA/CIMA/ATT accounting team handles annual accounts, CT600 Corporation Tax returns, payroll/PAYE, VAT returns, and director Self Assessment.'
  }
]

const faqs = computed(() => {
  const apiFaqs = page.value.faqs
  const list = Array.isArray(apiFaqs) && apiFaqs.length ? apiFaqs : fallbackFaqs
  return list.map((f: any) => ({
    q: f.q ?? f.question ?? '',
    a: f.a ?? f.answer ?? ''
  }))
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-midnight py-14 lg:py-20 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-white">
            <NuxtLink to="/company-formation" class="text-champagne hover:text-white transition-colors">UK Formation</NuxtLink>
            <span>/</span>
            <span>UK Residents</span>
          </div>

          <h1 class="font-display text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            UK company formation for <em class="italic text-champagne">UK residents</em>
          </h1>

          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            {{ page.subtitle || fallbackPage.subtitle }}
          </p>

          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-white pt-1">
            <li v-for="h in heroHighlights" :key="h" class="flex items-center gap-2">
              <span class="w-4 h-4 rounded-full bg-ultramarine text-white flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
              <span>{{ h }}</span>
            </li>
          </ul>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a href="#resident-builder" class="btn-primary">Build your UK order →</a>
            <NuxtLink
              to="/company-formation/non-resident"
              class="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              Living outside the UK? View Non-Resident page →
            </NuxtLink>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="rounded-2xl bg-white text-black border border-line p-6 sm:p-7 shadow-elevated space-y-4">
            <div class="flex items-center justify-between border-b border-line pb-4">
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-ultramarine">UK Resident Track</p>
                <p class="font-display text-2xl text-midnight mt-0.5">Launch from £299</p>
              </div>
              <span class="badge-champagne">No VAT added</span>
            </div>
            <div class="space-y-2.5 text-sm text-black">
              <div class="flex justify-between">
                <span>Companies House fee</span>
                <strong class="text-midnight">£100 · Included</strong>
              </div>
              <div class="flex justify-between">
                <span>London EC1V Registered Office</span>
                <strong class="text-midnight">12 Months Included</strong>
              </div>
              <div class="flex justify-between">
                <span>Director Service Address</span>
                <strong class="text-midnight">12 Months Included</strong>
              </div>
              <div class="flex justify-between">
                <span>Typical filing turnaround</span>
                <strong class="text-midnight">24–48 Hours</strong>
              </div>
            </div>
            <a href="#resident-packages" class="btn-outline w-full">Compare 3 UK packages</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 3 Resident Pillars -->
    <section class="section-spacious bg-canvas-depth border-b border-line">
      <CommonPortalLineArt variant="light" position="left" />
      <div class="relative container-site">
        <div class="max-w-2xl mb-10">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Built for UK-based founders who want privacy and clean compliance
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article v-for="(item, idx) in residentBenefits" :key="item.title" class="card-premium p-6 sm:p-7 space-y-3">
            <span class="inline-flex w-8 h-8 rounded-full bg-ultramarine text-white items-center justify-center text-xs font-bold">
              0{{ idx + 1 }}
            </span>
            <h3 class="font-display text-2xl font-normal text-midnight">{{ item.title }}</h3>
            <p class="text-sm text-black leading-relaxed">{{ item.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 3 Packages -->
    <section v-if="packages.length > 0" id="resident-packages" class="section-spacious bg-white border-b border-line">
      <div class="container-site">
        <div class="max-w-2xl mx-auto text-center mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            UK resident formation packages
          </h2>
          <p class="mt-3 text-base text-black">
            Every package includes the £100 Companies House fee and 12 months of London EC1V statutory addresses.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article
            v-for="pkg in packages"
            :key="pkg.id"
            class="relative flex flex-col justify-between rounded-2xl p-7 transition-all duration-200"
            :class="pkg.popular
              ? 'border-2 border-ultramarine bg-gradient-to-b from-[#F3F6FF] via-white to-white shadow-[0_12px_32px_-8px_rgba(29,57,245,0.18)]'
              : 'border border-line bg-white hover:border-ultramarine hover:shadow-card'"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <h3 class="font-display text-2xl font-normal text-midnight">
                  {{ pkg.name }}
                </h3>
                <span
                  v-if="pkg.badge"
                  class="inline-flex items-center rounded-full bg-ultramarine px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white shrink-0"
                >
                  {{ pkg.badge }}
                </span>
              </div>
              <p class="mt-1.5 text-sm min-h-[40px] text-black">
                {{ pkg.subtitle }}
              </p>
              <p class="mt-4 font-display text-4xl tabular-nums text-midnight">
                £{{ pkg.price }}
              </p>
              <p class="text-xs font-semibold mt-1 mb-5 text-ultramarine">
                £100 Companies House fee included · one-off
              </p>

              <a
                :href="pkg.stripeLink"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full mb-6"
                :class="pkg.popular ? 'btn-primary' : 'btn-outline bg-white'"
              >
                Choose {{ pkg.name }} — £{{ pkg.price }}
              </a>

              <ul class="space-y-2.5 text-sm pt-4 border-t border-line text-black">
                <li v-for="feat in pkg.features" :key="feat" class="flex items-start gap-2.5">
                  <span
                    class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                    :class="pkg.popular ? 'bg-ultramarine text-white' : 'bg-[#E6F4EC] text-ok'"
                  >✓</span>
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Interactive Order Builder (Line by Line Receipt) -->
    <FormationUkOrderBuilder track="resident" section-id="resident-builder" />

    <!-- Comparison Table -->
    <section class="section-spacious bg-white border-b border-line">
      <div class="container-site">
        <div class="max-w-2xl mb-8">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Filing directly (£100) vs instructed formation
          </h2>
        </div>

        <div class="rounded-2xl border border-line bg-white shadow-card overflow-x-auto">
          <table class="w-full min-w-[640px] text-left border-collapse text-sm">
            <thead>
              <tr class="bg-midnight text-white">
                <th class="py-3.5 px-5 text-xs font-bold uppercase tracking-wider">Feature</th>
                <th class="py-3.5 px-4 text-xs font-bold uppercase tracking-wider">DIY (£100)</th>
                <th class="py-3.5 px-4 text-xs font-bold uppercase tracking-wider">Launch (£299)</th>
                <th class="py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-champagne">Complete (£399)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-line">
              <tr v-for="row in comparisonRows" :key="row.item" class="hover:bg-canvas transition-colors">
                <td class="py-3 px-5 font-medium text-black">{{ row.item }}</td>
                <td class="py-3 px-4 text-black">{{ row.diy }}</td>
                <td class="py-3 px-4 font-semibold text-midnight">{{ row.launch }}</td>
                <td class="py-3 px-4 font-semibold text-ok bg-ultramarine-soft/30">{{ row.complete }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- FAQs -->
    <section class="section-spacious bg-canvas-depth">
      <div class="container-site max-w-4xl">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight mb-8 text-center">
          UK resident formation questions
        </h2>
        <div class="space-y-3">
          <details
            v-for="faq in faqs"
            :key="faq.q"
            class="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-sm hover:border-ultramarine hover:shadow-card transition-all duration-200"
          >
            <summary class="cursor-pointer font-sans text-base font-bold text-midnight list-none flex items-center justify-between gap-4">
              <span>{{ faq.q }}</span>
              <span class="text-ultramarine font-bold">+</span>
            </summary>
            <p class="mt-3 pt-3 border-t border-line/70 text-sm text-black leading-relaxed">{{ faq.a }}</p>
          </details>
        </div>

        <div class="mt-10 text-center text-sm text-black">
          Looking for ongoing UK accounting?
          <NuxtLink to="/tax-accounting-compliance" class="font-semibold text-ultramarine hover:underline underline-offset-2">
            View UK Accounting &amp; Tax Compliance →
          </NuxtLink>
          ·
          <a :href="SITE_SETTINGS.telephoneHref" class="font-semibold text-midnight hover:text-ultramarine">
            Call {{ SITE_SETTINGS.telephone }}
          </a>
        </div>
      </div>
    </section>
  </div>
</template>
