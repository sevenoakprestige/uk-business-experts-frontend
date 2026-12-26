<script setup lang="ts">
const router = useRouter()
const { submitLead } = useApi()
const { settings: SITE_SETTINGS, jurisdictions: JURISDICTIONS, services: SERVICES } = await useSiteBootstrap()
const { data: homePage } = useNuxtData<Record<string, any>>('page-home')

const fallbackSubtitle =
  'Establish your company in 11 international jurisdictions, prepare for business banking, and manage your accounting, tax and compliance — all through one dedicated business partner.'
const fallbackBullets = [
  '11 jurisdictions, one partner',
  'Within 1 hour fastest registration (Hong Kong)',
  'Remote company setup in every jurisdiction'
]

const heroH1 = computed(() => {
  const value = homePage.value?.h1
  return typeof value === 'string' && value.trim() ? value : ''
})
const heroSubtitle = computed(() => {
  const value = homePage.value?.subtitle
  return typeof value === 'string' && value.trim() ? value : fallbackSubtitle
})
const heroBullets = computed<string[]>(() => {
  const bullets = homePage.value?.sections?.heroBullets
  return Array.isArray(bullets) && bullets.length > 0 ? bullets : fallbackBullets
})

const form = reactive({
  fullName: '',
  email: '',
  phone: '',
  country: '',
  jurisdiction: 'Not sure yet',
  service: 'Company Formation',
  message: ''
})

const submitting = ref(false)
const errorMsg = ref('')

