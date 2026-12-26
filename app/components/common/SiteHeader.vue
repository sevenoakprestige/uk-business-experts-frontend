<script setup lang="ts">
import type { QuickInfoItem } from '~/components/common/QuickInfoModal.vue'

const { settings: SITE_SETTINGS, jurisdictions: JURISDICTIONS, services: ADVISORY_SERVICES, formationSubpages: FORMATION_SUBPAGES, headerQuickInfos } = await useSiteBootstrap()

const fallbackAdditionalServices = [
  {
    slug: 'london-registered-office-address',
    title: 'London Registered Office Address',
    shortDesc: '124 City Road, London EC1V 2NX statutory office with same-day mail scan',
    to: '/london-registered-office-address',
    badge: '£59 / yr'
  },
  {
    slug: 'director-service-address',
    title: 'Director Service Address',
    shortDesc: 'Keep your residential address off the public Companies House register',
    to: '/director-service-address',
    badge: '£35 / yr'
  },
  {
    slug: 'confirmation-statement-filing',
    title: 'Confirmation Statement Filing',
    shortDesc: 'Annual Companies House CS01 review & electronic filing',
    to: '/confirmation-statement-filing',
    badge: '£89 + £50 CH fee'
  },
  {
    slug: 'nominee-director-services',
    title: 'Nominee Directors',
    shortDesc: 'Local & resident director coordination across 11 jurisdictions',
    to: '/nominee-director-services',
    badge: 'Written Quote'
  },
  {
    slug: 'commodity-code-classification',
    title: 'Commodity Codes HS',
    shortDesc: '10-digit UK Trade Tariff & 8-digit export HS code classification',
    to: '/commodity-code-classification',
    badge: 'From £149'
  }
]

const additionalServicesList = computed(() => {
  const fromApi = (ADVISORY_SERVICES.value ?? []).filter((s: any) => s.serviceType === 'additional_service')
  return fromApi.length ? fromApi : fallbackAdditionalServices
})
const additionalLeft = computed(() => additionalServicesList.value.slice(0, Math.ceil(additionalServicesList.value.length / 2)))
const additionalRight = computed(() => additionalServicesList.value.slice(Math.ceil(additionalServicesList.value.length / 2)))

const additionalSlugs = new Set([
  'london-registered-office-address',
  'director-service-address',
  'confirmation-statement-filing',
  'nominee-director-services',
  'commodity-code-classification'
])

const advisoryList = computed(() =>
  (ADVISORY_SERVICES.value ?? []).filter(
    (s: any) => s.slug !== 'advisory' && s.slug !== 'company-formation' && s.serviceType !== 'additional_service' && !additionalSlugs.has(s.slug)
  )
)
const advisoryLeft = computed(() => advisoryList.value.slice(0, Math.ceil(advisoryList.value.length / 2)))
const advisoryRight = computed(() => advisoryList.value.slice(Math.ceil(advisoryList.value.length / 2)))

const route = useRoute()
type MenuKey = 'formation' | 'additional' | 'countries' | 'advisory' | 'resources' | 'helpline'
type MobileSectionKey = 'formation' | 'additional' | 'countries' | 'advisory' | 'resources'
const openMenu = ref<MenuKey | null>(null)
const mobileOpen = ref(false)
const mobileSection = ref<MobileSectionKey | null>(null)
const headerRef = ref<HTMLElement | null>(null)
type FormationInfoKey = 'holding' | 'subsidiary' | 'serviceAddress' | 'confirmationStatement'
const hoveredInfoKey = ref<FormationInfoKey | null>(null)
let closeTimer: ReturnType<typeof setTimeout> | null = null

const quickInfoCatalog: Record<FormationInfoKey, QuickInfoItem> = {
  holding: {
    eyebrow: 'Structuring Option',
    title: 'UK & International Holding Companies',
    price: 'Custom written scope · from £399',
    summary: 'Incorporate a parent holding company in the UK, UAE, Singapore, or Malta to own subsidiaries, IP, or shareholdings cleanly.',
    bullets: [
      'Shareholder & group structure setup with bespoke Articles if needed',
      'UK substantial shareholding exemption & dividend treaty guidance',
      'London registered office & statutory register maintenance'
    ],
    ctaLabel: 'Explore holding companies',
    ctaTo: '/company-formation/holding-companies'
  },
  subsidiary: {
    eyebrow: 'Market Expansion',
    title: 'Subsidiaries of Overseas Companies',
    price: '24–48 hour UK filing · from £399',
    summary: 'Expand an existing overseas parent company into the UK, US, or EU with a wholly-owned limited subsidiary.',
    bullets: [
      'Corporate shareholder KYC & parent registry verification',
      'UK registered office at 124 City Road, London EC1V 2NX',
      'VAT, EORI & UK payroll/accounting onboarding'
    ],
    ctaLabel: 'Explore overseas subsidiaries',
    ctaTo: '/company-formation/overseas-subsidiaries'
  },
  serviceAddress: {
    eyebrow: 'Privacy & Compliance',
    title: 'London Registered Office & Service Address',
    price: 'From £199/yr · Included in Launch+',
    summary: 'Protect your personal residential address from the public Companies House register while receiving statutory mail in central London.',
    bullets: [
      '124 City Road, London EC1V 2NX statutory address',
      'Director service address keeps home address private',
      'Same-day PDF scan & email forwarding of HMRC/Companies House mail'
    ],
    ctaLabel: 'Explore London office & address',
    ctaTo: '/company-formation/london-office-address'
  },
  confirmationStatement: {
    eyebrow: 'Statutory Filing',
    title: 'Annual Confirmation Statement (CS01)',
    price: '£89 + £34 fee · Prep in Executive+',
    summary: 'Every UK Limited Company must file a Confirmation Statement at least once every 12 months to confirm directors, shareholders, and PSCs.',
    bullets: [
      'Review of SIC codes, share capital & PSC register',
      'Electronic Companies House filing & statutory fee handling',
      'Avoids late-filing penalties and company strike-off risk'
    ],
    ctaLabel: 'Explore Confirmation Statement',
    ctaTo: '/company-formation/confirmation-statement'
  }
}

