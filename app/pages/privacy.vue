<script setup lang="ts">
definePageMeta({ layout: 'legal' })

const api = useApi()
const [{ settings: SITE_SETTINGS }, { data: privacyPage }] = await Promise.all([
  useSiteBootstrap(),
  useAsyncData('page-privacy', () => api.getPageBySlug('privacy'))
])

const fallbackTitle = 'Privacy Policy (UK GDPR)'
const fallbackSeoTitle = 'Privacy Policy (UK GDPR) | UK Business Experts Ltd'
const fallbackSeoDescription =
  'How UK Business Experts Ltd collects, stores, and protects personal and KYC data under UK GDPR and the Data Protection Act 2018.'

const fallbackSections = computed(() => [
  {
    heading: '1. Data Controller',
    body: 'UK Business Experts Ltd (124 City Road, London, EC1V 2NX, United Kingdom; Company No. 17359654) is the data controller for personal information collected through this website or during client onboarding.'
  },
  {
    heading: '2. Information We Collect',
    body: 'We may collect contact details (name, email, phone/WhatsApp number), consultation notes, corporate structuring details, and statutory KYC/AML verification documents (passport/ID copies, proof of residential address, and source-of-funds information) required for company formation and compliance services.'
  },
  {
    heading: '3. Lawful Basis for Processing',
    body: 'We process enquiry data on the basis of legitimate interests or steps prior to entering a contract. We process KYC/AML identity records to comply with UK statutory anti-money-laundering obligations. Optional website analytics are processed solely on the basis of your explicit cookie consent.'
  },
  {
    heading: '4. Sharing & International Transfers',
    body: 'We share personal data only where necessary to deliver your requested service — for example, with Companies House, HMRC, overseas incorporation agents, our accredited UK accounting partner, or electronic KYC verification providers. We never sell your personal data to third parties.'
  },
  {
    heading: '5. Data Retention',
    body: 'Statutory AML/KYC records are retained for a minimum of five (5) years after the end of the business relationship as required by UK Money Laundering Regulations. Consultation enquiries that do not proceed to engagement are periodically reviewed and deleted.'
  },
  {
    heading: '6. Your UK GDPR Rights',
    body: `You have the right to request access to, correction of, or erasure of your personal data (subject to statutory AML retention obligations), as well as the right to restrict or object to processing and to withdraw consent at any time. To exercise your rights, email ${SITE_SETTINGS.value.email}. You also have the right to lodge a complaint with the UK Information Commissioner's Office (ICO).`
  }
])

const seoTitle = computed(() => privacyPage.value?.seo?.title || privacyPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => privacyPage.value?.seo?.description || privacyPage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => privacyPage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    privacyPage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: privacyPage.value.seo.canonicalUrl }]
      : []
  )
})

const pageTitle = computed(() => privacyPage.value?.title || fallbackTitle)
const effectiveDate = computed(() => privacyPage.value?.effectiveDate || undefined)
const sections = computed(() => {
  const list = privacyPage.value?.sections
  return Array.isArray(list) && list.length > 0 ? list : fallbackSections.value
})
</script>

<template>
  <CommonLegalPageLayout
    :title="pageTitle"
    :legal-name="SITE_SETTINGS.legalName"
    :updated-at="effectiveDate"
    :sections="sections"
  />
</template>
