<script setup lang="ts">
export interface FormationHighlightCard {
  num: string
  title: string
  description: string
}

export interface FormationPackageOption {
  name: string
  price: string
  unit: string
  audience: string
  features: string[]
  featured?: boolean
  ctaLabel?: string
  ctaTo?: string
}

export interface FormationFaq {
  q?: string
  a?: string
  question?: string
  answer?: string
}

const props = defineProps<{
  breadcrumbLabel: string
  title: string
  subtitle: string
  highlights: string[]
  facts: { label: string; value: string }[]
  pillarsHeading: string
  pillarsSubtitle: string
  pillars: FormationHighlightCard[]
  requirementsTitle: string
  requirements: string[]
  deliverablesTitle: string
  deliverables: string[]
  plansHeading: string
  plansSubtitle: string
  plans: FormationPackageOption[]
  faqsHeading: string
  faqs: FormationFaq[]
}>()

const { formationSubpages } = await useSiteBootstrap()

const fallbackRelatedPages = [
  { to: '/company-formation', label: 'UK & Non-UK Formation', note: 'from £299' },
  { to: '/company-formation/holding-companies', label: 'Holding Companies', note: 'from £399' },
  { to: '/company-formation/overseas-subsidiaries', label: 'Overseas Subsidiaries', note: '24–48h filing' },
  { to: '/company-formation/london-office-address', label: 'London Office & Address', note: 'from £199/yr' },
  { to: '/company-formation/confirmation-statement', label: 'Confirmation Statement (CS01)', note: 'Annual filing' }
]

const relatedPages = computed(() => {
  const live = (formationSubpages.value ?? []).filter(
    (s: any) => s.slug !== 'uk-resident' && s.slug !== 'non-resident'
  )
  if (!live.length) return fallbackRelatedPages
  return [
    { to: '/company-formation', label: 'UK & Non-UK Formation', note: 'from £299' },
    ...live.map((s: any) => ({
      to: `/company-formation/${s.slug}`,
      label: s.breadcrumbLabel || s.title,
      note: s.hoverPrice || s.facts?.[0]?.value || 'Fixed scope'
    }))
  ]
})

const normalizedFaqs = computed(() =>
  (props.faqs ?? [])
    .map(f => ({
      q: f.q ?? f.question ?? '',
      a: f.a ?? f.answer ?? ''
    }))
    .filter(f => f.q && f.a)
)

const route = useRoute()

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: () => JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: normalizedFaqs.value.map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    })
  }]
})
</script>

