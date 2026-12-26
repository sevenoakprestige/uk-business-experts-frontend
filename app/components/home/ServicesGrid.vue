<script setup lang="ts">
const { services: bootstrapServices } = await useSiteBootstrap()

const fallbackServices = [
  {
    title: 'Business banking',
    desc: 'Eligibility review and application preparation.',
    to: '/bank-account-assistance',
    icon: 'bank'
  },
  {
    title: 'Accounting & tax',
    desc: 'Annual accounts and corporate tax returns.',
    to: '/tax-accounting-compliance',
    icon: 'tax'
  },
  {
    title: 'Bookkeeping',
    desc: 'Monthly records and reconciliations.',
    to: '/bookkeeping',
    icon: 'book'
  },
  {
    title: 'VAT & compliance',
    desc: 'Registration, returns and statutory filings.',
    to: '/vat-compliance',
    icon: 'shield'
  },
  {
    title: 'Corporate services',
    desc: 'Registered office and company administration.',
    to: '/corporate-services',
    icon: 'building'
  },
  {
    title: 'Commodity codes',
    desc: 'UK import and export product classification.',
    to: '/commodity-code-classification',
    icon: 'tag'
  }
]

function normalizeIcon(icon?: string | null, slug?: string): string {
  if (icon === 'landmark' || icon === 'bank') return 'bank'
  if (icon === 'calculator' || icon === 'tax') return 'tax'
  if (icon === 'book-open' || icon === 'book' || icon === 'receipt') return 'book'
  if (icon === 'shield-check' || icon === 'shield') return 'shield'
  if (icon === 'building-2' || icon === 'building') return 'building'
  if (slug === 'bank-account-assistance') return 'bank'
  if (slug === 'tax-accounting-compliance') return 'tax'
  if (slug === 'bookkeeping') return 'book'
  if (slug === 'vat-compliance') return 'shield'
  if (slug === 'corporate-services') return 'building'
  return 'tag'
}

const coreServices = computed(() => {
  const list = Array.isArray(bootstrapServices.value) && bootstrapServices.value.length
    ? bootstrapServices.value.filter((s: any) => s.slug !== 'advisory' && s.slug !== 'company-formation')
    : []
  if (!list.length) return fallbackServices
  return list.map((s: any) => ({
    title: s.title,
    desc: s.shortDesc || s.short_desc || '',
    to: s.to || `/${s.slug}`,
    icon: normalizeIcon(s.icon, s.slug)
  }))
})
</script>

<template>
  <section id="services" class="section-spacious bg-surface border-t border-line">
    <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
      <!-- Left: Photo & Core Services Summary -->
      <div class="lg:col-span-5 space-y-6">
        <img
          src="/img/photos/office-team.jpg"
          alt="Advisers reviewing a client file together"
          loading="lazy"
          class="rounded-2xl border border-line shadow-card w-full object-cover aspect-[3/2]"
        >
        <div class="hero-midnight rounded-2xl border border-white/10 shadow-card p-6 space-y-3">
          <p class="font-display text-xl font-normal text-white">
            Everything your business needs. One partner.
          </p>
          <p class="text-xs sm:text-sm text-white leading-relaxed">
            Start with one service or combine them. Every engagement begins with a written scope.
          </p>
          <div class="pt-1 flex flex-wrap gap-3">
            <NuxtLink to="/advisory" class="btn-champagne !py-2.5 !px-4 !text-xs">
              Explore all advisory →
            </NuxtLink>
            <NuxtLink to="/pricing" class="inline-flex items-center text-xs font-semibold text-white underline underline-offset-4 hover:text-champagne transition-colors">
              View pricing
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Right: Clickable Core Services Grid -->
      <div class="lg:col-span-7 space-y-6">
        <div>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Everything your company needs to <em class="italic text-ultramarine">start trading</em>
          </h2>
          <p class="mt-3 text-base text-black leading-relaxed">
            Registering the company is only the first step. We also handle the compliance, banking, and accounting jobs that follow.
          </p>
        </div>

        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <li v-for="svc in coreServices" :key="svc.to">
            <NuxtLink
              :to="svc.to"
              class="group h-full flex items-start gap-3.5 rounded-xl border border-line bg-white p-4 hover:border-ultramarine hover:shadow-card transition-all"
            >
              <span class="w-9 h-9 rounded-lg bg-ultramarine-soft text-ultramarine flex items-center justify-center shrink-0 group-hover:bg-ultramarine group-hover:text-white transition-colors">
                <svg v-if="svc.icon === 'bank'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <svg v-else-if="svc.icon === 'tax'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <svg v-else-if="svc.icon === 'book'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <svg v-else-if="svc.icon === 'shield'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <svg v-else-if="svc.icon === 'building'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <div class="min-w-0">
                <h3 class="font-display text-sm font-normal text-midnight group-hover:text-ultramarine transition-colors">
                  {{ svc.title }}
                </h3>
                <p class="text-xs text-black mt-1 leading-relaxed">{{ svc.desc }}</p>
              </div>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
