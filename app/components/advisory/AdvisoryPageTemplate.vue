<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()

export interface AdvisoryPillar {
  eyebrow: string
  title: string
  description: string
}

export interface AdvisoryPlan {
  name: string
  audience: string
  price: string
  unit: string
  features: string[]
  featured?: boolean
  ctaLabel?: string
}

export interface AdvisoryStep {
  num: string
  time: string
  title: string
  desc: string
}

export interface AdvisoryFaq {
  q?: string
  a?: string
  question?: string
  answer?: string
}

const props = defineProps<{
  eyebrow?: string
  title: string
  subtitle: string
  primaryCtaLabel?: string
  primaryCtaTo?: string
  pillarsHeading: string
  pillarsEyebrow?: string
  pillars: AdvisoryPillar[]
  bandEyebrow?: string
  bandTitle: string
  bandSubtitle: string
  bandBullets: string[]
  plansEyebrow?: string
  plansHeading: string
  plans: AdvisoryPlan[]
  stepsEyebrow?: string
  stepsHeading: string
  steps: AdvisoryStep[]
  faqsEyebrow?: string
  faqsHeading: string
  faqs: AdvisoryFaq[]
}>()

const normalizedFaqs = computed(() =>
  (props.faqs ?? [])
    .map(f => ({
      q: f.q ?? f.question ?? '',
      a: f.a ?? f.answer ?? ''
    }))
    .filter(f => f.q && f.a)
)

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
    <!-- 1. Midnight Hero -->
    <section class="hero-midnight py-16 lg:py-22 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-8 space-y-5">
          <p v-if="eyebrow" class="text-xs font-bold uppercase tracking-[0.14em] text-champagne">
            {{ eyebrow }}
          </p>
          <h1 class="font-display text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            {{ title }}
          </h1>
          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            {{ subtitle }}
          </p>
          <div class="flex flex-wrap gap-3 pt-2">
            <NuxtLink to="/contact" class="btn-champagne">
              Speak to an adviser
            </NuxtLink>
          </div>
        </div>

        <div class="lg:col-span-4 rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/10 p-6 space-y-4">
          <p class="text-xs font-semibold uppercase tracking-wider text-champagne">London Advisory Standards</p>
          <ul class="space-y-2.5 text-sm text-white">
            <li class="flex items-start gap-2.5">
              <span class="text-champagne font-bold shrink-0">✓</span>
              <span>Written scope &amp; fixed fees before you pay</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="text-champagne font-bold shrink-0">✓</span>
              <span>Available even if formed elsewhere</span>
            </li>
            <li class="flex items-start gap-2.5">
              <span class="text-champagne font-bold shrink-0">✓</span>
              <span>Delivered by London &amp; UK specialists</span>
            </li>
          </ul>
          <div class="pt-3 border-t border-white/10 text-xs text-white">
            Direct line: <a :href="SITE_SETTINGS.telephoneHref" class="font-semibold text-white hover:text-champagne">{{ SITE_SETTINGS.telephone }}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Three Key Pillars -->
    <section class="section-spacious bg-canvas-depth">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <p v-if="pillarsEyebrow" class="text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-2">
            {{ pillarsEyebrow }}
          </p>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            {{ pillarsHeading }}
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="pillar in pillars" :key="pillar.title" class="card-premium p-6 space-y-2.5">
            <span class="text-[11px] font-bold uppercase tracking-widest text-ultramarine">{{ pillar.eyebrow }}</span>
            <h3 class="font-display text-2xl font-normal text-midnight">{{ pillar.title }}</h3>
            <p class="text-sm text-black leading-relaxed">{{ pillar.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. Midnight Readiness / Compliance Band -->
    <section class="hero-midnight py-16 lg:py-20 border-y border-white/10">
      <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-5 space-y-2.5">
          <p v-if="bandEyebrow" class="text-xs font-bold uppercase tracking-[0.14em] text-champagne">
            {{ bandEyebrow }}
          </p>
          <h2 class="font-display text-2xl sm:text-3xl font-normal text-white">{{ bandTitle }}</h2>
          <p class="text-sm sm:text-base text-white leading-relaxed">{{ bandSubtitle }}</p>
        </div>
        <ul class="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm text-white">
          <li v-for="bullet in bandBullets" :key="bullet" class="rounded-xl bg-midnight-light/80 border border-white/10 p-4 flex items-start gap-2.5">
            <span class="text-champagne font-bold mt-0.5">✓</span>
            <span>{{ bullet }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- Optional Extra Slot (e.g. Interactive Commodity Estimator) -->
    <slot name="interactive" />

    <!-- 4. 3-Tier Transparent Pricing / Scope -->
    <section v-if="plans.length > 0" id="plans" class="section-spacious bg-surface border-b border-line">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <p v-if="plansEyebrow" class="text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-2">
            {{ plansEyebrow }}
          </p>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            {{ plansHeading }}
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <article
            v-for="plan in plans"
            :key="plan.name"
            class="relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-200"
            :class="plan.featured
              ? 'border-2 border-ultramarine bg-gradient-to-b from-[#F3F6FF] via-white to-white shadow-[0_12px_32px_-8px_rgba(29,57,245,0.18)]'
              : 'bg-white border border-line hover:border-ultramarine hover:shadow-card'"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <h3 class="font-display text-2xl font-normal text-midnight">{{ plan.name }}</h3>
                <span
                  v-if="plan.featured"
                  class="inline-flex items-center rounded-full bg-ultramarine px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white shrink-0"
                >
                  Recommended
                </span>
              </div>
              <p class="text-xs sm:text-sm mt-1 text-black">{{ plan.audience }}</p>
              <p class="mt-5 font-display text-4xl sm:text-[42px] font-normal tabular-nums leading-none text-midnight">
                {{ plan.price }} <span class="font-sans text-xs font-normal text-ultramarine">{{ plan.unit }}</span>
              </p>
              <ul class="mt-6 space-y-2.5 text-sm mb-7 pt-5 border-t border-line text-black">
                <li v-for="feat in plan.features" :key="feat" class="flex items-start gap-2.5">
                  <span
                    class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                    :class="plan.featured ? 'bg-ultramarine text-white' : 'bg-[#E6F4EC] text-ok'"
                  >✓</span>
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>
            <NuxtLink to="/contact" class="w-full" :class="plan.featured ? 'btn-primary' : 'btn-outline'">
              {{ plan.ctaLabel || `Enquire about ${plan.name}` }}
            </NuxtLink>
          </article>
        </div>
      </div>
    </section>

    <!-- 5. Process Timeline -->
    <section class="section-spacious bg-canvas-depth">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <p v-if="stepsEyebrow" class="text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-2">
            {{ stepsEyebrow }}
          </p>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            {{ stepsHeading }}
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div v-for="step in steps" :key="step.num" class="rounded-xl border border-line bg-surface/60 p-5 space-y-2 hover:bg-white hover:border-ultramarine hover:shadow-card transition-all">
            <div class="flex items-center justify-between">
              <span class="w-8 h-8 rounded-lg bg-midnight text-champagne font-sans text-xs font-bold flex items-center justify-center">{{ step.num }}</span>
              <span class="text-xs font-semibold text-ultramarine">{{ step.time }}</span>
            </div>
            <h3 class="font-display text-lg font-normal text-midnight">{{ step.title }}</h3>
            <p class="text-xs text-black leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. FAQs -->
    <section v-if="normalizedFaqs.length" class="section-spacious bg-surface border-t border-line">
      <div class="container-site max-w-3xl">
        <p v-if="faqsEyebrow" class="text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-2">
          {{ faqsEyebrow }}
        </p>
        <h2 class="font-display text-3xl font-normal text-midnight mb-6">{{ faqsHeading }}</h2>
        <div class="divide-y divide-line">
          <details v-for="(faq, idx) in normalizedFaqs" :key="faq.q" :open="idx === 0" class="group">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-sans text-base font-bold text-midnight hover:text-ultramarine">
              <span>{{ faq.q }}</span>
              <span class="w-7 h-7 rounded-full bg-white border border-line flex items-center justify-center text-midnight font-bold group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p class="pb-5 text-sm text-black leading-relaxed">{{ faq.a }}</p>
          </details>
        </div>
        <p class="mt-6 text-xs text-black">
          Questions? Email <a :href="`mailto:${SITE_SETTINGS.email}`" class="underline text-midnight">{{ SITE_SETTINGS.email }}</a> or call {{ SITE_SETTINGS.telephone }}.
        </p>
      </div>
    </section>

  </div>
</template>
