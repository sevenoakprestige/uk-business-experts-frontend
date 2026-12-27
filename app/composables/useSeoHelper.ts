import { SITE_SETTINGS } from '~/data/mockData'

interface SeoOptions {
  title: string
  description: string
  path?: string
  ogImage?: string
  type?: 'website' | 'article'
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

export function useSeoHelper(options: SeoOptions) {
  const config = useRuntimeConfig()
  const route = useRoute()
  const rawSiteUrl = config.public.siteUrl.replace(/\/$/, '')
  const siteUrl = rawSiteUrl.replace(/^https?:\/\/ukbusinessexperts\.com$/i, 'https://www.ukbusinessexperts.com')
  const canonical = `${siteUrl}${options.path ?? route.path}`
  const ogImage = options.ogImage ? `${siteUrl}${options.ogImage}` : `${siteUrl}/img/photos/hero-london.jpg`

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogType: options.type || 'website',
    ogUrl: canonical,
    ogImage,
    ogLocale: 'en_GB',
    twitterCard: 'summary_large_image'
  })

  const scripts: { type: string; innerHTML: string }[] = []
  if (options.jsonLd) {
    const schemas = Array.isArray(options.jsonLd) ? options.jsonLd : [options.jsonLd]
    for (const schema of schemas) {
      scripts.push({
        type: 'application/ld+json',
        innerHTML: JSON.stringify(schema)
      })
    }
  }

  useHead({
    link: [{ rel: 'canonical', href: canonical }],
    script: scripts
  })
}

export function getOrganizationSchema(siteUrl = 'https://www.ukbusinessexperts.com') {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: SITE_SETTINGS.companyName,
    legalName: SITE_SETTINGS.legalName,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/favicon.svg`,
    image: `${siteUrl}/img/photos/hero-london.jpg`,
    email: SITE_SETTINGS.email,
    telephone: SITE_SETTINGS.telephoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '124 City Road',
      addressLocality: 'London',
      postalCode: 'EC1V 2NX',
      addressCountry: 'GB'
    },
    openingHours: 'Mo-Fr 09:00-18:00',
    priceRange: '£199 - £2,495'
  }
}
