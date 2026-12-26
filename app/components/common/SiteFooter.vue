<script setup lang="ts">
const { settings: SITE_SETTINGS, jurisdictions: JURISDICTIONS, services: ADVISORY_SERVICES } = await useSiteBootstrap()

const footerAdvisoryServices = computed(() =>
  (ADVISORY_SERVICES.value ?? []).filter((s: any) => s.slug !== 'advisory' && s.slug !== 'company-formation')
)

const { reopenBanner } = useCookieConsent()
const openMobileSection = ref<'packages' | 'services' | 'countries' | 'company' | null>(null)

function toggleMobileSection(section: 'packages' | 'services' | 'countries' | 'company') {
  openMobileSection.value = openMobileSection.value === section ? null : section
}
</script>

<template>
  <footer class="bg-midnight-deep text-white border-t border-white/10">
    <!-- Unified Direct London Desk CTA & Brand Strip (always shown above footer) -->
    <div class="hero-midnight border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site py-6 sm:py-7 space-y-4">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6">
          <div class="max-w-xl space-y-1">
            <h2 class="font-display text-2xl sm:text-3xl font-normal text-white leading-tight">
              Speak to an adviser <em class="italic text-champagne">today</em>
            </h2>
            <p class="text-sm text-white">
              Free, no-obligation advice on the right country, package, and next steps.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto shrink-0">
            <!-- Call Us -->
            <a
              :href="SITE_SETTINGS.telephoneHref"
              class="flex items-center gap-3 rounded-xl bg-white text-midnight px-4 py-2.5 shadow-card hover:-translate-y-0.5 hover:shadow-elevated transition-all"
            >
              <span class="w-8 h-8 rounded-lg bg-ultramarine-soft text-ultramarine flex items-center justify-center shrink-0">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
                </svg>
              </span>
              <span class="flex flex-col leading-tight">
                <small class="text-[11px] font-medium text-black">Call us</small>
                <strong class="font-sans text-sm font-bold text-midnight whitespace-nowrap">{{ SITE_SETTINGS.telephone }}</strong>
              </span>
            </a>

            <!-- WhatsApp -->
            <a
              :href="SITE_SETTINGS.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 rounded-xl bg-white text-midnight px-4 py-2.5 shadow-card hover:-translate-y-0.5 hover:shadow-elevated transition-all"
            >
              <span class="w-8 h-8 rounded-lg bg-[#E6F9EE] text-whatsapp flex items-center justify-center shrink-0">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </span>
              <span class="flex flex-col leading-tight">
                <small class="text-[11px] font-medium text-black">WhatsApp</small>
                <strong class="font-sans text-sm font-bold text-midnight whitespace-nowrap">{{ SITE_SETTINGS.whatsapp }}</strong>
              </span>
            </a>

            <!-- Book Online -->
            <NuxtLink
              to="/contact"
              class="flex items-center gap-3 rounded-xl bg-ultramarine text-white px-4 py-2.5 shadow-card hover:-translate-y-0.5 hover:bg-ultramarine-dark transition-all"
            >
              <span class="w-8 h-8 rounded-lg bg-white/15 text-white flex items-center justify-center shrink-0">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
                </svg>
              </span>
              <span class="flex flex-col leading-tight">
                <small class="text-xs font-semibold text-white">Free consultation</small>
                <strong class="font-sans text-sm font-bold text-white whitespace-nowrap">Book online →</strong>
              </span>
            </NuxtLink>
          </div>
        </div>

        <div class="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-4">
            <CommonPortalLogo dark />
            <span class="hidden sm:inline-block h-5 w-px bg-white/15" aria-hidden="true" />
            <p class="text-[11px] uppercase tracking-[0.12em] text-white">
              Company No.
              <a
                :href="SITE_SETTINGS.companiesHouseUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-champagne hover:text-white underline underline-offset-2 transition-colors font-semibold"
              >
                {{ SITE_SETTINGS.companyNumber }}
              </a>
            </p>
          </div>
          <p class="font-display text-base sm:text-lg text-white">
            Global incorporations, coordinated from <em class="italic text-champagne">London</em>.
          </p>
        </div>
      </div>
    </div>

    <!-- Main 5-Column 1stFormations-Style Sitemap Directory -->
    <div class="bg-canvas-depth text-black border-b border-line">
      <div class="container-site py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-8">
        <!-- Column 1: Packages & Structures -->
        <div class="lg:col-span-2 border-b border-line sm:border-b-0 pb-2 sm:pb-0">
          <button
            type="button"
            class="sm:hidden w-full flex items-center justify-between py-2.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine"
            :aria-expanded="openMobileSection === 'packages'"
            @click="toggleMobileSection('packages')"
          >
            <span>Packages</span>
            <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': openMobileSection === 'packages' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <h4 class="hidden sm:block font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-4 pb-2 border-b border-line/80">Packages</h4>
          <ul :class="openMobileSection === 'packages' ? 'block pb-3' : 'hidden sm:block'" class="space-y-2 sm:space-y-2.5 text-sm">
            <li><NuxtLink to="/pricing" class="hover:text-ultramarine transition-colors">Compare all packages</NuxtLink></li>
            <li><NuxtLink to="/jurisdictions/united-kingdom" class="hover:text-ultramarine transition-colors">UK Launch (£299)</NuxtLink></li>
            <li><NuxtLink to="/jurisdictions/united-kingdom" class="hover:text-ultramarine transition-colors">UK Complete (£399)</NuxtLink></li>
            <li><NuxtLink to="/company-formation/uk-resident" class="hover:text-ultramarine transition-colors">UK residents</NuxtLink></li>
            <li><NuxtLink to="/company-formation/non-resident" class="hover:text-ultramarine transition-colors">Non-resident UK</NuxtLink></li>
            <li><NuxtLink to="/company-formation/overseas-subsidiaries" class="hover:text-ultramarine transition-colors">Overseas subsidiaries</NuxtLink></li>
            <li><NuxtLink to="/company-formation/holding-companies" class="hover:text-ultramarine transition-colors">Holding companies</NuxtLink></li>
            <li><NuxtLink to="/jurisdictions/united-states" class="hover:text-ultramarine transition-colors">US LLC &amp; C-Corp</NuxtLink></li>
            <li><NuxtLink to="/jurisdictions/united-arab-emirates" class="hover:text-ultramarine transition-colors">UAE company setup</NuxtLink></li>
          </ul>
        </div>

        <!-- Column 2: Services & Address -->
        <div class="lg:col-span-3 border-b border-line sm:border-b-0 pb-2 sm:pb-0">
          <button
            type="button"
            class="sm:hidden w-full flex items-center justify-between py-2.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine"
            :aria-expanded="openMobileSection === 'services'"
            @click="toggleMobileSection('services')"
          >
            <span>Services &amp; Address</span>
            <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': openMobileSection === 'services' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <h4 class="hidden sm:block font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-4 pb-2 border-b border-line/80">Services &amp; Address</h4>
          <ul :class="openMobileSection === 'services' ? 'block pb-3' : 'hidden sm:block'" class="space-y-2 sm:space-y-2.5 text-sm">
            <li><NuxtLink to="/advisory" class="hover:text-ultramarine transition-colors">All advisory services</NuxtLink></li>
            <li><NuxtLink to="/company-formation" class="hover:text-ultramarine transition-colors">Company formation</NuxtLink></li>
            <li><NuxtLink to="/company-formation/london-office-address" class="hover:text-ultramarine transition-colors">London office address</NuxtLink></li>
            <li><NuxtLink to="/company-formation/confirmation-statement" class="hover:text-ultramarine transition-colors">Confirmation statements</NuxtLink></li>
            <li v-for="svc in footerAdvisoryServices" :key="svc.slug || svc.to">
              <NuxtLink :to="svc.to || `/${svc.slug}`" class="hover:text-ultramarine transition-colors">{{ svc.title }}</NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Column 3: Countries -->
        <div class="lg:col-span-2 border-b border-line sm:border-b-0 pb-2 sm:pb-0">
          <button
            type="button"
            class="sm:hidden w-full flex items-center justify-between py-2.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine"
            :aria-expanded="openMobileSection === 'countries'"
            @click="toggleMobileSection('countries')"
          >
            <span>Countries</span>
            <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': openMobileSection === 'countries' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <h4 class="hidden sm:block font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-4 pb-2 border-b border-line/80">Countries</h4>
          <ul :class="openMobileSection === 'countries' ? 'block pb-3' : 'hidden sm:block'" class="space-y-2 sm:space-y-2.5 text-sm">
            <li v-for="country in JURISDICTIONS" :key="country.slug">
              <NuxtLink
                :to="`/jurisdictions/${country.slug}`"
                class="inline-flex items-center gap-2 hover:text-ultramarine transition-colors"
              >
                <img
                  :src="`/img/flags/${country.flagCode}.svg`"
                  :alt="`${country.name} flag`"
                  width="18"
                  height="13"
                  class="rounded-[2px] border border-line shrink-0"
                >
                <span>{{ country.name === 'United Arab Emirates' ? 'UAE' : country.name }}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Column 4: Company & Help Centre -->
        <div class="lg:col-span-2 border-b border-line sm:border-b-0 pb-2 sm:pb-0">
          <button
            type="button"
            class="sm:hidden w-full flex items-center justify-between py-2.5 font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine"
            :aria-expanded="openMobileSection === 'company'"
            @click="toggleMobileSection('company')"
          >
            <span>Company &amp; Legal</span>
            <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': openMobileSection === 'company' }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <h4 class="hidden sm:block font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-4 pb-2 border-b border-line/80">Company &amp; Legal</h4>
          <ul :class="openMobileSection === 'company' ? 'block pb-3' : 'hidden sm:block'" class="space-y-2 sm:space-y-2.5 text-sm">
            <li><NuxtLink to="/about" class="hover:text-ultramarine transition-colors">About us</NuxtLink></li>
            <li><NuxtLink to="/how-it-works" class="hover:text-ultramarine transition-colors">How it works</NuxtLink></li>
            <li><NuxtLink to="/blog" class="hover:text-ultramarine transition-colors">Guides &amp; blog</NuxtLink></li>
            <li><NuxtLink to="/faq" class="hover:text-ultramarine transition-colors">Help &amp; FAQ</NuxtLink></li>
            <li><NuxtLink to="/contact" class="hover:text-ultramarine transition-colors">Contact London desk</NuxtLink></li>
            <li><NuxtLink to="/terms" class="hover:text-ultramarine transition-colors">Terms &amp; conditions</NuxtLink></li>
            <li><NuxtLink to="/privacy" class="hover:text-ultramarine transition-colors">Privacy policy</NuxtLink></li>
            <li><NuxtLink to="/cookie-policy" class="hover:text-ultramarine transition-colors">Cookie policy</NuxtLink></li>
            <li><NuxtLink to="/refund-policy" class="hover:text-ultramarine transition-colors">Refund policy</NuxtLink></li>
            <li><NuxtLink to="/disclaimer" class="hover:text-ultramarine transition-colors">Disclaimer</NuxtLink></li>
            <li>
              <button type="button" class="text-midnight font-medium hover:text-ultramarine transition-colors underline underline-offset-2" @click="reopenBanner">
                Cookie preferences
              </button>
            </li>
          </ul>
        </div>

        <!-- Column 5: London Office (no box, unified column layout) -->
        <div class="lg:col-span-3 pt-2 sm:pt-0">
          <h4 class="font-sans text-xs font-bold uppercase tracking-[0.14em] text-ultramarine mb-4 pb-2 border-b border-line/80">London Office</h4>
          <ul class="space-y-2.5 text-sm text-black">
            <li class="flex items-start gap-2.5">
              <svg class="w-4 h-4 text-ultramarine shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 1114 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.2" />
              </svg>
              <span class="leading-relaxed">{{ SITE_SETTINGS.address }}</span>
            </li>

            <li class="flex items-center gap-2.5">
              <svg class="w-4 h-4 text-ultramarine shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
              </svg>
              <a :href="SITE_SETTINGS.telephoneHref" class="font-semibold text-midnight hover:text-ultramarine transition-colors">
                {{ SITE_SETTINGS.telephone }}
              </a>
            </li>

            <li class="flex items-center gap-2.5">
              <svg class="w-4 h-4 text-[#25D366] shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <a :href="SITE_SETTINGS.whatsappUrl" target="_blank" rel="noopener noreferrer" class="hover:text-ultramarine transition-colors">
                WhatsApp: {{ SITE_SETTINGS.whatsapp }}
              </a>
            </li>

            <li class="flex items-center gap-2.5">
              <svg class="w-4 h-4 text-ultramarine shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3.5 6.5l8.5 6.5 8.5-6.5" stroke-linejoin="round" />
              </svg>
              <a :href="`mailto:${SITE_SETTINGS.email}`" class="hover:text-ultramarine transition-colors break-all">
                {{ SITE_SETTINGS.email }}
              </a>
            </li>

            <li class="flex items-center gap-2.5">
              <svg class="w-4 h-4 text-ultramarine shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" stroke-linecap="round" />
              </svg>
              <span>{{ SITE_SETTINGS.hours }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Legal & Attribution Bar -->
    <div class="border-t border-white/10 bg-[#051428]">
      <div class="container-site py-6 space-y-3 text-xs text-white leading-relaxed">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <p>
            © {{ new Date().getFullYear() }} {{ SITE_SETTINGS.legalName }}. Registered in England &amp; Wales, company number {{ SITE_SETTINGS.companyNumber }}. Registered office: {{ SITE_SETTINGS.address }}.
          </p>
        </div>
        <p class="text-[11px] text-white">
          {{ SITE_SETTINGS.footerDisclaimer || "UK Business Experts Ltd is a private company providing company formation, administrative and advisory support. We are not affiliated with Companies House, HMRC or any government body, registry or regulator. Bank and payment accounts are approved at each provider's discretion. We are not a law firm, and this website is general information, not legal or tax advice." }}
        </p>
      </div>
    </div>
  </footer>
</template>
