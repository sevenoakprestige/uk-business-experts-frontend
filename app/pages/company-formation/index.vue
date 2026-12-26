<script setup lang="ts">
const api = useApi()
const { jurisdictions: JURISDICTIONS } = await useSiteBootstrap()

const fallbackSubpages = [
  {
    num: '01',
    title: 'Holding Companies',
    badge: 'from £399',
    desc: 'Incorporate a UK or international parent company to hold subsidiary shares, IP, or group assets cleanly.',
    to: '/company-formation/holding-companies'
  },
  {
    num: '02',
    title: 'Overseas Subsidiaries',
    badge: '24–48h filing',
    desc: 'Expand an existing overseas parent company into the UK with corporate shareholder KYC and VAT onboarding.',
    to: '/company-formation/overseas-subsidiaries'
  },
  {
    num: '03',
    title: 'London Office & Service Address',
    badge: 'from £199/yr',
    desc: '124 City Road, London EC1V 2NX statutory office and director service address with same-day mail scanning.',
    to: '/company-formation/london-office-address'
  },
  {
    num: '04',
    title: 'Confirmation Statement (CS01)',
    badge: 'Annual filing',
    desc: 'Mandatory annual Companies House filing reviewing SIC codes, share capital, and the PSC register.',
    to: '/company-formation/confirmation-statement'
  },
  {
    num: '05',
    title: 'Limited by Guarantee (LBG)',
    badge: 'from £349',
    desc: 'UK non-profit, association, and membership company formation with tailored Articles and guarantor setup.',
    to: '/company-formation/limited-by-guarantee'
  },
  {
    num: '06',
    title: 'Limited Liability Partnership (LLP)',
    badge: 'from £349',
    desc: 'Tax-transparent UK partnership with limited liability for professional practices and joint ventures.',
    to: '/company-formation/llp'
  }
]

const { data: subpagesData } = await useAsyncData('formation-hub-subpages', () =>
  api.getFormationSubpages(fallbackSubpages)
)

const formationSubpages = computed(() => {
  const list = Array.isArray(subpagesData.value) && subpagesData.value.length
    ? subpagesData.value
    : fallbackSubpages
  return list
    .filter((s: any) => s.slug !== 'uk-resident' && s.slug !== 'non-resident')
    .map((s: any, idx: number) => ({
      num: s.num || String(idx + 1).padStart(2, '0'),
      title: s.breadcrumbLabel || s.title,
      badge: s.hoverPrice || s.badge || s.facts?.[0]?.value || 'Fixed scope',
      desc: s.hoverSummary || s.desc || s.subtitle || '',
      to: s.to || `/company-formation/${s.slug}`
    }))
})

const countryCount = computed(() => JURISDICTIONS.value.length)

useSeoMeta({
  title: 'Company Formation Services (UK & International) | UK Business Experts',
  description: () => `UK limited company formation from £299 (including £100 Companies House fee) and international incorporation across ${countryCount.value} jurisdictions with London registered office, holding structures, and banking preparation.`
})
</script>

