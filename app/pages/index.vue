<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()
const api = useApi()
const { data: homePage } = await useAsyncData('page-home', () => api.getPageBySlug('home'))

const fallbackTitle = 'International Company Formation & Accounting in 11 Jurisdictions | UK Business Experts'
const fallbackDescription =
  'Establish your company in 11 international jurisdictions, prepare for business banking, and manage your accounting, tax and compliance — all through one dedicated business partner.'
const fallbackOgDescription =
  'Establish your company in 11 international jurisdictions, prepare for business banking, and manage your accounting, tax and compliance.'
const fallbackCanonical = 'https://www.ukbusinessexperts.com/'

const seoTitle = computed(() => homePage.value?.seo?.title || homePage.value?.title || fallbackTitle)
const seoDescription = computed(() => homePage.value?.seo?.description || homePage.value?.subtitle || fallbackDescription)
const seoCanonical = computed(() => homePage.value?.seo?.canonicalUrl || fallbackCanonical)
const seoOgImage = computed(() => homePage.value?.seo?.ogImage || undefined)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: computed(() => homePage.value?.seo?.description || fallbackOgDescription),
  ogImage: seoOgImage,
  ogType: 'website',
  ogLocale: 'en_GB'
})

useHead({
  link: computed(() => [{ rel: 'canonical', href: seoCanonical.value }]),
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        name: SITE_SETTINGS.value.companyName,
        legalName: SITE_SETTINGS.value.legalName,
        url: 'https://www.ukbusinessexperts.com/',
        logo: 'https://www.ukbusinessexperts.com/favicon.svg',
        image: 'https://www.ukbusinessexperts.com/img/photos/hero-london.jpg',
        email: SITE_SETTINGS.value.email,
        telephone: SITE_SETTINGS.value.telephone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '124 City Road',
          addressLocality: 'London',
          postalCode: 'EC1V 2NX',
          addressCountry: 'GB'
        },
        openingHours: 'Mo-Fr 09:00-18:00',
        priceRange: '£299 - €7,010'
      })
    }
  ]
})
</script>

<template>
  <div>
    <HomeHeroLeadForm />
    <HomeTrustStrip />
    <HomeUkPackages />
    <HomeBankingAndPortalBand />
    <HomeCountryCards />
    <HomeCountryQuiz />
    <HomeWhoWeServe />
    <HomeServicesGrid />
    <HomeHowItWorks />
    <HomeAccountingHighlight />
    <HomeLondonAddressBand />
    <HomeCommodityCodesBand />
    <HomeAboutSection />
    <HomeBlogCarousel />
    <HomeFaqAccordion />
  </div>
</template>