<template>
  <div>
    <!-- 1. Midnight Hero with Embedded Quote Card -->
    <section class="hero-midnight py-16 lg:py-20 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-white">
            <NuxtLink to="/company-formation" class="hover:text-white transition-colors">Company Formation</NuxtLink>
            <span aria-hidden="true">/</span>
            <span class="text-champagne font-semibold">{{ breadcrumbLabel }}</span>
          </nav>

          <h1 class="font-display text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            {{ title }}
          </h1>
          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            {{ subtitle }}
          </p>

          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-white pt-1">
            <li v-for="h in highlights" :key="h" class="flex items-start gap-2.5">
              <span class="text-champagne font-bold mt-0.5 shrink-0">✓</span>
              <span>{{ h }}</span>
            </li>
          </ul>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div v-for="fact in facts" :key="fact.label" class="rounded-xl bg-white/[0.05] backdrop-blur-sm border border-white/10 px-4 py-3">
              <p class="text-[11px] text-white">{{ fact.label }}</p>
              <p class="font-sans text-base font-bold text-white mt-0.5 tabular-nums">{{ fact.value }}</p>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 rounded-2xl bg-white text-black p-6 sm:p-8 shadow-elevated border-t-4 border-ultramarine">
          <p class="text-xs font-semibold uppercase tracking-wider text-ultramarine mb-1">
            {{ breadcrumbLabel }}
          </p>
          <h2 class="font-display text-xl font-normal text-midnight mb-4">
            Request a written scope &amp; quote
          </h2>
          <CommonConsultationForm
            compact
            default-jurisdiction="United Kingdom"
            :source-page="route.path"
          />
        </div>
      </div>
    </section>

    <!-- 2. Core Advantages -->
    <section class="section-spacious bg-canvas-depth">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            {{ pillarsHeading }}
          </h2>
          <p class="mt-2.5 text-sm sm:text-base text-black leading-relaxed">
            {{ pillarsSubtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="pillar in pillars" :key="pillar.title" class="rounded-2xl border border-line bg-surface/50 p-7 space-y-3 hover:-translate-y-0.5 hover:bg-white hover:border-ultramarine hover:shadow-card transition-all duration-200">
            <span class="inline-flex w-9 h-9 rounded-lg bg-midnight text-champagne font-sans text-xs font-bold items-center justify-center">
              {{ pillar.num }}
            </span>
            <h3 class="font-display text-2xl font-normal text-midnight">{{ pillar.title }}</h3>
            <p class="text-sm text-black leading-relaxed">{{ pillar.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Requirements vs Included Deliverables -->
    <section class="section-spacious bg-surface border-y border-line">
      <div class="container-site grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div class="rounded-2xl bg-white border border-line p-7 sm:p-8 space-y-5">
          <h2 class="font-display text-2xl font-normal text-midnight">{{ requirementsTitle }}</h2>
          <ul class="space-y-3 text-sm text-black">
            <li v-for="req in requirements" :key="req" class="flex items-start gap-2.5">
              <span class="w-4 h-4 rounded-full bg-ultramarine-soft text-ultramarine flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">•</span>
              <span>{{ req }}</span>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl bg-white border border-line p-7 sm:p-8 space-y-5">
          <h2 class="font-display text-2xl font-normal text-midnight">{{ deliverablesTitle }}</h2>
          <ul class="space-y-3 text-sm text-black">
            <li v-for="del in deliverables" :key="del" class="flex items-start gap-2.5">
              <span class="w-4 h-4 rounded-full bg-[#E6F4EC] text-ok flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">✓</span>
              <span>{{ del }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 4. Packages / Pricing -->
    <section v-if="plans.length > 0" id="plans" class="section-spacious bg-canvas-depth">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            {{ plansHeading }}
          </h2>
          <p class="mt-2 text-sm sm:text-base text-black">
            {{ plansSubtitle }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <article
            v-for="plan in plans"
            :key="plan.name"
            class="relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-200"
            :class="plan.featured
              ? 'border-2 border-ultramarine bg-gradient-to-b from-[#F3F6FF] via-white to-white shadow-[0_12px_32px_-8px_rgba(29,57,245,0.18)]'
              : 'bg-white text-black border border-line hover:border-ultramarine hover:shadow-card'"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <h3 class="font-display text-2xl font-normal text-midnight">
                  {{ plan.name }}
                </h3>
                <span
                  v-if="plan.featured"
                  class="inline-flex items-center rounded-full bg-ultramarine px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white shrink-0"
                >
                  Recommended
                </span>
              </div>
              <p class="text-xs sm:text-sm mt-1 text-black">
                {{ plan.audience }}
              </p>
              <p class="mt-5 font-display text-4xl font-normal flex items-baseline gap-2 tabular-nums leading-none text-midnight">
                <span>{{ plan.price }}</span>
                <span class="font-sans text-xs font-normal text-ultramarine">{{ plan.unit }}</span>
              </p>
              <ul class="mt-6 space-y-2.5 text-sm mb-8 pt-4 border-t border-line">
                <li v-for="feat in plan.features" :key="feat" class="flex items-start gap-2.5">
                  <span
                    class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                    :class="plan.featured ? 'bg-ultramarine text-white' : 'bg-[#E6F4EC] text-ok'"
                  >
                    ✓
                  </span>
                  <span class="text-black">{{ feat }}</span>
                </li>
              </ul>
            </div>
            <NuxtLink
              :to="plan.ctaTo || '/contact'"
              class="btn-primary w-full"
            >
              {{ plan.ctaLabel || `Enquire about ${plan.name}` }}
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. FAQs -->
    <section v-if="normalizedFaqs.length" class="section-spacious bg-surface border-t border-line">
      <div class="container-site max-w-3xl">
        <h2 class="font-display text-3xl font-normal text-midnight mb-6">{{ faqsHeading }}</h2>
        <div class="divide-y divide-line">
          <details v-for="(faq, idx) in normalizedFaqs" :key="faq.q" :open="idx === 0" class="group">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-sans text-base font-bold text-midnight hover:text-ultramarine">
              <span>{{ faq.q }}</span>
              <span class="w-7 h-7 rounded-full bg-white border border-line flex items-center justify-center text-midnight font-bold shrink-0 group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p class="pb-5 text-sm text-black leading-relaxed">{{ faq.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- 6. Related Company Formation Pages -->
    <section class="py-12 bg-canvas-depth border-t border-line">
      <div class="container-site">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 class="font-display text-xl sm:text-2xl font-normal text-midnight">
              More Company Formation Services
            </h2>
            <p class="text-sm text-black mt-1">
              Explore all formation structures and statutory add-on services.
            </p>
          </div>
          <NuxtLink to="/company-formation" class="text-sm font-semibold text-ultramarine hover:text-midnight transition-colors">
            Company Formation Hub →
          </NuxtLink>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <NuxtLink
            v-for="item in relatedPages"
            :key="item.to"
            :to="item.to"
            class="group rounded-xl border p-4 transition-all"
            :class="route.path === item.to
              ? 'bg-midnight text-white border-midnight shadow-card'
              : 'bg-surface/60 text-midnight border-line hover:border-ultramarine hover:bg-white'"
          >
            <p class="font-sans text-xs font-bold" :class="route.path === item.to ? 'text-white' : 'text-midnight group-hover:text-ultramarine'">
              {{ item.label }}
            </p>
            <p class="text-[11px] mt-1" :class="route.path === item.to ? 'text-champagne' : 'text-black'">
              {{ item.note }}
            </p>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
