<script setup lang="ts">
const api = useApi()
const [{ settings: SITE_SETTINGS }, { data: thankYouPage }] = await Promise.all([
  useSiteBootstrap(),
  useAsyncData('page-thank-you', () => api.getPageBySlug('thank-you'))
])

const fallbackSeoTitle = 'Thank You | Consultation Request Received | UK Business Experts'
const seoTitle = computed(() => thankYouPage.value?.seo?.title || thankYouPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(() => thankYouPage.value?.seo?.description || thankYouPage.value?.subtitle || undefined)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  robots: 'noindex, nofollow'
})

const badgeText = computed(() => thankYouPage.value?.sections?.badgeText || 'Enquiry Received')
const pageH1 = computed(() => thankYouPage.value?.h1 || 'Thank you — your enquiry has been received')
const bodyText = computed(
  () =>
    thankYouPage.value?.sections?.bodyText ||
    `Our London advisory team has received your consultation request and will respond with a written scope within one working day. For urgent enquiries, message us on WhatsApp or call ${SITE_SETTINGS.value.telephone}.`
)
const nextSteps = computed<string[]>(() => {
  const list = thankYouPage.value?.sections?.nextSteps
  return Array.isArray(list) ? list.filter(Boolean) : []
})
const primaryCtaLabel = computed(
  () => thankYouPage.value?.sections?.primaryCtaLabel || 'Return to Homepage'
)
const secondaryCtaPrefix = computed(
  () => thankYouPage.value?.sections?.secondaryCtaPrefix || 'WhatsApp'
)
</script>

<template>
  <section class="section-spacious bg-surface min-h-[65vh] flex items-center">
    <div class="container-site max-w-2xl">
      <div class="rounded-2xl bg-white border border-line p-8 sm:p-12 shadow-card text-center space-y-5">
        <p v-if="badgeText" class="inline-flex rounded-full bg-ultramarine-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ultramarine">
          {{ badgeText }}
        </p>

        <h1 class="font-display text-3xl font-normal text-midnight">
          {{ pageH1 }}
        </h1>
        <p class="text-base text-black leading-relaxed">
          {{ bodyText }}
        </p>

        <ul v-if="nextSteps.length" class="text-left rounded-xl border border-line bg-surface/60 p-5 space-y-2.5 text-sm text-black">
          <li v-for="(step, idx) in nextSteps" :key="idx" class="flex items-start gap-2.5">
            <span class="text-ok font-bold mt-0.5 shrink-0">✓</span>
            <span>{{ step }}</span>
          </li>
        </ul>

        <div class="pt-3 flex flex-wrap justify-center gap-3">
          <NuxtLink to="/" class="btn-primary">{{ primaryCtaLabel }}</NuxtLink>
          <a :href="SITE_SETTINGS.whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn-outline">
            {{ secondaryCtaPrefix }} {{ SITE_SETTINGS.whatsapp }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
