<script setup lang="ts">
const fallbackStats = [
  { value: '11', label: 'Global Jurisdictions', sub: 'UK, US, UAE, HK, SG & EU' },
  { value: '24–48h', label: 'UK Filing Speed', sub: 'Standard Companies House turnaround' },
  { value: '100%', label: 'Written Fixed Quotes', sub: 'Clear scope before you pay' }
]

const fallbackReviews = [
  {
    quote: '“We needed a UK Ltd with a London registered office and Wise Business readiness from Dubai. Everything was explained in plain English with exact fees before we paid a penny.”',
    author: 'Tariq Al-Mansoor',
    role: 'Founder, Gulf-UK SaaS Consultancy',
    jurisdiction: 'United Kingdom · Executive Pack'
  },
  {
    quote: '“Having one London adviser coordinate our Wyoming LLC, IRS EIN, and UK accounting saved weeks of back-and-forth between separate local agents.”',
    author: 'Elena Rostova',
    role: 'Managing Director, Cross-Border E-Commerce',
    jurisdiction: 'United States & UK · Dual Setup'
  },
  {
    quote: '“Their VAT, bookkeeping, and commodity code classification support meant our first UK import shipment cleared customs without costly tariff errors.”',
    author: 'Marcus Lindqvist',
    role: 'Operations Lead, Nordic Hardware',
    jurisdiction: 'UK + Customs & Accounting'
  }
]

const api = useApi()
const { data: homePage } = useNuxtData<Record<string, any>>('page-home')
const { data: testimonialsPayload } = await useAsyncData(
  'home-testimonials',
  () => api.getTestimonials({ data: fallbackReviews, stats: fallbackStats }),
  { default: () => ({ data: fallbackReviews, stats: fallbackStats }) }
)

const stats = computed(() => {
  const pageStats = homePage.value?.heroStats
  if (Array.isArray(pageStats) && pageStats.length > 0) {
    return pageStats
  }
  return testimonialsPayload.value?.stats?.length ? testimonialsPayload.value.stats : fallbackStats
})
const reviews = computed(() =>
  testimonialsPayload.value?.data?.length ? testimonialsPayload.value.data : fallbackReviews
)
</script>

<template>
  <section class="relative overflow-hidden section-spacious bg-surface border-y border-line">
    <CommonPortalLineArt variant="light" position="right" />
    <div class="relative container-site">
      <!-- Metrics Strip -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="rounded-2xl border border-line bg-white p-4 sm:p-6 text-center hover:border-ultramarine hover:shadow-card transition-all duration-200"
        >
          <p class="font-display text-2xl sm:text-4xl font-normal text-midnight tabular-nums">{{ stat.value }}</p>
          <p class="mt-1.5 font-sans text-xs font-bold uppercase tracking-[0.12em] text-ultramarine">{{ stat.label }}</p>
          <p class="mt-1 text-xs text-black">{{ stat.sub }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
