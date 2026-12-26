<script setup lang="ts">
const api = useApi()

const fallbackHub = {
  seoTitle: 'Corporate Advisory Services | Accounting, Banking, VAT & Trade | UK Business Experts',
  seoDescription: 'Explore all UK Business Experts advisory services: UK Accounting & Tax, Bookkeeping, VAT & Compliance, Business Banking Prep, Corporate Services, Commodity Codes, and Nominee Directors.',
  heroTitle: 'Everything your company needs after incorporation — under one roof.',
  heroSubtitle: 'Whether we registered your company or you formed elsewhere, our London team and accredited UK accounting partner handle banking prep, bookkeeping, VAT, corporate administration, and UK trade tariffs.'
}

const fallbackAdvisoryItems = [
  {
    slug: 'tax-accounting-compliance',
    num: '01',
    title: 'Accounting & Tax',
    badge: 'From £699/yr',
    shortDesc: 'Annual Companies House statutory accounts, HMRC CT600 Corporation Tax returns, and non-resident director support.',
    pillars: [
      { title: 'FRS 105 / 102 year-end accounts' },
      { title: 'HMRC CT600 & iXBRL filing' },
      { title: 'Previous accountant handover' }
    ],
    to: '/tax-accounting-compliance'
  },
  {
    slug: 'bookkeeping',
    num: '02',
    title: 'Managed Bookkeeping',
    badge: 'From £89/mo',
    shortDesc: 'Monthly multi-currency bank and payment-rail reconciliations in FreeAgent (£20/mo) or Xero.',
    pillars: [
      { title: 'Up to 25 / 50 / 100 tx bands' },
      { title: 'FreeAgent (£20/mo) or Xero' },
      { title: 'Receipt & transaction queries' }
    ],
    to: '/bookkeeping'
  },
  {
    slug: 'vat-compliance',
    num: '03',
    title: 'VAT & Compliance',
    badge: 'From £100',
    shortDesc: 'UK VAT registration (£100 with a plan; £144 standalone), quarterly VAT returns (£119/qtr), and PAYE.',
    pillars: [
      { title: 'UK VAT registration (£100/£144)' },
      { title: 'Quarterly VAT returns (£119/qtr)' },
      { title: 'PAYE from £39/month' }
    ],
    to: '/vat-compliance'
  },
  {
    slug: 'bank-account-assistance',
    num: '04',
    title: 'Business Banking Prep',
    badge: 'From £249',
    shortDesc: 'Honest eligibility screening and compliance-ready KYC onboarding packs for UK banks, EMIs, and US/UAE accounts.',
    pillars: [
      { title: 'Residency & sector screening' },
      { title: 'UBO & source-of-funds pack' },
      { title: 'GBP, USD & EUR multi-currency' }
    ],
    to: '/bank-account-assistance'
  },
  {
    slug: 'corporate-services',
    num: '05',
    title: 'Corporate Services',
    badge: 'From £199/yr',
    shortDesc: '124 City Road, London EC1V 2NX registered office (£59/yr renewal), director service address (£35/yr), and secretarial.',
    pillars: [
      { title: 'London registered office (£59/yr)' },
      { title: 'Director service address (£35/yr)' },
      { title: 'CS01 & statutory registers' }
    ],
    to: '/corporate-services'
  },
  {
    slug: 'commodity-code-classification',
    num: '06',
    title: 'Commodity Codes',
    badge: 'From £149/SKU',
    shortDesc: 'Verified 10-digit UK Trade Tariff HS classifications for imports and exports to prevent border delays and wrong duty.',
    pillars: [
      { title: '10-digit UK import codes' },
      { title: 'Duty & import VAT check' },
      { title: 'HMRC ATaR ruling support' }
    ],
    to: '/commodity-code-classification'
  },
  {
    slug: 'nominee-director-services',
    num: '07',
    title: 'Nominee Director Services',
    badge: 'Written Quote',
    shortDesc: 'Appointment of identity-verified nominee and resident directors across 11 jurisdictions under a written service agreement.',
    pillars: [
      { title: 'Meet local director rules' },
      { title: 'Local management support' },
      { title: 'Defined scope & boundaries' }
    ],
    to: '/nominee-director-services'
  }
]

