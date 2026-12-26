<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()
</script>

<template>
  <!-- White background + 4-column vertical dividers (ukbusiness1 .trust pattern) -->
  <section aria-label="Why you can rely on us" class="bg-canvas-depth border-b border-line">
    <div class="container-site grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
      <div class="flex items-start gap-3.5 py-6 lg:pr-6">
        <span class="w-8 h-8 rounded-lg bg-ultramarine-soft text-ultramarine flex items-center justify-center shrink-0 mt-0.5">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" /><path d="M8.5 12l2.5 2.5 4.5-5" stroke-linecap="round" /></svg>
        </span>
        <div class="text-sm leading-snug">
          <b class="block font-display text-[15px] font-normal text-midnight mb-0.5">Registered UK company</b>
          <a :href="SITE_SETTINGS.companiesHouseUrl" target="_blank" rel="noopener noreferrer" class="text-[13px] text-black hover:text-ultramarine underline underline-offset-2">
            No. {{ SITE_SETTINGS.companyNumber }}, check Companies House
          </a>
        </div>
      </div>

      <div class="flex items-start gap-3.5 py-6 lg:px-6 border-t sm:border-t-0 border-line">
        <span class="w-8 h-8 rounded-lg bg-ultramarine-soft text-ultramarine flex items-center justify-center shrink-0 mt-0.5">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
        </span>
        <div class="text-sm leading-snug">
          <b class="block font-display text-[15px] font-normal text-midnight mb-0.5">London office</b>
          <NuxtLink to="/company-formation/london-office-address" class="text-[13px] text-black hover:text-ultramarine underline underline-offset-2">
            124 City Road, London EC1V 2NX
          </NuxtLink>
        </div>
      </div>

      <div class="flex items-start gap-3.5 py-6 lg:px-6 border-t lg:border-t-0 border-line">
        <span class="w-8 h-8 rounded-lg bg-ultramarine-soft text-ultramarine flex items-center justify-center shrink-0 mt-0.5">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></svg>
        </span>
        <div class="text-sm leading-snug">
          <b class="block font-display text-[15px] font-normal text-midnight mb-0.5">11 jurisdictions</b>
          <NuxtLink to="/jurisdictions" class="text-[13px] text-black hover:text-ultramarine underline underline-offset-2">
            UK, Europe, USA, UAE and Asia
          </NuxtLink>
        </div>
      </div>

      <div class="flex items-start gap-3.5 py-6 lg:pl-6 border-t lg:border-t-0 border-line">
        <span class="w-8 h-8 rounded-lg bg-ultramarine-soft text-ultramarine flex items-center justify-center shrink-0 mt-0.5">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 2.5h8l4.5 4.5v14.5H6z" /><path d="M14 2.5V7h4.5M9 12h6M9 16h6" stroke-linecap="round" /></svg>
        </span>
        <div class="text-sm leading-snug">
          <b class="block font-display text-[15px] font-normal text-midnight mb-0.5">Written quote first</b>
          <span class="text-[13px] text-black">Scope, timeline &amp; fees agreed upfront</span>
        </div>
      </div>
    </div>
  </section>
</template>
