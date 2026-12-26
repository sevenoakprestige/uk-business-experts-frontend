<script setup lang="ts">
const segments = [
  {
    title: 'Non-Resident & Overseas Founders',
    desc: 'Register a UK, US, UAE, Hong Kong, or Singapore company remotely with no local residency or travel.',
    cta: 'Explore UK formation',
    to: '/jurisdictions/united-kingdom'
  },
  {
    title: 'Holding & Group Structures',
    desc: 'Incorporate parent holding entities to separate operating risk and manage subsidiary equity or IP.',
    cta: 'Holding companies',
    to: '/company-formation/holding-companies'
  },
  {
    title: 'Overseas Subsidiaries',
    desc: 'Expand an established foreign company into the UK with corporate KYC, London address, and VAT setup.',
    cta: 'Subsidiary setup',
    to: '/company-formation/overseas-subsidiaries'
  },
  {
    title: 'E-Commerce & Importers',
    desc: 'Combine UK VAT & GB EORI registration with 10-digit UK Trade Tariff commodity code classification.',
    cta: 'Commodity codes',
    to: '/commodity-code-classification'
  },
  {
    title: 'UK Startups & Consultants',
    desc: 'Fast 24–48 hour incorporation, director address privacy, business banking prep, and fixed-fee accounts.',
    cta: 'View UK packages',
    to: '/company-formation#uk-packages'
  }
]
</script>

<template>
  <section class="relative overflow-hidden section-spacious bg-canvas-depth border-t border-line">
    <CommonPortalLineArt variant="light" position="right" />
    <div class="relative container-site">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div class="max-w-2xl">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Built for international founders <em class="italic text-ultramarine">&amp; groups</em>
          </h2>
          <p class="mt-2.5 text-base text-black leading-relaxed">
            Clear pricing, London-coordinated filings, and real compliance support for every stage.
          </p>
        </div>
        <NuxtLink to="/how-it-works" class="btn-outline !py-2.5 !px-4 !text-xs self-start md:self-auto whitespace-nowrap">
          See how we work →
        </NuxtLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <NuxtLink
          v-for="seg in segments"
          :key="seg.to"
          :to="seg.to"
          class="group rounded-2xl border border-line bg-surface/50 p-5 flex flex-col justify-between hover:-translate-y-0.5 hover:bg-white hover:border-ultramarine hover:shadow-card transition-all duration-200"
        >
          <div class="space-y-2">
            <h3 class="font-display text-xl font-normal text-midnight group-hover:text-ultramarine transition-colors leading-snug">
              {{ seg.title }}
            </h3>
            <p class="text-xs text-black leading-relaxed">
              {{ seg.desc }}
            </p>
          </div>
          <span class="mt-5 pt-3 border-t border-line/70 inline-flex items-center justify-between text-xs font-semibold text-ultramarine">
            <span>{{ seg.cta }}</span>
            <span class="group-hover:translate-x-0.5 transition-transform">→</span>
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
