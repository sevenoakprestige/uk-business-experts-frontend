<script setup lang="ts">
const { jurisdictions: JURISDICTIONS } = await useSiteBootstrap()

defineProps<{
  currentSlug: string
}>()
</script>

<template>
  <section class="py-12 bg-surface border-t border-line">
    <div class="container-site">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <h2 class="font-display text-xl sm:text-2xl font-normal text-midnight">
            Explore other jurisdictions
          </h2>
          <p class="text-sm text-black mt-1">
            Compare timelines and starting fees across all {{ JURISDICTIONS.length }} formation countries.
          </p>
        </div>
        <NuxtLink to="/jurisdictions" class="text-sm font-semibold text-ultramarine hover:text-midnight transition-colors">
          Compare all {{ JURISDICTIONS.length }} side by side →
        </NuxtLink>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <NuxtLink
          v-for="country in JURISDICTIONS"
          :key="country.slug"
          :to="`/jurisdictions/${country.slug}`"
          class="group rounded-xl border p-3.5 transition-all flex items-center gap-3"
          :class="country.slug === currentSlug
            ? 'bg-midnight text-white border-midnight shadow-card'
            : 'bg-white text-midnight border-line hover:border-ultramarine hover:shadow-sm'"
        >
          <img
            :src="`/img/flags/${country.flagCode}.svg`"
            :alt="`${country.name} flag`"
            width="24"
            height="16"
            class="rounded-[2px] border border-black/10 shrink-0"
          >
          <div class="min-w-0">
            <p class="font-sans text-xs font-bold truncate" :class="country.slug === currentSlug ? 'text-white' : 'text-midnight group-hover:text-ultramarine'">
              {{ country.name === 'United Arab Emirates' ? 'UAE' : country.name }}
            </p>
            <p class="text-[11px] truncate" :class="country.slug === currentSlug ? 'text-champagne' : 'text-black'">
              {{ country.startingPrice }}
            </p>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