<template>
  <div>
    <!-- Midnight Hero -->
    <section class="hero-midnight py-16 lg:py-24 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <h1 class="font-display text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            UK &amp; international company formation built around your <em class="italic text-champagne">banking and tax reality.</em>
          </h1>
          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            Register a UK limited company from £299 (£100 statutory fee included) or incorporate across {{ countryCount }} global jurisdictions with London registered office options, holding structures, and compliance-ready onboarding.
          </p>
        </div>

        <div class="lg:col-span-5 grid grid-cols-2 gap-3.5">
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-white tabular-nums">£299</p>
            <p class="mt-1 text-xs text-white">UK Ltd formation (gov. fee incl.)</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-champagne tabular-nums">24–48h</p>
            <p class="mt-1 text-xs text-white">Typical Companies House approval</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-white tabular-nums">{{ countryCount }}</p>
            <p class="mt-1 text-xs text-white">Global formation jurisdictions</p>
          </div>
          <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-4 sm:p-5">
            <p class="font-display text-3xl sm:text-4xl font-normal text-champagne tabular-nums">100%</p>
            <p class="mt-1 text-xs text-white">Remote incorporation for non-residents</p>
          </div>
        </div>
      </div>
    </section>

    <!-- UK Resident vs Non-Resident Selector -->
    <section class="py-10 bg-surface border-b border-line">
      <div class="container-site grid grid-cols-1 md:grid-cols-2 gap-6">
        <NuxtLink
          to="/company-formation/uk-resident"
          class="group rounded-2xl border border-line bg-white p-6 sm:p-7 shadow-sm hover:border-ultramarine hover:shadow-card transition-all flex flex-col justify-between gap-4"
        >
          <div class="space-y-2">
            <span class="inline-block rounded-full bg-ultramarine-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-ultramarine">
              Living in the UK
            </span>
            <h2 class="font-display text-2xl sm:text-3xl font-normal text-midnight group-hover:text-ultramarine transition-colors">
              UK Company Formation for UK Residents
            </h2>
            <p class="text-sm text-black leading-relaxed">
              Protect your home address with our London EC1V Registered Office &amp; Director Service Address, fast 24–48h filing, and UK bank &amp; VAT/PAYE readiness.
            </p>
          </div>
          <span class="text-xs font-bold text-ultramarine">Explore UK Resident page →</span>
        </NuxtLink>

        <NuxtLink
          to="/company-formation/non-resident"
          class="group rounded-2xl border border-midnight bg-midnight p-6 sm:p-7 shadow-card hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-4 text-white"
        >
          <div class="space-y-2">
            <span class="inline-block rounded-full bg-champagne px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-midnight">
              Living outside the UK
            </span>
            <h2 class="font-display text-2xl sm:text-3xl font-normal text-white group-hover:text-champagne transition-colors">
              UK Company Formation for Non-Residents
            </h2>
            <p class="text-sm text-white leading-relaxed">
              Form a UK Ltd 100% remotely from anywhere in the world — £100 government fee, London EC1V office, ACSP ID verification, and EMI banking prep.
            </p>
          </div>
          <span class="text-xs font-bold text-champagne">Explore Non-Resident page →</span>
        </NuxtLink>
      </div>
    </section>

    <HomeUkPackages />
    <FormationUkOrderBuilder track="non-resident" section-id="uk-order-builder" />

    <!-- Structures & Statutory Add-On Sub-Pages -->
    <section class="section-spacious bg-surface border-t border-line">
      <div class="container-site">
        <div class="max-w-2xl mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Formation structures &amp; statutory add-ons
          </h2>
          <p class="mt-3 text-base text-black leading-relaxed">
            Explore dedicated guides for holding structures, overseas subsidiaries, London EC1V registered office services, and annual Companies House filings.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <NuxtLink
            v-for="item in formationSubpages"
            :key="item.to"
            :to="item.to"
            class="group rounded-2xl bg-white border border-line p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:border-ultramarine hover:shadow-card"
          >
            <div>
              <div class="flex items-center justify-between gap-3 mb-4">
                <span class="inline-flex w-9 h-9 rounded-lg bg-midnight text-champagne font-sans text-xs font-bold items-center justify-center">
                  {{ item.num }}
                </span>
                <span class="rounded-full bg-ultramarine-soft px-3 py-1 text-xs font-bold text-ultramarine">
                  {{ item.badge }}
                </span>
              </div>
              <h3 class="font-display text-xl font-normal text-midnight group-hover:text-ultramarine transition-colors">
                {{ item.title }}
              </h3>
              <p class="mt-2.5 text-sm text-black leading-relaxed">
                {{ item.desc }}
              </p>
            </div>
            <div class="mt-6 pt-4 border-t border-line flex items-center justify-between text-sm font-semibold text-ultramarine">
              <span>Explore guide</span>
              <span class="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <HomeLondonAddressBand />
    <HomeCountryCards />
  </div>
</template>
