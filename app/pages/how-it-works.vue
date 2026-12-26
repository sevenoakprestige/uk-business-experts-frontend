<script setup lang="ts">
import { JURISDICTIONS as FALLBACK_JURISDICTIONS } from '~/data/mockData'

const api = useApi()
const [{ data: jurisdictionsData }, { data: hiwPage }] = await Promise.all([
  useAsyncData('how-it-works-jurisdictions', () => api.getJurisdictions(), {
    default: () => FALLBACK_JURISDICTIONS
  }),
  useAsyncData('page-how-it-works', () => api.getPageBySlug('how-it-works'))
])
const JURISDICTIONS = computed(() => jurisdictionsData.value ?? FALLBACK_JURISDICTIONS)

const fallbackSeoTitle = 'How It Works — 4-Step Company Formation | UK Business Experts'
const fallbackSeoDescription =
  'See how UK and international company formation works in 4 clear steps: written scope, digital KYC, electronic filing, and banking/tax onboarding.'

const seoTitle = computed(() => hiwPage.value?.seo?.title || hiwPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => hiwPage.value?.seo?.description || hiwPage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => hiwPage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    hiwPage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: hiwPage.value.seo.canonicalUrl }]
      : []
  )
})

const fallbackHeroStats = [
  { value: '01', label: 'Written scope & fixed quote first' },
  { value: '1–2h', label: 'Digital AML & KYC verification' },
  { value: '24–48h', label: 'Electronic UK Companies House filing' },
  { value: 'Year-round', label: 'Banking, VAT & tax compliance' }
]

const fallbackStages = [
  {
    num: '01',
    time: 'Same working day',
    title: 'Consultation & Written Scope',
    desc: 'Tell us your residency, business model, and target market. We recommend the right jurisdiction and package and send a clear written quote before you pay anything.',
    bullets: ['Jurisdiction & entity suitability check', 'Company name availability screening', 'Clear breakdown of advisory & government fees']
  },
  {
    num: '02',
    time: '1–2 hours',
    title: 'Digital KYC & AML Verification',
    desc: 'Complete streamlined online identity verification and anti-money-laundering checks from anywhere in the world — no embassy visits or physical paperwork for UK filings.',
    bullets: ['Passport / national ID verification', 'Proof of residential address (< 3 months)', 'Source-of-funds & business activity brief']
  },
  {
    num: '03',
    time: '24–48 hours (UK)',
    title: 'Electronic Registry Filing',
    desc: 'We prepare your Memorandum, Articles of Association, and statutory registers and submit electronically to Companies House or the relevant overseas registry.',
    bullets: ['Digital Certificate of Incorporation', 'Share certificates & statutory registers', 'London EC1V registered office activation (Launch+)']
  },
  {
    num: '04',
    time: 'Ongoing support',
    title: 'Banking, VAT & Compliance',
    desc: 'Once incorporated, our London team prepares your bank/EMI onboarding pack and coordinates VAT, EORI, bookkeeping, and annual Corporation Tax returns.',
    bullets: ['Pre-assessed UK bank / EMI KYC pack', 'VAT, EORI & PAYE registration', 'Annual accounts & Confirmation Statement (CS01)']
  }
]

const heroH1 = computed(() => {
  const val = hiwPage.value?.h1
  return typeof val === 'string' && val.trim() ? val : ''
})
const heroSubtitle = computed(
  () =>
    hiwPage.value?.subtitle ||
    'Every engagement starts with a written scope and fixed fee. Complete KYC online from anywhere in the world while our London team handles filings and post-formation compliance.'
)
const heroCtaPrimary = computed(
  () => hiwPage.value?.sections?.heroCtaPrimary || 'Start with a free consultation'
)
const heroCtaSecondary = computed(
  () => hiwPage.value?.sections?.heroCtaSecondary || 'View transparent pricing'
)
const heroStats = computed<Array<{ value: string; label: string }>>(() => {
  const list = hiwPage.value?.heroStats
  return Array.isArray(list) && list.length > 0 ? list : fallbackHeroStats
})
const stepsHeading = computed(
  () => hiwPage.value?.sections?.stepsHeading || 'Our 4-step incorporation workflow'
)
const stepsSubtitle = computed(
  () =>
    hiwPage.value?.sections?.stepsSubtitle ||
    'Structured to prevent registry rejections, banking delays, and surprise post-formation compliance penalties.'
)
const stages = computed(() => {
  const list = hiwPage.value?.sections?.stages
  return Array.isArray(list) && list.length > 0 ? list : fallbackStages
})
const turnaroundHeading = computed(
  () => hiwPage.value?.sections?.turnaroundHeading || 'Typical incorporation timelines'
)
const turnaroundSubtitle = computed(
  () =>
    hiwPage.value?.sections?.turnaroundSubtitle ||
    'Standard processing times once KYC verification is complete.'
)
const turnaroundCtaLabel = computed(
  () => hiwPage.value?.sections?.turnaroundCtaLabel || `Compare all ${JURISDICTIONS.value.length} countries →`
)