const hoverSlugMap: Record<FormationInfoKey, string> = {
  holding: 'holding-companies',
  subsidiary: 'overseas-subsidiaries',
  serviceAddress: 'london-office-address',
  confirmationStatement: 'confirmation-statement'
}

const activeHoverInfo = computed(() => {
  if (!hoveredInfoKey.value) return null
  const fallback = quickInfoCatalog[hoveredInfoKey.value]
  const slug = hoverSlugMap[hoveredInfoKey.value]
  const live = (FORMATION_SUBPAGES.value ?? []).find((s: any) => s.slug === slug)
  if (live) {
    return {
      eyebrow: live.hoverEyebrow || fallback.eyebrow,
      title: live.title || fallback.title,
      price: live.hoverPrice || fallback.price,
      summary: live.hoverSummary || live.subtitle || fallback.summary,
      bullets: Array.isArray(live.hoverBullets) && live.hoverBullets.length ? live.hoverBullets : fallback.bullets,
      ctaLabel: fallback.ctaLabel,
      ctaTo: `/company-formation/${live.slug}`
    }
  }
  return headerQuickInfos.value?.[hoveredInfoKey.value] ?? fallback
})

const europeCountries = computed(() => JURISDICTIONS.value.filter(j => j.region === 'Europe'))
const globalCountries = computed(() => JURISDICTIONS.value.filter(j => j.region !== 'Europe'))

function cancelCloseMenu() {
  if (closeTimer) {
    clearTimeout(closeTimer)
    closeTimer = null
  }
}

function openMegaMenu(name: MenuKey) {
  cancelCloseMenu()
  if (openMenu.value !== name) hoveredInfoKey.value = null
  openMenu.value = name
}

function scheduleCloseMenu() {
  cancelCloseMenu()
  closeTimer = setTimeout(() => {
    openMenu.value = null
    hoveredInfoKey.value = null
  }, 150)
}

function toggleMenu(name: MenuKey) {
  cancelCloseMenu()
  hoveredInfoKey.value = null
  openMenu.value = openMenu.value === name ? null : name
}

function toggleMobileSection(name: MobileSectionKey) {
  mobileSection.value = mobileSection.value === name ? null : name
}

function closeAll() {
  cancelCloseMenu()
  openMenu.value = null
  hoveredInfoKey.value = null
  mobileOpen.value = false
  mobileSection.value = null
}

watch(() => route.fullPath, closeAll)

onMounted(() => {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') closeAll()
  }
  const onClickOutside = (e: MouseEvent) => {
    if (headerRef.value && !headerRef.value.contains(e.target as Node)) {
      openMenu.value = null
    }
  }
  window.addEventListener('keydown', onKeyDown)
  document.addEventListener('click', onClickOutside)
  onUnmounted(() => {
    cancelCloseMenu()
    window.removeEventListener('keydown', onKeyDown)
    document.removeEventListener('click', onClickOutside)
  })
})
</script>

