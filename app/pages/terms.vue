<script setup lang="ts">
definePageMeta({ layout: 'legal' })

const api = useApi()
const { data: termsPage } = await useAsyncData('page-terms', () => api.getPageBySlug('terms'))

const fallbackTitle = 'Terms & Conditions'
const fallbackSeoTitle = 'Terms & Conditions | UK Business Experts Ltd'
const fallbackSeoDescription =
  'Terms and conditions governing corporate advisory and company formation services provided by UK Business Experts Ltd.'

const fallbackSections = [
  {
    heading: '1. Scope of Engagement',
    body: 'UK Business Experts Ltd (Company No. 17359654, registered at 124 City Road, London EC1V 2NX) provides private corporate administration, company formation coordination, registered office services, and accredited partner introductions. Every engagement is confirmed in writing with a clear fee breakdown before payment is taken.'
  },
  {
    heading: '2. Anti-Money Laundering (AML) & KYC Compliance',
    body: 'In accordance with UK Money Laundering Regulations, all clients, directors, shareholders, and Persons with Significant Control (PSCs) must complete identity verification prior to any Companies House, HMRC, or overseas registry filing. We reserve the right to pause or decline instructions where satisfactory verification is not provided.'
  },
  {
    heading: '3. Fees, Statutory Disbursements & Renewals',
    body: 'Service fees are stated clearly in GBP (or USD where indicated for US formations). Government registry disbursements (such as the £100 Companies House incorporation fee or £34 CS01 fee) are itemised separately where applicable. Annual services (such as Registered Office or Secretarial retainers) renew annually unless cancelled in writing at least 14 days prior to renewal.'
  },
  {
    heading: '4. Third-Party Registries & Financial Institutions',
    body: 'Official incorporation certificates are issued by the relevant government registries (e.g. Companies House, IRS/State registries, UAE Free Zones). Business bank accounts and EMI accounts are approved solely at the independent discretion of each financial institution; our banking assistance covers eligibility pre-assessment and application preparation.'
  },
  {
    heading: '5. Client Responsibilities',
    body: 'You warrant that all information, identification documents, and business descriptions supplied to us are accurate, complete, and lawful. You remain responsible for ensuring your company complies with ongoing statutory deadlines unless you hold an active ongoing compliance retainer with us or our accredited UK accounting partner.'
  },
  {
    heading: '6. Limitation of Liability & Governing Law',
    body: 'To the fullest extent permitted by law, our aggregate liability for any claim arising out of a specific instruction shall not exceed the total advisory fees paid by you for that instruction. These Terms are governed by and construed in accordance with the laws of England and Wales, and any disputes shall be subject to the exclusive jurisdiction of the courts of England and Wales.'
  }
]

const seoTitle = computed(() => termsPage.value?.seo?.title || termsPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => termsPage.value?.seo?.description || termsPage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => termsPage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    termsPage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: termsPage.value.seo.canonicalUrl }]
      : []
  )
})

const pageTitle = computed(() => termsPage.value?.title || fallbackTitle)
const effectiveDate = computed(() => termsPage.value?.effectiveDate || undefined)
const sections = computed(() => {
  const list = termsPage.value?.sections
  return Array.isArray(list) && list.length > 0 ? list : fallbackSections
})
</script>

<template>
  <CommonLegalPageLayout
    :title="pageTitle"
    :updated-at="effectiveDate"
    :sections="sections"
  />
</template>