async function handleSubmit() {
  errorMsg.value = ''
  if (!form.fullName.trim() || !form.email.trim()) {
    errorMsg.value = 'Please enter your full name and email address.'
    return
  }

  submitting.value = true
  try {
    await submitLead({
      leadType: 'hero_lead',
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      jurisdiction: form.jurisdiction,
      service: form.service,
      message: form.country ? `Residence: ${form.country}. ${form.message}` : form.message,
      sourcePage: '/'
    })
    await router.push('/thank-you')
  } catch {
    errorMsg.value = `Unable to submit right now. Please email ${SITE_SETTINGS.value.email} or message us on WhatsApp.`
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section id="top" class="relative bg-midnight text-white overflow-hidden">
    <img
      src="/img/photos/hero-london.jpg"
      alt="Tower Bridge and the City of London skyline"
      class="absolute inset-0 w-full h-full object-cover opacity-60"
      fetchpriority="high"
    >
    <div class="absolute inset-0 bg-gradient-to-r from-midnight-deep/85 via-midnight/55 to-midnight/25" />
    <CommonPortalLineArt variant="dark" position="right" />

    <div class="relative container-site py-10 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
      <!-- Left: Screenshot layout with Midnight/Ultramarine/Champagne palette -->
      <div class="lg:col-span-7 space-y-5 sm:space-y-6">
        <h1 class="font-display text-[34px] sm:text-5xl lg:text-[56px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
          <template v-if="heroH1">{{ heroH1 }}</template>
          <template v-else>
            International company formation, <em class="italic text-champagne">from wherever you live.</em>
          </template>
        </h1>

        <p class="text-base sm:text-lg text-white max-w-xl leading-relaxed">
          {{ heroSubtitle }}
        </p>

        <ul class="space-y-3 text-sm sm:text-base text-white">
          <li
            v-for="bullet in heroBullets"
            :key="bullet"
            class="flex items-center gap-3"
          >
            <span class="w-5 h-5 rounded-full bg-ultramarine text-white flex items-center justify-center text-xs font-bold shrink-0">✓</span>
            {{ bullet }}
          </li>
        </ul>

        <!-- Price + White CTA Button (matching screenshot layout) -->
        <div class="pt-3 flex flex-wrap items-center gap-6">
          <div>
            <small class="block text-xs text-champagne font-medium">UK limited company from</small>
            <strong class="block font-display text-4xl sm:text-[42px] font-normal text-white leading-none tabular-nums">£299</strong>
            <span class="block text-xs text-white mt-1">£100 Companies House fee included</span>
          </div>
          <a
            href="#uk-packages"
            class="btn-outline !text-sm"
          >
            View UK packages
          </a>
        </div>
      </div>

      <!-- Right: White Lead Card with Ultramarine top accent bar -->
      <div class="lg:col-span-5">
        <form
          id="lead"
          class="rounded-2xl bg-white text-black p-5 sm:p-7 shadow-elevated border-t-4 border-ultramarine ring-1 ring-white/20 space-y-4"
          @submit.prevent="handleSubmit"
        >
          <div>
            <h2 class="font-display text-xl sm:text-2xl font-normal text-midnight">Not sure where to start? Ask us.</h2>
            <p class="text-xs sm:text-sm text-black">Tell us where you live and what you're building. You'll receive a written recommendation — free, with no obligation.</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label for="hero-name" class="block text-xs font-semibold text-midnight mb-1">Full name *</label>
              <input id="hero-name" v-model="form.fullName" name="fullName" type="text" required autocomplete="name" class="w-full rounded-md border border-line px-3 py-2 text-sm focus:border-ultramarine focus:outline-none">
            </div>
            <div>
              <label for="hero-email" class="block text-xs font-semibold text-midnight mb-1">Email *</label>
              <input id="hero-email" v-model="form.email" name="email" type="email" required autocomplete="email" class="w-full rounded-md border border-line px-3 py-2 text-sm focus:border-ultramarine focus:outline-none">
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label for="hero-phone" class="block text-xs font-semibold text-midnight mb-1">Phone or WhatsApp</label>
              <input id="hero-phone" v-model="form.phone" name="phone" type="tel" autocomplete="tel" placeholder="+44 …" class="w-full rounded-md border border-line px-3 py-2 text-sm focus:border-ultramarine focus:outline-none">
            </div>
            <div>
              <label for="hero-country" class="block text-xs font-semibold text-midnight mb-1">Country you live in</label>
              <input id="hero-country" v-model="form.country" name="country" type="text" autocomplete="country-name" class="w-full rounded-md border border-line px-3 py-2 text-sm focus:border-ultramarine focus:outline-none">
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label for="hero-jurisdiction" class="block text-xs font-semibold text-midnight mb-1">Register in</label>
              <select id="hero-jurisdiction" v-model="form.jurisdiction" name="jurisdiction" class="w-full rounded-md border border-line bg-white px-3 py-2 text-sm focus:border-ultramarine focus:outline-none">
                <option value="Not sure yet">Not sure yet</option>
                <option v-for="j in JURISDICTIONS" :key="j.slug" :value="j.name">{{ j.name }}</option>
              </select>
            </div>
            <div>
              <label for="hero-service" class="block text-xs font-semibold text-midnight mb-1">I need help with</label>
              <select id="hero-service" v-model="form.service" name="service" class="w-full rounded-md border border-line bg-white px-3 py-2 text-sm focus:border-ultramarine focus:outline-none">
                <option v-for="s in SERVICES" :key="s.slug" :value="s.title">{{ s.title }}</option>
              </select>
            </div>
          </div>

          <div>
            <label for="hero-message" class="block text-xs font-semibold text-midnight mb-1">Anything else? <span class="font-normal text-black">(optional)</span></label>
            <textarea id="hero-message" v-model="form.message" name="message" rows="2" placeholder="e.g. I sell software to UK customers and need banking prep" class="w-full rounded-md border border-line px-3 py-2 text-sm focus:border-ultramarine focus:outline-none" />
          </div>

          <p v-if="errorMsg" role="alert" class="text-xs font-medium text-midnight bg-champagne-soft border border-champagne px-3 py-2 rounded-md">
            {{ errorMsg }}
          </p>

          <button type="submit" :disabled="submitting" class="btn-primary w-full !py-3.5">
            {{ submitting ? 'Sending request...' : 'Get my free quote →' }}
          </button>

          <p class="flex items-center justify-center gap-1.5 text-[11px] text-black">
            <svg class="w-3.5 h-3.5 shrink-0 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="4.5" y="10.5" width="15" height="11" rx="2" />
              <path d="M8 10.5V7a4 4 0 018 0v3.5" />
            </svg>
            No obligation. Your details are handled under UK GDPR and never shared.
          </p>
        </form>
      </div>
    </div>
  </section>
</template>
