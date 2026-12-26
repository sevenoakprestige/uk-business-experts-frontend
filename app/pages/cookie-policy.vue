<script setup lang="ts">
definePageMeta({ layout: 'legal' })

const api = useApi()
const [{ settings: SITE_SETTINGS }, { data: cookiePage }] = await Promise.all([
  useSiteBootstrap(),
  useAsyncData('page-cookie-policy', () => api.getPageBySlug('cookie-policy'))
])
const { reopenBanner } = useCookieConsent()

const fallbackTitle = 'Cookie Policy'
const fallbackSeoTitle = 'Cookie Policy | UK Business Experts Ltd'
const fallbackSeoDescription =
  'Details on essential and optional analytics cookies used on ukbusinessexperts.com under UK GDPR and PECR.'

const fallbackSections = [
  {
    heading: '1. What Are Cookies?',
    body: 'Cookies and similar browser storage technologies (such as localStorage) are small text files placed on your device when you visit a website. Under UK GDPR and the Privacy and Electronic Communications Regulations (PECR), we may store strictly necessary cookies without consent, but optional analytics cookies require your prior opt-in.'
  },
  {
    heading: '2. Strictly Necessary Cookies & Storage',
    body: 'We use essential browser storage (ukbe_cookie_consent_v1) solely to remember your cookie consent preferences and to keep form submissions secure. These cannot be disabled because the site cannot function properly without them.'
  },
  {
    heading: '3. Optional Analytics Cookies (GA4)',
    body: 'Google Analytics 4 (GA4) scripts are blocked by default and are never loaded until you explicitly click “Accept all” or enable Analytics Cookies in the Cookie Preferences panel. When enabled, GA4 operates with IP anonymisation to help us understand aggregate page traffic and improve our guides.'
  },
  {
    heading: '4. Managing Your Preferences',
    body: 'You can update or withdraw your cookie consent at any time by clicking the button below or using the “Manage cookie preferences” link in the website footer.'
  }
]

const seoTitle = computed(() => cookiePage.value?.seo?.title || cookiePage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => cookiePage.value?.seo?.description || cookiePage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => cookiePage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    cookiePage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: cookiePage.value.seo.canonicalUrl }]
      : []
  )
})

const pageTitle = computed(() => cookiePage.value?.title || fallbackTitle)
const effectiveDate = computed(() => cookiePage.value?.effectiveDate || undefined)
const sections = computed(() => {
  const list = cookiePage.value?.sections
  return Array.isArray(list) && list.length > 0 ? list : fallbackSections
})
</script>

<template>
  <CommonLegalPageLayout
    :title="pageTitle"
    :legal-name="SITE_SETTINGS.legalName"
    :updated-at="effectiveDate"
    :sections="sections"
  >
    <div class="pt-1">
      <button type="button" class="btn-primary !py-2.5 !px-5 !text-sm" @click="reopenBanner">
        Manage cookie preferences
      </button>
    </div>
  </CommonLegalPageLayout>
</template>