const turnaroundHighlights = computed(() =>
  JURISDICTIONS.value.slice(0, 6).map(j => ({
    slug: j.slug,
    name: j.name,
    flagCode: j.flagCode,
    timeline: j.timeline,
    startingPrice: j.startingPrice
  }))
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
              From initial enquiry to a live company — <em class="italic text-champagne">in four clear steps.</em>
            </template>
          </h1>
          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            {{ heroSubtitle }}
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <NuxtLink to="/contact" class="btn-primary">{{ heroCtaPrimary }}</NuxtLink>
            <NuxtLink to="/pricing" class="btn-champagne">{{ heroCtaSecondary }}</NuxtLink>
          </div>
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

    <!-- 4-Step Process -->
    <section class="section-spacious bg-canvas-depth">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            {{ stepsHeading }}
          </h2>
          <p class="mt-2.5 text-base text-black">
            {{ stepsSubtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article
            v-for="stage in stages"
            :key="stage.num"
            class="rounded-2xl border border-line bg-white p-7 space-y-4 hover:border-ultramarine hover:shadow-card transition-all duration-200"
          >
            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex w-10 h-10 rounded-xl bg-midnight text-champagne font-sans text-sm font-bold items-center justify-center">
                {{ stage.num }}
              </span>
              <span class="rounded-full bg-ultramarine-soft px-3 py-1 text-xs font-semibold text-ultramarine">
                {{ stage.time }}
              </span>
            </div>
            <h3 class="font-display text-xl font-normal text-midnight">{{ stage.title }}</h3>
            <p class="text-sm text-black leading-relaxed">{{ stage.desc }}</p>
            <ul class="space-y-2 pt-2 border-t border-line text-sm text-black">
              <li v-for="b in stage.bullets" :key="b" class="flex items-start gap-2.5">
                <span class="text-ok font-bold mt-0.5 shrink-0">✓</span>
                <span>{{ b }}</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- Typical Turnarounds -->
    <section class="section-spacious bg-surface border-y border-line">
      <div class="container-site">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 class="font-display text-2xl sm:text-3xl font-normal text-midnight">
              {{ turnaroundHeading }}
            </h2>
            <p class="mt-1.5 text-sm text-black">
              {{ turnaroundSubtitle }}
            </p>
          </div>
          <NuxtLink to="/jurisdictions" class="text-sm font-semibold text-ultramarine hover:text-midnight transition-colors">
            {{ turnaroundCtaLabel }}
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <NuxtLink
            v-for="item in turnaroundHighlights"
            :key="item.slug"
            :to="`/jurisdictions/${item.slug}`"
            class="group rounded-xl bg-white border border-line p-5 flex items-center justify-between gap-4 hover:border-ultramarine transition-colors"
          >
            <div class="flex items-center gap-3">
              <img :src="`/img/flags/${item.flagCode}.svg`" :alt="`${item.name} flag`" width="28" height="20" class="rounded-[2px] border border-line shrink-0">
              <div>
                <p class="font-sans text-sm font-bold text-midnight group-hover:text-ultramarine transition-colors">{{ item.name }}</p>
                <p class="text-xs text-black">{{ item.startingPrice }}</p>
              </div>
            </div>
            <span class="text-xs font-semibold text-ultramarine whitespace-nowrap">{{ item.timeline }}</span>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
