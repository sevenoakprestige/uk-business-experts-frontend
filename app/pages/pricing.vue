<script setup lang="ts">
import { JURISDICTIONS as FALLBACK_JURISDICTIONS } from '~/data/mockData'

const api = useApi()
const { services: bootstrapServices } = await useSiteBootstrap()
const [{ data: jurisdictionsData }, { data: pricingPage }] = await Promise.all([
  useAsyncData('pricing-jurisdictions', () => api.getJurisdictions(), {
    default: () => FALLBACK_JURISDICTIONS
  }),
  useAsyncData('page-pricing', () => api.getPageBySlug('pricing'))
])
const JURISDICTIONS = computed(() => jurisdictionsData.value ?? FALLBACK_JURISDICTIONS)

const fallbackSeoTitle = 'Transparent Fixed-Fee Pricing | UK Business Experts'
const fallbackSeoDescription =
  'Clear fixed-fee pricing for UK company formation (from £299), international incorporation across 11 countries, accounting, bookkeeping, VAT, and commodity codes.'

const seoTitle = computed(() => pricingPage.value?.seo?.title || pricingPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => pricingPage.value?.seo?.description || pricingPage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => pricingPage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    pricingPage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: pricingPage.value.seo.canonicalUrl }]
      : []
  )
})

const fallbackHeroStats = [
  { value: '£299', label: 'UK Launch (£100 gov. fee incl.)' },
  { value: '£399', label: 'UK Complete + banking readiness' },
  { value: '£699', label: 'UK Essential Accounting / yr' },
  { value: '0', label: 'Hidden government markups' }
]

const fallbackAdvisoryFees = [
  { name: 'Accounting & Tax', price: 'from £699', unit: '/ year (no VAT added)', desc: 'Annual statutory accounts, CT600 Corporation Tax return, and Confirmation Statement (£50 CH fee incl.).', to: '/tax-accounting-compliance' },
  { name: 'Bookkeeping', price: 'from £89', unit: '/ month (up to 25 tx)', desc: 'Monthly bookkeeping (up to 25/50/100 transactions), FreeAgent (£20/mo) or Xero, and reconciliations.', to: '/bookkeeping' },
  { name: 'VAT & Compliance', price: 'from £100', unit: '£100 reg w/ plan · £119/qtr', desc: 'UK VAT registration (£100 with plan, £144 standalone), quarterly VAT returns (£119/qtr), and PAYE.', to: '/vat-compliance' },
  { name: 'Corporate Services', price: 'from £59', unit: '/ year renewal', desc: '124 City Road, London EC1V registered office (£59/yr), director service address (£35/yr), and CS01.', to: '/corporate-services' },
  { name: 'Commodity Codes', price: 'from £149', unit: 'per product (no VAT)', desc: '10-digit UK Trade Tariff & 8-digit export classification with written rationale.', to: '/commodity-code-classification' },
  { name: 'Business Banking Prep', price: 'Pre-assessed', unit: 'written quote', desc: 'Eligibility assessment and compliance-ready KYC pack for UK banks & EMIs.', to: '/bank-account-assistance' }
]

const heroH1 = computed(() => {
  const val = pricingPage.value?.h1
  return typeof val === 'string' && val.trim() ? val : ''
})
const heroSubtitle = computed(
  () =>
    pricingPage.value?.subtitle ||
    `Compare UK limited company packages, ongoing UK accounting and compliance retainers, and starting fees across all ${JURISDICTIONS.value.length} supported jurisdictions.`
)
const heroStats = computed<Array<{ value: string; label: string }>>(() => {
  const list = pricingPage.value?.heroStats
  return Array.isArray(list) && list.length > 0 ? list : fallbackHeroStats
})
const pricingNote = computed(() => pricingPage.value?.sections?.note || '')
const advisoryHeading = computed(
  () => pricingPage.value?.sections?.advisoryHeading || 'Ongoing advisory & compliance pricing'
)
const advisorySubtitle = computed(
  () =>
    pricingPage.value?.sections?.advisorySubtitle ||
    'Available for companies formed through us or existing companies transferring from another provider.'
)
const advisoryFees = computed(() => {
  const list = pricingPage.value?.sections?.advisoryFees
  if (Array.isArray(list) && list.length > 0) return list
  const liveServices = (bootstrapServices.value ?? []).filter(
    (s: any) => s.slug !== 'advisory' && s.slug !== 'company-formation'
  )
  if (liveServices.length > 0) {
    return liveServices.map((s: any) => ({
      name: s.title,
      price: s.badge || 'Written Quote',
      unit: s.unitLabel || '',
      desc: s.shortDesc || '',
      to: s.to || `/${s.slug}`
    }))
  }
  return fallbackAdvisoryFees
})
const jurisdictionsHeading = computed(
  () => pricingPage.value?.sections?.jurisdictionsHeading || 'International incorporation starting fees'
)
const jurisdictionsSubtitle = computed(
  () =>
    pricingPage.value?.sections?.jurisdictionsSubtitle ||
    'Statutory registry fees vary by jurisdiction and are always itemised upfront in your written quote.'
)
</script>

