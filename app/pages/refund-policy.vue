<script setup lang="ts">
definePageMeta({ layout: 'legal' })

const api = useApi()
const [{ settings: SITE_SETTINGS }, { data: refundPage }] = await Promise.all([
  useSiteBootstrap(),
  useAsyncData('page-refund-policy', () => api.getPageBySlug('refund-policy'))
])

const fallbackTitle = 'Refund Policy'
const fallbackSeoTitle = 'Refund Policy | UK Business Experts Ltd'
const fallbackSeoDescription =
  'Refund policy for company formation, registered office, and advisory services at UK Business Experts Ltd.'

const fallbackSections = computed(() => [
  {
    heading: '1. Cancellations Before Registry Submission',
    body: `If you cancel your instruction in writing to ${SITE_SETTINGS.value.email} before we submit your incorporation or filing application to Companies House or an overseas registry, we will refund your advisory fee less any completed third-party AML/KYC verification or administrative preparation costs.`
  },
  {
    heading: '2. After Filing or Government Disbursements',
    body: 'Once government filing fees have been disbursed or an incorporation/filing application has been submitted electronically to Companies House, HMRC, or any overseas registry, statutory fees and completed filing work are non-refundable.'
  },
  {
    heading: '3. Registered Office & Annual Retainers',
    body: 'Once a London Registered Office or Director Service Address has been authorised for use on the public register, the annual fee is non-refundable for the active 12-month term. You may cancel future renewals at any time before your renewal date.'
  },
  {
    heading: '4. Business Banking Preparation',
    body: 'Because UK banks and Electronic Money Institutions (EMIs) make independent compliance decisions, our banking assistance fee covers eligibility pre-assessment and KYC pack preparation and is non-refundable once the assessment and document pack have been delivered.'
  },
  {
    heading: '5. Refund Processing Timeframe',
    body: 'Approved refunds are issued back to the original payment method (via Stripe or bank transfer) within 5–10 business days of written confirmation.'
  }
])

const seoTitle = computed(() => refundPage.value?.seo?.title || refundPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => refundPage.value?.seo?.description || refundPage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => refundPage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    refundPage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: refundPage.value.seo.canonicalUrl }]
      : []
  )
})

const pageTitle = computed(() => refundPage.value?.title || fallbackTitle)
const effectiveDate = computed(() => refundPage.value?.effectiveDate || undefined)
const sections = computed(() => {
  const list = refundPage.value?.sections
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
