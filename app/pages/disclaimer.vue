<script setup lang="ts">
definePageMeta({ layout: 'legal' })

const api = useApi()
const [{ settings: SITE_SETTINGS }, { data: disclaimerPage }] = await Promise.all([
  useSiteBootstrap(),
  useAsyncData('page-disclaimer', () => api.getPageBySlug('disclaimer'))
])

const fallbackTitle = 'Disclaimer'
const fallbackSeoTitle = 'Disclaimer | UK Business Experts Ltd'
const fallbackSeoDescription =
  'Important legal, tax, banking, and regulatory non-affiliation disclaimer for UK Business Experts Ltd.'

const fallbackSections = [
  {
    heading: '1. Not a Government Body or Registry',
    body: 'UK Business Experts Ltd (Company No. 17359654) is an independent private company providing corporate administration and formation coordination. We are not affiliated with, endorsed by, or acting on behalf of Companies House, HM Revenue & Customs (HMRC), the US Internal Revenue Service (IRS), or any overseas government registry or regulator.'
  },
  {
    heading: '2. General Information — Not Legal or Tax Advice',
    body: 'All articles, jurisdiction comparisons, commodity code estimates, and outputs from our 3-question country shortlist quiz are provided strictly for general informational purposes and do not constitute formal legal, regulated financial, or tax advice. Formal UK accounting and tax filings are delivered through our accredited UK accounting partner under a separate written scope.'
  },
  {
    heading: '3. Bank & EMI Account Approvals',
    body: 'No formation agent or corporate adviser can guarantee the opening of a business bank account or Electronic Money Institution (EMI) account. Every financial institution conducts independent risk and compliance checks and retains sole discretion over account approval.'
  },
  {
    heading: '4. Accuracy of Timelines & Statutory Fees',
    body: 'Incorporation timelines (such as 24–48 hours for UK filings) and government fees reflect standard registry processing times and published rates at the time of writing, and may vary due to registry backlogs, enhanced AML checks, or statutory fee updates.'
  }
]

const seoTitle = computed(() => disclaimerPage.value?.seo?.title || disclaimerPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => disclaimerPage.value?.seo?.description || disclaimerPage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => disclaimerPage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    disclaimerPage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: disclaimerPage.value.seo.canonicalUrl }]
      : []
  )
})

const pageTitle = computed(() => disclaimerPage.value?.title || fallbackTitle)
const effectiveDate = computed(() => disclaimerPage.value?.effectiveDate || undefined)
const sections = computed(() => {
  const list = disclaimerPage.value?.sections
  return Array.isArray(list) && list.length > 0 ? list : fallbackSections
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