const [{ data: hubData }, { data: servicesData }] = await Promise.all([
  useAsyncData('advisory-hub', () => api.getAdvisoryBySlug('advisory', fallbackHub)),
  useAsyncData('advisory-services-list', () => api.getAdvisoryServices(), {
    default: () => fallbackAdvisoryItems
  })
])

const hub = computed(() => hubData.value ?? fallbackHub)

useSeoMeta({
  title: () => hub.value?.seoTitle || fallbackHub.seoTitle,
  description: () => hub.value?.seoDescription || fallbackHub.seoDescription
})

const advisoryItems = computed(() => {
  const list = Array.isArray(servicesData.value) && servicesData.value.length
    ? servicesData.value
    : fallbackAdvisoryItems
  return list
    .filter((s: any) => s.slug !== 'advisory')
    .map((s: any, idx: number) => ({
      num: s.num || String(idx + 1).padStart(2, '0'),
      title: s.title,
      badge: s.badge || 'Fixed Scope',
      summary: s.shortDesc || s.summary || '',
      highlights: Array.isArray(s.highlights) && s.highlights.length
        ? s.highlights
        : (Array.isArray(s.pillars) ? s.pillars.map((p: any) => p.title).filter(Boolean).slice(0, 3) : []),
      to: s.to || `/${s.slug}`
    }))
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-midnight py-16 lg:py-22 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <p v-if="hub?.eyebrow" class="text-xs font-bold uppercase tracking-[0.14em] text-champagne">
            {{ hub.eyebrow }}
          </p>
          <h1 class="font-display text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            {{ hub?.heroTitle || fallbackHub.heroTitle }}
          </h1>
          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            {{ hub?.heroSubtitle || fallbackHub.heroSubtitle }}
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <a href="#advisory-services" class="btn-primary">Explore all {{ advisoryItems.length }} services</a>
            <NuxtLink to="/contact" class="btn-champagne">Book a free consultation</NuxtLink>
          </div>
        </div>

        <div class="lg:col-span-5 grid grid-cols-2 gap-3.5">
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-white tabular-nums">{{ advisoryItems.length }}</p>
            <p class="mt-1 text-xs text-white">Core corporate &amp; tax practices</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-champagne tabular-nums">£699</p>
            <p class="mt-1 text-xs text-white">Annual UK accounting from / year</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-white tabular-nums">£89</p>
            <p class="mt-1 text-xs text-white">Monthly bookkeeping from / month</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-champagne tabular-nums">100%</p>
            <p class="mt-1 text-xs text-white">Remote non-resident support</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6-Card Showcase Grid -->
    <section id="advisory-services" class="section-spacious bg-surface">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Transparent scope, fixed fees, and specialist delivery
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink
            v-for="item in advisoryItems"
            :key="item.to"
            :to="item.to"
            class="group rounded-2xl bg-white border border-line p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-ultramarine hover:shadow-card"
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-4">
                <span class="inline-flex w-9 h-9 rounded-lg bg-midnight text-champagne font-sans text-xs font-bold items-center justify-center">
                  {{ item.num }}
                </span>
                <span class="rounded-full bg-ultramarine-soft px-3 py-1 text-xs font-bold text-ultramarine">
                  {{ item.badge }}
                </span>
              </div>

              <h3 class="font-display text-xl font-normal text-midnight group-hover:text-ultramarine transition-colors">
                {{ item.title }}
              </h3>
              <p class="mt-2 text-sm text-black leading-relaxed">
                {{ item.summary }}
              </p>

              <ul class="mt-5 pt-4 border-t border-line space-y-2 text-xs text-black">
                <li v-for="hl in item.highlights" :key="hl" class="flex items-center gap-2">
                  <span class="text-ultramarine font-bold">✓</span>
                  <span>{{ hl }}</span>
                </li>
              </ul>
            </div>

            <span class="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ultramarine group-hover:translate-x-1 transition-transform">
              Explore {{ item.title }} →
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