<template>
  <div>
    <!-- Midnight Hero -->
    <section class="hero-midnight py-16 lg:py-22 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <h1 class="font-display text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            <template v-if="heroH1">{{ heroH1 }}</template>
            <template v-else>
              Clear, fixed-fee pricing — <em class="italic text-champagne">written scope before you pay.</em>
            </template>
          </h1>
          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            {{ heroSubtitle }}
          </p>
        </div>

        <div class="lg:col-span-5 grid grid-cols-2 gap-3.5">
          <div
            v-for="(stat, idx) in heroStats"
            :key="stat.label || idx"
            class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5"
          >
            <p
              class="font-display text-3xl sm:text-4xl font-normal tabular-nums"
              :class="idx % 2 === 1 ? 'text-champagne' : 'text-white'"
            >
              {{ stat.value }}
            </p>
            <p class="mt-1 text-xs text-white">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- UK Formation Packages -->
    <HomeUkPackages />

    <div v-if="pricingNote" class="bg-surface border-t border-line py-3">
      <p class="container-site text-center text-xs text-black/80">{{ pricingNote }}</p>
    </div>

    <!-- Advisory & Compliance Fees -->
    <section id="advisory-fees" class="section-spacious bg-surface border-y border-line">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            {{ advisoryHeading }}
          </h2>
          <p class="mt-2.5 text-base text-black">
            {{ advisorySubtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink
            v-for="item in advisoryFees"
            :key="item.to"
            :to="item.to"
            class="group card-premium p-6 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-baseline justify-between gap-3">
                <h3 class="font-display text-xl font-normal text-midnight group-hover:text-ultramarine transition-colors">
                  {{ item.name }}
                </h3>
                <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap tabular-nums">
                  {{ item.price }}
                </span>
              </div>
              <p class="text-[11px] font-medium text-black mt-0.5">{{ item.unit }}</p>
              <p class="mt-3 text-sm text-black leading-relaxed">{{ item.desc }}</p>
            </div>
            <span class="mt-5 pt-3 border-t border-line text-xs font-semibold text-ultramarine inline-flex items-center justify-between">
              <span>View full scope</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 10-Country Starting Fees -->
    <section class="section-spacious bg-canvas-depth">
      <div class="container-site">
        <div class="max-w-2xl mb-10">
          <h2 class="font-display text-3xl font-normal text-midnight">
            {{ jurisdictionsHeading }}
          </h2>
          <p class="mt-2 text-sm text-black">
            {{ jurisdictionsSubtitle }}
          </p>
        </div>

        <p class="sm:hidden text-xs text-black mb-2">Swipe horizontally to compare all columns →</p>
        <div class="overflow-x-auto rounded-2xl border border-line shadow-card">
          <table class="w-full min-w-[640px] text-left border-collapse text-sm">
            <thead>
              <tr class="bg-surface border-b border-line text-xs font-semibold uppercase tracking-wider text-midnight">
                <th class="p-4">Country</th>
                <th class="p-4">Entity Type</th>
                <th class="p-4">Timeline</th>
                <th class="p-4">Starting Fee</th>
                <th class="p-4 text-right">Packages</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-line">
              <tr v-for="j in JURISDICTIONS" :key="j.slug" class="hover:bg-surface/50 transition-colors">
                <td class="p-4 font-sans font-bold text-midnight">
                  <div class="flex items-center gap-2.5">
                    <img :src="`/img/flags/${j.flagCode}.svg`" :alt="`${j.name} flag`" width="24" height="16" class="rounded-[2px] border border-line">
                    <span>{{ j.name }}</span>
                  </div>
                </td>
                <td class="p-4 text-black">{{ j.officialName }}</td>
                <td class="p-4 text-black">{{ j.timeline }}</td>
                <td class="p-4 font-bold text-ultramarine tabular-nums">{{ j.startingPrice }}</td>
                <td class="p-4 text-right">
                  <NuxtLink :to="`/jurisdictions/${j.slug}`" class="font-semibold text-midnight hover:text-ultramarine">
                    View packages →
                  </NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  </div>
</template>
