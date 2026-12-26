<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()
</script>

<template>
  <!-- Split-reverse with clean 2x2 icon values (ukbusiness1 .split--rev .values pattern) -->
  <section id="about" class="section-spacious bg-surface border-t border-line">
    <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div class="lg:col-span-6 space-y-6">
        <div>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            A new name. <em class="italic text-ultramarine">An experienced team.</em>
          </h2>
          <p class="mt-3 text-base text-black leading-relaxed">
            {{ SITE_SETTINGS.legalName }} (Company No. {{ SITE_SETTINGS.companyNumber }}) is built by a team already experienced in registering UK companies for international founders — the team behind Seven Oak Prestige. The same processes, checks and care, now across 11 jurisdictions.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div class="space-y-1.5">
            <span class="inline-flex w-9 h-9 rounded-lg bg-ultramarine-soft text-ultramarine items-center justify-center">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 2.5h8l4.5 4.5v14.5H6z" /><path d="M14 2.5V7h4.5M9 12h6M9 16h6" stroke-linecap="round" /></svg>
            </span>
            <h3 class="font-display text-lg font-normal text-midnight">Written scope before you pay</h3>
            <p class="text-sm text-black leading-relaxed">Deliverables, timelines and government fees are confirmed in writing before you instruct us.</p>
          </div>

          <div class="space-y-1.5">
            <span class="inline-flex w-9 h-9 rounded-lg bg-ultramarine-soft text-ultramarine items-center justify-center">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2.5l8 3v6c0 5-3.4 8.6-8 10-4.6-1.4-8-5-8-10v-6z" /><path d="M8.5 12l2.5 2.5 4.5-5" stroke-linecap="round" /></svg>
            </span>
            <h3 class="font-display text-lg font-normal text-midnight">Proper identity checks</h3>
            <p class="text-sm text-black leading-relaxed">Every client completes anti-money-laundering checks — it protects you, your company and your bank relationship.</p>
          </div>

          <div class="space-y-1.5">
            <span class="inline-flex w-9 h-9 rounded-lg bg-ultramarine-soft text-ultramarine items-center justify-center">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.2-6 8-6s7 2 8 6" stroke-linecap="round" /></svg>
            </span>
            <h3 class="font-display text-lg font-normal text-midnight">Qualified accounting partner</h3>
            <p class="text-sm text-black leading-relaxed">Accounting is delivered by an accredited UK accounting partner, with responsibilities agreed upfront.</p>
          </div>

          <div class="space-y-1.5">
            <span class="inline-flex w-9 h-9 rounded-lg bg-ultramarine-soft text-ultramarine items-center justify-center">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="11" rx="2" /><path d="M8 10.5V7a4 4 0 018 0v3.5" /></svg>
            </span>
            <h3 class="font-display text-lg font-normal text-midnight">Your data protected</h3>
            <p class="text-sm text-black leading-relaxed">Documents exchanged securely and handled under UK GDPR, with secure payment processing.</p>
          </div>
        </div>

        <div class="flex flex-wrap gap-3 pt-2">
          <NuxtLink to="/about" class="btn-primary">
            About our London team →
          </NuxtLink>
          <a :href="SITE_SETTINGS.companiesHouseUrl" target="_blank" rel="noopener noreferrer" class="btn-outline">
            Verify on Companies House ↗
          </a>
        </div>
      </div>

      <div class="lg:col-span-6">
        <img
          src="/img/photos/office-meeting.jpg"
          alt="Meeting room in a London office"
          loading="lazy"
          class="rounded-xl border border-line shadow-card w-full object-cover aspect-[4/3]"
        >
      </div>
    </div>
  </section>
</template>
