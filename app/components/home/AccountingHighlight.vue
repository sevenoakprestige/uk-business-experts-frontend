<script setup lang="ts">
const plans = [
  {
    name: 'Essential',
    audience: 'Dormant or low-activity companies (10 × £69.90)',
    price: '£699',
    unit: '/year (no VAT added)',
    features: [
      { text: 'Annual statutory accounts', bold: false },
      { text: 'Corporation Tax return (CT600)', bold: false },
      { text: 'Confirmation Statement (£50 CH fee incl.)', bold: false },
      { text: 'Deadline reminders', bold: false }
    ],
    featured: false
  },
  {
    name: 'Managed',
    audience: 'Active trading under £1M (10 × £169.90)',
    price: '£1,699',
    unit: '/year (no VAT added)',
    features: [
      { text: 'Everything in Essential', bold: true },
      { text: 'Monthly bookkeeping & reconciliations', bold: false },
      { text: 'Quarterly VAT returns (MTD)', bold: false },
      { text: 'Quarterly profit & tax summary', bold: false }
    ],
    featured: true
  },
  {
    name: 'Managed Plus',
    audience: '£1M+ turnover & payroll (10 × £219.90)',
    price: '£2,199',
    unit: 'from /year (no VAT added)',
    features: [
      { text: 'Everything in Managed', bold: true },
      { text: 'Director & staff PAYE payroll', bold: false },
      { text: 'Monthly management accounts', bold: false },
      { text: 'Named accountant & HMRC handling', bold: false }
    ],
    featured: false
  }
]
</script>

<template>
  <section id="accounting" class="relative overflow-hidden section-spacious bg-canvas-depth">
    <CommonPortalLineArt variant="light" position="right" />
    <div class="relative container-site">
      <div class="max-w-2xl space-y-3 mb-11">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          You run your business. We take care of the numbers.
        </h2>
        <p class="text-sm sm:text-base text-black leading-relaxed">
          Professional accounting for newly established and existing companies — with scope, deadlines and responsibilities agreed in writing before we start. Available even if your company was registered elsewhere.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article
          v-for="plan in plans"
          :key="plan.name"
          class="relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-200"
          :class="plan.featured
            ? 'border-2 border-ultramarine bg-gradient-to-b from-[#F3F6FF] via-white to-white shadow-[0_12px_32px_-8px_rgba(29,57,245,0.18)]'
            : 'border border-line bg-white hover:border-ultramarine hover:shadow-card'"
        >
          <div>
            <div class="flex items-center justify-between gap-3">
              <h3 class="font-display text-2xl font-normal text-midnight">{{ plan.name }}</h3>
              <span
                v-if="plan.featured"
                class="inline-flex items-center rounded-full bg-ultramarine px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white shrink-0"
              >
                Most Popular
              </span>
            </div>
            <p class="text-xs sm:text-sm mt-1 text-black">{{ plan.audience }}</p>

            <p class="mt-5 font-display text-4xl sm:text-[42px] font-normal tracking-tight tabular-nums leading-none text-midnight">
              {{ plan.price }}
              <span class="font-sans text-xs sm:text-sm font-normal text-ultramarine">{{ plan.unit }}</span>
            </p>

            <ul class="mt-6 space-y-3 text-sm mb-7 pt-5 border-t border-line text-black">
              <li v-for="feat in plan.features" :key="feat.text" class="flex items-center gap-2.5">
                <span
                  class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                  :class="plan.featured ? 'bg-ultramarine text-white' : 'bg-[#E6F4EC] text-ok'"
                  aria-hidden="true"
                >✓</span>
                <span :class="feat.bold ? 'font-bold text-midnight' : ''">{{ feat.text }}</span>
              </li>
            </ul>
          </div>

          <NuxtLink
            to="/tax-accounting-compliance"
            class="w-full"
            :class="plan.featured ? 'btn-primary' : 'btn-outline'"
          >
            Get started
          </NuxtLink>
        </article>
      </div>

      <p class="mt-7 text-center text-xs text-black">
        Dormant company accounts from £249. £0 VAT added to our accounting prices — formed elsewhere? We handle the handover.
      </p>
    </div>
  </section>
</template>