<template>
  <header ref="headerRef" class="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-line/90 shadow-[0_1px_12px_rgba(10,34,64,0.04)]">
    <div class="container-nav flex items-center justify-between h-[74px] gap-2 xl:gap-4">
      <CommonPortalLogo />

      <!-- Desktop Navigation (single-line, 7 items) -->
      <nav aria-label="Main navigation" class="hidden lg:flex items-center gap-0.5 xl:gap-1">
        <NuxtLink
          to="/"
          class="inline-flex items-center px-2 xl:px-2.5 py-2 rounded-lg text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-colors shrink-0"
          :class="route.path === '/' ? 'bg-ultramarine-soft/80 text-ultramarine font-semibold' : 'text-midnight hover:bg-white hover:text-ultramarine'"
        >
          Home
        </NuxtLink>

        <!-- Company Formation MegaMenu -->
        <div
          class="relative shrink-0"
          @pointerenter="openMegaMenu('formation')"
          @pointerleave="scheduleCloseMenu()"
        >
          <NuxtLink
            to="/company-formation"
            class="inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-colors"
            :class="openMenu === 'formation' ? 'bg-ultramarine-soft/80 text-ultramarine font-semibold' : 'text-midnight hover:bg-white hover:text-ultramarine'"
            :aria-expanded="openMenu === 'formation'"
            aria-controls="mega-formation"
            @click="openMenu = null"
          >
            Company Formation
            <svg class="w-3.5 h-3.5 shrink-0 transition-transform" :class="{ 'rotate-180': openMenu === 'formation' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </NuxtLink>
        </div>

        <!-- Additional Services MegaMenu -->
        <div
          class="relative shrink-0"
          @pointerenter="openMegaMenu('additional')"
          @pointerleave="scheduleCloseMenu()"
        >
          <button
            type="button"
            class="inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-colors"
            :class="openMenu === 'additional' || additionalServicesList.some((s: any) => route.path === (s.to || `/${s.slug}`))
              ? 'bg-ultramarine-soft/80 text-ultramarine font-semibold'
              : 'text-midnight hover:bg-white hover:text-ultramarine'"
            :aria-expanded="openMenu === 'additional'"
            aria-controls="mega-additional"
            @click="toggleMenu('additional')"
          >
            Additional Services
            <svg class="w-3.5 h-3.5 shrink-0 transition-transform" :class="{ 'rotate-180': openMenu === 'additional' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>

        <!-- Countries MegaMenu -->
        <div
          class="relative shrink-0"
          @pointerenter="openMegaMenu('countries')"
          @pointerleave="scheduleCloseMenu()"
        >
          <NuxtLink
            to="/jurisdictions"
            class="inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-colors"
            :class="openMenu === 'countries' ? 'bg-ultramarine-soft/80 text-ultramarine font-semibold' : 'text-midnight hover:bg-white hover:text-ultramarine'"
            :aria-expanded="openMenu === 'countries'"
            aria-controls="mega-countries"
            @click="openMenu = null"
          >
            Countries
            <svg class="w-3.5 h-3.5 shrink-0 transition-transform" :class="{ 'rotate-180': openMenu === 'countries' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </NuxtLink>
        </div>

        <!-- Advisory MegaMenu -->
        <div
          class="relative shrink-0"
          @pointerenter="openMegaMenu('advisory')"
          @pointerleave="scheduleCloseMenu()"
        >
          <NuxtLink
            to="/advisory"
            class="inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-colors"
            :class="openMenu === 'advisory' ? 'bg-ultramarine-soft/80 text-ultramarine font-semibold' : 'text-midnight hover:bg-white hover:text-ultramarine'"
            :aria-expanded="openMenu === 'advisory'"
            aria-controls="mega-advisory"
            @click="openMenu = null"
          >
            Advisory
            <svg class="w-3.5 h-3.5 shrink-0 transition-transform" :class="{ 'rotate-180': openMenu === 'advisory' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </NuxtLink>
        </div>

        <!-- Resources Dropdown (Pricing, Blog, About, FAQ) -->
        <div
          class="relative shrink-0"
          @pointerenter="openMegaMenu('resources')"
          @pointerleave="scheduleCloseMenu()"
        >
          <button
            type="button"
            class="inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg text-[13px] xl:text-[14px] font-medium whitespace-nowrap transition-colors"
            :class="openMenu === 'resources' || ['/pricing', '/blog', '/about', '/faq'].some(p => route.path.startsWith(p))
              ? 'bg-ultramarine-soft/80 text-ultramarine font-semibold'
              : 'text-midnight hover:bg-white hover:text-ultramarine'"
            :aria-expanded="openMenu === 'resources'"
            aria-controls="mega-resources"
            @click="toggleMenu('resources')"
          >
            Resources
            <svg class="w-3.5 h-3.5 shrink-0 transition-transform" :class="{ 'rotate-180': openMenu === 'resources' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>

          <div
            v-if="openMenu === 'resources'"
            id="mega-resources"
            class="absolute right-0 top-full pt-2 w-64 z-50"
          >
            <div class="rounded-2xl bg-white border border-line shadow-elevated p-2 space-y-0.5">
              <NuxtLink
                to="/pricing"
                class="block rounded-xl px-3.5 py-2.5 hover:bg-surface transition-colors"
                @click="closeAll"
              >
                <span class="block text-sm font-semibold text-midnight">Pricing</span>
                <span class="block text-xs text-muted">Formation &amp; accounting fees</span>
              </NuxtLink>
              <NuxtLink
                to="/blog"
                class="block rounded-xl px-3.5 py-2.5 hover:bg-surface transition-colors"
                @click="closeAll"
              >
                <span class="block text-sm font-semibold text-midnight">Blog</span>
                <span class="block text-xs text-muted">Insights &amp; cross-border guides</span>
              </NuxtLink>
              <NuxtLink
                to="/about"
                class="block rounded-xl px-3.5 py-2.5 hover:bg-surface transition-colors"
                @click="closeAll"
              >
                <span class="block text-sm font-semibold text-midnight">About</span>
                <span class="block text-xs text-muted">Our London advisory team</span>
              </NuxtLink>
              <NuxtLink
                to="/faq"
                class="block rounded-xl px-3.5 py-2.5 hover:bg-surface transition-colors"
                @click="closeAll"
              >
                <span class="block text-sm font-semibold text-midnight">FAQ</span>
                <span class="block text-xs text-muted">Common questions answered</span>
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- Helpline Dropdown -->
        <div
          class="relative shrink-0"
          @pointerenter="openMegaMenu('helpline')"
          @pointerleave="scheduleCloseMenu()"
        >
          <button
            type="button"
            class="inline-flex items-center gap-1 px-2 xl:px-2.5 py-2 rounded-lg text-[13px] xl:text-[14px] font-semibold whitespace-nowrap transition-colors"
            :class="openMenu === 'helpline' ? 'bg-ultramarine-soft/80 text-ultramarine' : 'text-midnight hover:bg-white hover:text-ultramarine'"
            :aria-expanded="openMenu === 'helpline'"
            aria-controls="mega-helpline"
            @click="toggleMenu('helpline')"
          >
            Helpline
          </button>

          <div
            v-if="openMenu === 'helpline'"
            id="mega-helpline"
            class="absolute right-0 top-full pt-2 w-72 z-50"
          >
            <div class="rounded-2xl bg-white border border-line shadow-elevated p-3 space-y-2">
              <p class="px-2 text-[11px] font-semibold uppercase tracking-wider text-ultramarine">London Advisory Helpline</p>
              <a
                :href="SITE_SETTINGS.telephoneHref"
                class="flex items-center justify-between rounded-xl px-3 py-2.5 bg-surface hover:bg-ultramarine-soft/60 transition-colors"
                @click="closeAll"
              >
                <span>
                  <span class="block text-sm font-semibold text-midnight">Call London Desk</span>
                  <span class="block text-xs text-muted">{{ SITE_SETTINGS.hours }}</span>
                </span>
                <span class="text-xs font-bold text-ultramarine tabular-nums">{{ SITE_SETTINGS.telephone }}</span>
              </a>
              <a
                :href="SITE_SETTINGS.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-surface transition-colors"
                @click="closeAll"
              >
                <span class="text-sm font-semibold text-midnight">WhatsApp Adviser</span>
                <span class="text-xs font-semibold text-ok">Chat →</span>
              </a>
              <NuxtLink
                to="/contact"
                class="block rounded-xl px-3 py-2 text-xs font-semibold text-ultramarine hover:bg-surface transition-colors"
                @click="closeAll"
              >
                Request written quote / callback →
              </NuxtLink>
            </div>
          </div>
        </div>
      </nav>

      <!-- Desktop CTA -->
      <div class="hidden lg:flex items-center shrink-0">
        <NuxtLink to="/contact" class="btn-primary !py-2 !px-4 xl:!px-5 !text-[13px] xl:!text-sm whitespace-nowrap">
          Free consultation →
        </NuxtLink>
      </div>

      <!-- Mobile CTA + Menu Toggle -->
      <div class="lg:hidden flex items-center gap-2 shrink-0">
        <NuxtLink to="/contact" class="btn-primary !px-3 !py-2 !text-xs whitespace-nowrap">
          Consult →
        </NuxtLink>
        <button
          type="button"
          class="inline-flex items-center justify-center w-11 h-11 rounded-md border-[1.5px] border-midnight bg-white text-midnight hover:border-ultramarine hover:bg-ultramarine hover:text-white transition-colors"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" stroke-linecap="round" />
          </svg>
          <svg v-else class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6l-12 12" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <!-- MegaMenu: Company Formation -->
    <div
      v-if="openMenu === 'formation'"
      id="mega-formation"
      class="hidden lg:block absolute left-0 right-0 bg-canvas border-b border-line shadow-elevated"
      @pointerenter="cancelCloseMenu()"
      @pointerleave="scheduleCloseMenu()"
    >
      <div class="h-0.5 bg-gradient-to-r from-ultramarine via-champagne to-ultramarine opacity-80" aria-hidden="true" />
      <div class="container-nav py-8 grid grid-cols-4 gap-8">
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3 pb-2 border-b border-line/80">UK Limited Company</p>
          <ul class="space-y-2" @pointerenter="hoveredInfoKey = null">
            <li>
              <NuxtLink to="/company-formation#uk-packages" class="flex items-center justify-between p-2.5 rounded-xl bg-white border border-line/80 hover:border-ultramarine hover:shadow-sm transition-all" @click="openMenu = null">
                <span>
                  <b class="block text-sm font-semibold text-midnight">Launch</b>
                  <small class="text-xs text-black">Formation + London addresses (£100 fee incl.)</small>
                </span>
                <em class="not-italic text-sm font-bold text-ultramarine tabular-nums">£299</em>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/company-formation#uk-packages" class="flex items-center justify-between p-2.5 rounded-xl bg-white border border-ultramarine/40 hover:border-ultramarine hover:shadow-sm transition-all" @click="openMenu = null">
                <span>
                  <span class="inline-flex items-center gap-1.5">
                    <b class="block text-sm font-semibold text-midnight">Complete</b>
                    <span class="rounded-full bg-gradient-to-r from-ultramarine to-[#2F54EB] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">Popular</span>
                  </span>
                  <small class="text-xs text-black">Director ID check &amp; banking readiness</small>
                </span>
                <em class="not-italic text-sm font-bold text-ultramarine tabular-nums">£399</em>
              </NuxtLink>
            </li>
            <li>
              <NuxtLink to="/company-formation#uk-packages" class="flex items-center justify-between p-2.5 rounded-xl bg-white border border-line/80 hover:border-ultramarine hover:shadow-sm transition-all" @click="openMenu = null">
                <span>
                  <b class="block text-sm font-semibold text-midnight">Executive</b>
                  <small class="text-xs text-black">Adviser call, VAT, EORI &amp; CS01 prep</small>
                </span>
                <em class="not-italic text-sm font-bold text-ultramarine tabular-nums">£699</em>
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3">Formation For</p>
          <ul class="space-y-1.5 text-sm text-black">
            <li @pointerenter="hoveredInfoKey = null">
              <NuxtLink to="/company-formation/uk-resident" class="block px-2 py-1.5 rounded-md hover:bg-surface hover:text-ultramarine transition-colors" @click="openMenu = null">
                UK Residents
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = null">
              <NuxtLink to="/company-formation/non-resident" class="block px-2 py-1.5 rounded-md hover:bg-surface hover:text-ultramarine transition-colors" @click="openMenu = null">
                Non-Residents (International)
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = 'holding'">
              <NuxtLink
                to="/company-formation/holding-companies"
                class="w-full px-2 py-1.5 rounded-md transition-colors flex items-center justify-between"
                :class="hoveredInfoKey === 'holding' ? 'bg-surface text-ultramarine font-medium' : 'hover:bg-surface hover:text-ultramarine'"
                @focus="hoveredInfoKey = 'holding'"
                @click="openMenu = null"
              >
                <span>Holding companies</span>
                <span class="text-[11px]" :class="hoveredInfoKey === 'holding' ? 'text-ultramarine font-semibold' : 'text-black'">Info ›</span>
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = 'subsidiary'">
              <NuxtLink
                to="/company-formation/overseas-subsidiaries"
                class="w-full px-2 py-1.5 rounded-md transition-colors flex items-center justify-between"
                :class="hoveredInfoKey === 'subsidiary' ? 'bg-surface text-ultramarine font-medium' : 'hover:bg-surface hover:text-ultramarine'"
                @focus="hoveredInfoKey = 'subsidiary'"
                @click="openMenu = null"
              >
                <span>Overseas subsidiaries</span>
                <span class="text-[11px]" :class="hoveredInfoKey === 'subsidiary' ? 'text-ultramarine font-semibold' : 'text-black'">Info ›</span>
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = null">
              <NuxtLink to="/company-formation/limited-by-guarantee" class="block px-2 py-1.5 rounded-md hover:bg-surface hover:text-ultramarine transition-colors" @click="openMenu = null">
                Limited by Guarantee (LBG)
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = null">
              <NuxtLink to="/company-formation/llp" class="block px-2 py-1.5 rounded-md hover:bg-surface hover:text-ultramarine transition-colors" @click="openMenu = null">
                Limited Liability Partnership (LLP)
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = null">
              <NuxtLink to="/jurisdictions" class="block px-2 py-1.5 rounded-md font-semibold text-ultramarine hover:bg-surface transition-colors" @click="openMenu = null">
                All {{ JURISDICTIONS.length }} Jurisdictions →
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div>
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3">Advisory &amp; Add-ons</p>
          <ul class="space-y-1.5 text-sm text-black">
            <li @pointerenter="hoveredInfoKey = 'serviceAddress'">
              <NuxtLink
                to="/company-formation/london-office-address"
                class="w-full px-2 py-1.5 rounded-md transition-colors flex items-center justify-between"
                :class="hoveredInfoKey === 'serviceAddress' ? 'bg-surface text-ultramarine font-medium' : 'hover:bg-surface hover:text-ultramarine'"
                @focus="hoveredInfoKey = 'serviceAddress'"
                @click="openMenu = null"
              >
                <span>London Office &amp; Service Address</span>
                <span class="text-[11px]" :class="hoveredInfoKey === 'serviceAddress' ? 'text-ultramarine font-semibold' : 'text-black'">Info ›</span>
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = null">
              <NuxtLink to="/bank-account-assistance" class="block px-2 py-1.5 rounded-md hover:bg-surface hover:text-ultramarine transition-colors" @click="openMenu = null">
                Bank Account Preparation
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = null">
              <NuxtLink to="/tax-accounting-compliance" class="block px-2 py-1.5 rounded-md hover:bg-surface hover:text-ultramarine transition-colors" @click="openMenu = null">
                UK Accounting &amp; VAT
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = 'confirmationStatement'">
              <NuxtLink
                to="/company-formation/confirmation-statement"
                class="w-full px-2 py-1.5 rounded-md transition-colors flex items-center justify-between"
                :class="hoveredInfoKey === 'confirmationStatement' ? 'bg-surface text-ultramarine font-medium' : 'hover:bg-surface hover:text-ultramarine'"
                @focus="hoveredInfoKey = 'confirmationStatement'"
                @click="openMenu = null"
              >
                <span>Confirmation Statement (CS01)</span>
                <span class="text-[11px]" :class="hoveredInfoKey === 'confirmationStatement' ? 'text-ultramarine font-semibold' : 'text-black'">Info ›</span>
              </NuxtLink>
            </li>
            <li @pointerenter="hoveredInfoKey = null">
              <NuxtLink to="/commodity-code-classification" class="block px-2 py-1.5 rounded-md hover:bg-surface hover:text-ultramarine transition-colors" @click="openMenu = null">
                Commodity Code Classification
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Hover Sub-Menu Info Card (or Default Consultation Card) -->
        <div
          v-if="activeHoverInfo"
          class="hero-midnight rounded-xl border border-white/10 shadow-card p-5 flex flex-col justify-between transition-all"
        >
          <div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-semibold uppercase tracking-widest text-champagne">{{ activeHoverInfo.eyebrow }}</span>
              <span v-if="activeHoverInfo.price" class="text-[11px] font-semibold text-white tabular-nums">{{ activeHoverInfo.price }}</span>
            </div>
            <p class="mt-2 font-display text-xl font-normal leading-snug text-white">{{ activeHoverInfo.title }}</p>
            <p class="mt-2 text-xs text-white leading-relaxed">{{ activeHoverInfo.summary }}</p>
            <ul class="mt-3 space-y-1.5 text-xs text-white">
              <li v-for="b in activeHoverInfo.bullets" :key="b" class="flex items-start gap-2">
                <span class="text-champagne font-bold shrink-0">✓</span>
                <span>{{ b }}</span>
              </li>
            </ul>
          </div>
          <NuxtLink
            :to="activeHoverInfo.ctaTo"
            class="mt-4 pt-3 border-t border-white/10 inline-flex items-center justify-between text-xs font-semibold text-champagne hover:text-white transition-colors"
            @click="openMenu = null"
          >
            <span>{{ activeHoverInfo.ctaLabel }}</span>
            <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>

        <NuxtLink
          v-else
          to="/contact"
          class="group hero-midnight rounded-xl border border-white/10 shadow-card p-5 flex flex-col justify-between"
          @click="openMenu = null"
        >
          <div>
            <span class="text-[11px] font-semibold uppercase tracking-widest text-champagne">Written Scope First</span>
            <p class="mt-2 font-display text-xl font-normal leading-snug text-white">Not sure which structure fits?</p>
            <p class="mt-2 text-xs text-white leading-relaxed">Speak with a London adviser and get a clear written quote before you pay.</p>
          </div>
          <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-champagne group-hover:translate-x-1 transition-transform">
            Book free consultation →
          </span>
        </NuxtLink>
      </div>
    </div>

    <!-- MegaMenu: Additional Services -->
    <div
      v-if="openMenu === 'additional'"
      id="mega-additional"
      class="hidden lg:block absolute left-0 right-0 bg-canvas border-b border-line shadow-elevated"
      @pointerenter="cancelCloseMenu()"
      @pointerleave="scheduleCloseMenu()"
    >
      <div class="h-0.5 bg-gradient-to-r from-ultramarine via-champagne to-ultramarine opacity-80" aria-hidden="true" />
      <div class="container-nav py-8 grid grid-cols-12 gap-8">
        <div class="col-span-4">
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3">Address &amp; Statutory Filings</p>
          <ul class="space-y-1">
            <li v-for="svc in additionalLeft" :key="svc.slug || svc.to">
              <NuxtLink
                :to="svc.to || `/${svc.slug}`"
                class="group flex items-baseline justify-between gap-4 p-2.5 rounded-md hover:bg-surface transition-colors"
                @click="openMenu = null"
              >
                <span>
                  <b class="block text-sm font-semibold text-midnight group-hover:text-ultramarine transition-colors">{{ svc.title }}</b>
                  <small class="block text-xs text-black mt-0.5 line-clamp-1">{{ svc.shortDesc }}</small>
                </span>
                <em class="not-italic text-xs font-semibold text-ultramarine whitespace-nowrap tabular-nums">{{ svc.badge || 'Fixed Scope' }}</em>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="col-span-4">
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3">Governance &amp; Trade</p>
          <ul class="space-y-1">
            <li v-for="svc in additionalRight" :key="svc.slug || svc.to">
              <NuxtLink
                :to="svc.to || `/${svc.slug}`"
                class="group flex items-baseline justify-between gap-4 p-2.5 rounded-md hover:bg-surface transition-colors"
                @click="openMenu = null"
              >
                <span>
                  <b class="block text-sm font-semibold text-midnight group-hover:text-ultramarine transition-colors">{{ svc.title }}</b>
                  <small class="block text-xs text-black mt-0.5 line-clamp-1">{{ svc.shortDesc }}</small>
                </span>
                <em class="not-italic text-xs font-semibold text-ultramarine whitespace-nowrap tabular-nums">{{ svc.badge || 'Fixed Scope' }}</em>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="col-span-4 hero-midnight rounded-xl border border-white/10 shadow-card p-6 flex flex-col justify-between">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-widest text-champagne">Standalone Add-Ons</p>
            <p class="mt-2 font-display text-xl font-normal leading-snug text-white">
              Need a single UK statutory or trade service?
            </p>
            <p class="mt-2 text-xs text-white leading-relaxed">
              Order a London EC1V address, CS01 confirmation statement, nominee director, or HS commodity code classification — even if your company was formed elsewhere.
            </p>
          </div>
          <div class="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <NuxtLink
              to="/pricing"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-champagne hover:text-white transition-colors"
              @click="openMenu = null"
            >
              View all pricing →
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="text-xs font-medium text-white hover:text-white underline underline-offset-4 transition-colors"
              @click="openMenu = null"
            >
              Book consultation
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- MegaMenu: Countries -->
    <div
      v-if="openMenu === 'countries'"
      id="mega-countries"
      class="hidden lg:block absolute left-0 right-0 bg-canvas border-b border-line shadow-elevated"
      @pointerenter="cancelCloseMenu()"
      @pointerleave="scheduleCloseMenu()"
    >
      <div class="h-0.5 bg-gradient-to-r from-ultramarine via-champagne to-ultramarine opacity-80" aria-hidden="true" />
      <div class="container-nav py-8 grid grid-cols-12 gap-8">
        <div class="col-span-4">
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3">Europe</p>
          <ul class="space-y-1">
            <li v-for="country in europeCountries" :key="country.slug">
              <NuxtLink
                :to="`/jurisdictions/${country.slug}`"
                class="group flex items-center justify-between p-2 rounded-md hover:bg-surface transition-colors"
                @click="openMenu = null"
              >
                <span class="flex items-center gap-2.5 text-sm font-medium text-midnight group-hover:text-ultramarine transition-colors">
                  <img :src="`/img/flags/${country.flagCode}.svg`" :alt="`${country.name} flag`" width="24" height="16" class="rounded-[2px] border border-line">
                  {{ country.name }}
                </span>
                <span class="text-xs font-semibold text-ultramarine tabular-nums">{{ country.startingPrice }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="col-span-4">
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3">Americas, Middle East &amp; Asia-Pacific</p>
          <ul class="space-y-1">
            <li v-for="country in globalCountries" :key="country.slug">
              <NuxtLink
                :to="`/jurisdictions/${country.slug}`"
                class="group flex items-center justify-between p-2 rounded-md hover:bg-surface transition-colors"
                @click="openMenu = null"
              >
                <span class="flex items-center gap-2.5 text-sm font-medium text-midnight group-hover:text-ultramarine transition-colors">
                  <img :src="`/img/flags/${country.flagCode}.svg`" :alt="`${country.name} flag`" width="24" height="16" class="rounded-[2px] border border-line">
                  {{ country.name }}
                </span>
                <span class="text-xs font-semibold text-ultramarine tabular-nums">{{ country.startingPrice }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="col-span-4 hero-midnight rounded-xl border border-white/10 shadow-card p-6 flex flex-col justify-between">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-widest text-champagne">Compare All {{ JURISDICTIONS.length }}</p>
            <h3 class="mt-2 font-display text-xl font-normal leading-snug text-white">Jurisdictions Hub &amp; 3-Question Quiz</h3>
            <p class="mt-2 text-xs text-white leading-relaxed">
              Compare timelines, residency rules, and starting prices side by side or take our 3-question shortlist quiz.
            </p>
          </div>
          <div class="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <NuxtLink
              to="/jurisdictions"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-champagne hover:text-white transition-colors"
              @click="openMenu = null"
            >
              Explore all {{ JURISDICTIONS.length }} →
            </NuxtLink>
            <NuxtLink
              to="/#quiz"
              class="text-xs font-medium text-white hover:text-white underline underline-offset-4 transition-colors"
              @click="openMenu = null"
            >
              Take the quiz
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- MegaMenu: Advisory -->
    <div
      v-if="openMenu === 'advisory'"
      id="mega-advisory"
      class="hidden lg:block absolute left-0 right-0 bg-canvas border-b border-line shadow-elevated"
      @pointerenter="cancelCloseMenu()"
      @pointerleave="scheduleCloseMenu()"
    >
      <div class="h-0.5 bg-gradient-to-r from-ultramarine via-champagne to-ultramarine opacity-80" aria-hidden="true" />
      <div class="container-nav py-8 grid grid-cols-12 gap-8">
        <div class="col-span-4">
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3">Tax &amp; Accounting</p>
          <ul class="space-y-1">
            <li v-for="svc in advisoryLeft" :key="svc.slug || svc.to">
              <NuxtLink
                :to="svc.to || `/${svc.slug}`"
                class="group flex items-baseline justify-between gap-4 p-2.5 rounded-md hover:bg-surface transition-colors"
                @click="openMenu = null"
              >
                <span>
                  <b class="block text-sm font-semibold text-midnight group-hover:text-ultramarine transition-colors">{{ svc.title }}</b>
                  <small class="block text-xs text-black mt-0.5 line-clamp-1">{{ svc.shortDesc }}</small>
                </span>
                <em class="not-italic text-xs font-semibold text-ultramarine whitespace-nowrap tabular-nums">{{ svc.badge || 'Fixed Scope' }}</em>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="col-span-4">
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine mb-3">Banking &amp; Corporate</p>
          <ul class="space-y-1">
            <li v-for="svc in advisoryRight" :key="svc.slug || svc.to">
              <NuxtLink
                :to="svc.to || `/${svc.slug}`"
                class="group flex items-baseline justify-between gap-4 p-2.5 rounded-md hover:bg-surface transition-colors"
                @click="openMenu = null"
              >
                <span>
                  <b class="block text-sm font-semibold text-midnight group-hover:text-ultramarine transition-colors">{{ svc.title }}</b>
                  <small class="block text-xs text-black mt-0.5 line-clamp-1">{{ svc.shortDesc }}</small>
                </span>
                <em class="not-italic text-xs font-semibold text-ultramarine whitespace-nowrap tabular-nums">{{ svc.badge || 'Fixed Scope' }}</em>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="col-span-4 hero-midnight rounded-xl border border-white/10 shadow-card p-6 flex flex-col justify-between">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-widest text-champagne">Ongoing Advisory</p>
            <p class="mt-2 font-display text-xl font-normal leading-snug text-white">
              All {{ advisoryList.length }} UK advisory &amp; compliance services
            </p>
            <p class="mt-2 text-xs text-white leading-relaxed">
              Fixed-fee accounting, VAT, banking preparation, and statutory support — available even if your company was formed elsewhere.
            </p>
          </div>
          <div class="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <NuxtLink
              to="/advisory"
              class="inline-flex items-center gap-1.5 text-sm font-semibold text-champagne hover:text-white transition-colors"
              @click="openMenu = null"
            >
              View all advisory →
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="text-xs font-medium text-white hover:text-white underline underline-offset-4 transition-colors"
              @click="openMenu = null"
            >
              Book consultation
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>

    <!-- Mobile Mega Menu Drawer -->
    <div v-if="mobileOpen" class="lg:hidden border-t border-line bg-canvas max-h-[calc(100dvh-5rem)] overflow-y-auto shadow-elevated">
      <div class="h-0.5 bg-gradient-to-r from-ultramarine via-champagne to-ultramarine opacity-80" aria-hidden="true" />
      <div class="px-4 sm:px-6 py-4 space-y-3">
      <NuxtLink
        to="/"
        class="block rounded-xl border border-line bg-surface/60 px-4 py-3 font-sans text-sm font-bold text-midnight hover:text-ultramarine transition-colors"
        @click="closeAll"
      >
        Home
      </NuxtLink>

      <!-- 1. Company Formation Mobile MegaMenu -->
      <div class="rounded-xl border border-line overflow-hidden">
        <div class="flex items-center justify-between bg-surface/60 px-4 py-3">
          <NuxtLink to="/company-formation" class="font-sans text-sm font-bold text-midnight" @click="closeAll">
            Company Formation
          </NuxtLink>
          <button
            type="button"
            class="w-8 h-8 rounded-md flex items-center justify-center text-midnight hover:bg-white transition-colors"
            :aria-expanded="mobileSection === 'formation'"
            aria-label="Toggle Company Formation menu"
            @click="toggleMobileSection('formation')"
          >
            <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': mobileSection === 'formation' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
        <div v-if="mobileSection === 'formation'" class="p-4 space-y-4 bg-white border-t border-line">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-wider text-ultramarine mb-2">UK Limited Company</p>
            <div class="grid grid-cols-3 gap-2">
              <NuxtLink to="/company-formation#uk-packages" class="rounded-lg border border-line p-2.5 flex flex-col justify-between text-xs hover:border-ultramarine" @click="closeAll">
                <span class="font-semibold text-midnight">Launch</span>
                <span class="font-bold text-ultramarine mt-0.5">£299</span>
              </NuxtLink>
              <NuxtLink to="/company-formation#uk-packages" class="rounded-lg border border-line p-2.5 flex flex-col justify-between text-xs hover:border-ultramarine" @click="closeAll">
                <span class="font-semibold text-midnight">Complete</span>
                <span class="font-bold text-ultramarine mt-0.5">£399</span>
              </NuxtLink>
              <NuxtLink to="/company-formation#uk-packages" class="rounded-lg border border-line p-2.5 flex flex-col justify-between text-xs hover:border-ultramarine" @click="closeAll">
                <span class="font-semibold text-midnight">Executive</span>
                <span class="font-bold text-ultramarine mt-0.5">£699</span>
              </NuxtLink>
            </div>
          </div>
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-wider text-ultramarine mb-2">Structures &amp; Add-ons</p>
            <div class="space-y-1.5 text-sm">
              <NuxtLink to="/company-formation/uk-resident" class="block py-1.5 text-midnight font-medium" @click="closeAll">UK Residents</NuxtLink>
              <NuxtLink to="/company-formation/non-resident" class="block py-1.5 text-midnight font-medium" @click="closeAll">Non-Residents (International)</NuxtLink>
              <NuxtLink to="/company-formation/limited-by-guarantee" class="block py-1.5 text-midnight font-medium" @click="closeAll">Limited by Guarantee (LBG)</NuxtLink>
              <NuxtLink to="/company-formation/llp" class="block py-1.5 text-midnight font-medium" @click="closeAll">Limited Liability Partnership (LLP)</NuxtLink>
              <NuxtLink to="/company-formation/holding-companies" class="block py-1.5 text-midnight" @click="closeAll">
                <span class="font-medium block">Holding companies</span>
                <span class="text-xs text-black">Parent structures &amp; bespoke Articles · from £399</span>
              </NuxtLink>
              <NuxtLink to="/company-formation/overseas-subsidiaries" class="block py-1.5 text-midnight" @click="closeAll">
                <span class="font-medium block">Overseas subsidiaries</span>
                <span class="text-xs text-black">UK subsidiary of an overseas parent · 24–48h</span>
              </NuxtLink>
              <NuxtLink to="/company-formation/london-office-address" class="block py-1.5 text-midnight" @click="closeAll">
                <span class="font-medium block">London Office &amp; Service Address</span>
                <span class="text-xs text-black">124 City Road EC1V 2NX · from £199/yr</span>
              </NuxtLink>
              <NuxtLink to="/company-formation/confirmation-statement" class="block py-1.5 text-midnight" @click="closeAll">
                <span class="font-medium block">Confirmation Statement (CS01)</span>
                <span class="text-xs text-black">Annual Companies House statutory filing</span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- 1b. Additional Services Mobile MegaMenu -->
      <div class="rounded-xl border border-line overflow-hidden">
        <button
          type="button"
          class="w-full flex items-center justify-between bg-surface/60 px-4 py-3 font-sans text-sm font-bold text-midnight"
          :aria-expanded="mobileSection === 'additional'"
          aria-label="Toggle Additional Services menu"
          @click="toggleMobileSection('additional')"
        >
          <span>Additional Services ({{ additionalServicesList.length }})</span>
          <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': mobileSection === 'additional' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <div v-if="mobileSection === 'additional'" class="p-4 space-y-2 bg-white border-t border-line text-sm">
          <NuxtLink
            v-for="svc in additionalServicesList"
            :key="svc.slug || svc.to"
            :to="svc.to || `/${svc.slug}`"
            class="flex items-baseline justify-between py-1.5"
            @click="closeAll"
          >
            <span class="font-medium text-midnight">{{ svc.title }}</span>
            <span class="text-xs font-semibold text-ultramarine">{{ svc.badge || 'Fixed Scope' }}</span>
          </NuxtLink>
        </div>
      </div>

      <!-- 2. Countries Mobile MegaMenu -->
      <div class="rounded-xl border border-line overflow-hidden">
        <div class="flex items-center justify-between bg-surface/60 px-4 py-3">
          <NuxtLink to="/jurisdictions" class="font-sans text-sm font-bold text-midnight" @click="closeAll">
            Countries ({{ JURISDICTIONS.length }} Jurisdictions)
          </NuxtLink>
          <button
            type="button"
            class="w-8 h-8 rounded-md flex items-center justify-center text-midnight hover:bg-white transition-colors"
            :aria-expanded="mobileSection === 'countries'"
            aria-label="Toggle Countries menu"
            @click="toggleMobileSection('countries')"
          >
            <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': mobileSection === 'countries' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
        <div v-if="mobileSection === 'countries'" class="p-4 space-y-3 bg-white border-t border-line">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <NuxtLink
              v-for="country in JURISDICTIONS"
              :key="country.slug"
              :to="`/jurisdictions/${country.slug}`"
              class="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-xs hover:border-ultramarine"
              @click="closeAll"
            >
              <span class="flex items-center gap-2 font-medium text-midnight">
                <img :src="`/img/flags/${country.flagCode}.svg`" :alt="`${country.name} flag`" width="20" height="14" class="rounded-[2px] border border-line shrink-0">
                <span>{{ country.name === 'United Arab Emirates' ? 'UAE' : country.name }}</span>
              </span>
              <span class="font-semibold text-ultramarine">{{ country.startingPrice }}</span>
            </NuxtLink>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-line text-xs font-semibold">
            <NuxtLink to="/jurisdictions" class="text-ultramarine" @click="closeAll">Compare all {{ JURISDICTIONS.length }} →</NuxtLink>
            <NuxtLink to="/#quiz" class="text-midnight" @click="closeAll">Take 3-question quiz</NuxtLink>
          </div>
        </div>
      </div>

      <!-- 3. Advisory Mobile MegaMenu -->
      <div class="rounded-xl border border-line overflow-hidden">
        <div class="flex items-center justify-between bg-surface/60 px-4 py-3">
          <NuxtLink to="/advisory" class="font-sans text-sm font-bold text-midnight" @click="closeAll">
            Advisory ({{ advisoryList.length }} Services)
          </NuxtLink>
          <button
            type="button"
            class="w-8 h-8 rounded-md flex items-center justify-center text-midnight hover:bg-white transition-colors"
            :aria-expanded="mobileSection === 'advisory'"
            aria-label="Toggle Advisory menu"
            @click="toggleMobileSection('advisory')"
          >
            <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': mobileSection === 'advisory' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
        <div v-if="mobileSection === 'advisory'" class="p-4 space-y-2 bg-white border-t border-line text-sm">
          <NuxtLink
            v-for="svc in advisoryList"
            :key="svc.slug || svc.to"
            :to="svc.to || `/${svc.slug}`"
            class="flex items-baseline justify-between py-1.5"
            @click="closeAll"
          >
            <span class="font-medium text-midnight">{{ svc.title }}</span>
            <span class="text-xs font-semibold text-ultramarine">{{ svc.badge || 'Fixed Scope' }}</span>
          </NuxtLink>
          <NuxtLink to="/advisory" class="block pt-2 border-t border-line text-xs font-semibold text-ultramarine" @click="closeAll">
            View all advisory services →
          </NuxtLink>
        </div>
      </div>

      <!-- 4. Resources Mobile Dropdown -->
      <div class="rounded-xl border border-line overflow-hidden">
        <button
          type="button"
          class="w-full flex items-center justify-between bg-surface/60 px-4 py-3 font-sans text-sm font-bold text-midnight"
          :aria-expanded="mobileSection === 'resources'"
          aria-label="Toggle Resources menu"
          @click="toggleMobileSection('resources')"
        >
          <span>Resources</span>
          <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': mobileSection === 'resources' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
        <div v-if="mobileSection === 'resources'" class="p-4 space-y-2 bg-white border-t border-line text-sm">
          <NuxtLink to="/pricing" class="block py-1.5 font-medium text-midnight hover:text-ultramarine" @click="closeAll">Pricing</NuxtLink>
          <NuxtLink to="/blog" class="block py-1.5 font-medium text-midnight hover:text-ultramarine" @click="closeAll">Blog</NuxtLink>
          <NuxtLink to="/about" class="block py-1.5 font-medium text-midnight hover:text-ultramarine" @click="closeAll">About</NuxtLink>
          <NuxtLink to="/faq" class="block py-1.5 font-medium text-midnight hover:text-ultramarine" @click="closeAll">FAQ</NuxtLink>
        </div>
      </div>

      <!-- Direct Navigation Links -->
      <div class="grid grid-cols-2 gap-1 pt-1 text-sm font-semibold text-midnight">
        <NuxtLink to="/how-it-works" class="px-3 py-2.5 rounded-lg hover:bg-surface" @click="closeAll">How It Works</NuxtLink>
        <NuxtLink to="/contact" class="px-3 py-2.5 rounded-lg hover:bg-surface" @click="closeAll">Contact</NuxtLink>
      </div>

      <!-- Mobile CTAs -->
      <div class="pt-3 border-t border-line flex flex-col gap-2.5">
        <NuxtLink to="/contact" class="btn-primary w-full" @click="closeAll">Free consultation</NuxtLink>
        <div class="grid grid-cols-2 gap-2">
          <a :href="SITE_SETTINGS.telephoneHref" class="btn-outline !px-3 !py-2.5 !text-xs w-full">
            Call 020 4509 1200
          </a>
          <a :href="SITE_SETTINGS.whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn-outline !px-3 !py-2.5 !text-xs w-full">
            WhatsApp
          </a>
        </div>
      </div>
      </div>
    </div>
  </header>
</template>
