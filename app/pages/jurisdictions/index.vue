<script setup lang="ts">
const { jurisdictions: JURISDICTIONS } = await useSiteBootstrap()

const countryCount = computed(() => JURISDICTIONS.value.length)

useSeoMeta({
  title: () => `Countries & Jurisdictions — ${countryCount.value} Formation Hubs | UK Business Experts`,
  description: () => `Compare remote company formation across ${countryCount.value} countries: UK, USA, UAE, Hong Kong, Singapore, Ireland, Germany, Estonia, Malta, France, and more.`
})
</script>

<template>
  <div>
    <!-- Midnight Countries Hub Hero -->
    <section class="hero-midnight py-16 lg:py-24 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <h1 class="font-display text-4xl sm:text-5xl lg:text-[54px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            Form your company across <em class="italic text-champagne">{{ countryCount }} global jurisdictions.</em>
          </h1>
          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            Compare incorporation timelines, residency rules, entity types, and transparent starting fees across Europe, the Americas, the Middle East, and Asia-Pacific.
          </p>
        </div>

        <div class="lg:col-span-5 grid grid-cols-2 gap-3.5">
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-white tabular-nums">{{ countryCount }}</p>
            <p class="mt-1 text-xs text-white">Supported incorporation countries</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-champagne tabular-nums">4</p>
            <p class="mt-1 text-xs text-white">Global regions covered remotely</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-white tabular-nums">24h</p>
            <p class="mt-1 text-xs text-white">Fastest UK incorporation turnaround</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-champagne tabular-nums">100%</p>
            <p class="mt-1 text-xs text-white">Remote founder onboarding</p>
          </div>
        </div>
      </div>
    </section>

    <div id="countries-grid">
      <HomeCountryCards />
    </div>

    <!-- Side-by-Side Comparison Table -->
    <section id="comparison-matrix" class="section-spacious bg-canvas-depth border-t border-line">
      <div class="container-site">
        <div class="max-w-2xl mb-10">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Key incorporation metrics across all {{ countryCount }} jurisdictions
          </h2>
          <p class="mt-2 text-sm sm:text-base text-black">
            Select any country to inspect full packages, tax rules, required KYC documents, and step-by-step timelines.
          </p>
        </div>

        <p class="sm:hidden text-xs text-black mb-2">Swipe horizontally to compare all columns →</p>
        <div class="overflow-x-auto rounded-2xl border border-line shadow-card">
          <table class="w-full min-w-[720px] text-left border-collapse text-sm">
            <thead>
              <tr class="bg-surface border-b border-line text-xs font-semibold uppercase tracking-wider text-midnight">
                <th class="p-4">Jurisdiction</th>
                <th class="p-4">Region</th>
                <th class="p-4">Entity Type</th>
                <th class="p-4">Starting Fee</th>
                <th class="p-4">Typical Timeline</th>
                <th class="p-4 text-right">Country Guide</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-line">
              <tr v-for="j in JURISDICTIONS" :key="j.slug" class="hover:bg-surface/50 transition-colors">
                <td class="p-4 font-sans font-bold text-midnight">
                  <NuxtLink :to="`/jurisdictions/${j.slug}`" class="inline-flex items-center gap-2.5 hover:text-ultramarine transition-colors">
                    <img :src="`/img/flags/${j.flagCode}.svg`" :alt="`${j.name} flag`" width="24" height="16" class="rounded-[2px] border border-line shrink-0">
                    <span>{{ j.name }}</span>
                  </NuxtLink>
                </td>
                <td class="p-4 text-black">{{ j.region }}</td>
                <td class="p-4 text-black">{{ j.officialName }}</td>
                <td class="p-4 font-semibold text-midnight tabular-nums">{{ j.startingPrice }}</td>
                <td class="p-4 text-black">{{ j.timeline }}</td>
                <td class="p-4 text-right">
                  <NuxtLink :to="`/jurisdictions/${j.slug}`" class="font-semibold text-ultramarine hover:underline whitespace-nowrap">
                    View country guide →
                  </NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <HomeCountryQuiz />
  </div>
</template>
