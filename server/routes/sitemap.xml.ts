import { BLOG_POSTS, JURISDICTIONS } from '~/data/mockData'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = (config.public.siteUrl || 'https://ukbusinessexperts.com').replace(/\/$/, '')

  const staticRoutes = [
    '/',
    '/about',
    '/how-it-works',
    '/pricing',
    '/advisory',
    '/company-formation',
    '/company-formation/holding-companies',
    '/company-formation/overseas-subsidiaries',
    '/company-formation/london-office-address',
    '/company-formation/confirmation-statement',
    '/jurisdictions',
    '/bank-account-assistance',
    '/tax-accounting-compliance',
    '/bookkeeping',
    '/vat-compliance',
    '/corporate-services',
    '/commodity-code-classification',
    '/blog',
    '/faq',
    '/contact',
    '/terms',
    '/privacy',
    '/refund-policy',
    '/cookie-policy',
    '/disclaimer'
  ]

  let jurisdictionSlugs = JURISDICTIONS.map(j => j.slug)
  let blogSlugs = BLOG_POSTS.map(p => p.slug)

  // Ready to pull dynamic URLs from Laravel API when configured
  if (config.apiBase && !config.apiBase.includes('127.0.0.1:8000')) {
    try {
      const data = await $fetch<{ jurisdictions?: string[]; blog?: string[] }>(`${config.apiBase}/sitemap-data`)
      if (data.jurisdictions?.length) jurisdictionSlugs = data.jurisdictions
      if (data.blog?.length) blogSlugs = data.blog
    } catch {
      // Fallback to local static routes
    }
  }

  const allUrls = [
    ...staticRoutes,
    ...jurisdictionSlugs.map(slug => `/jurisdictions/${slug}`),
    ...blogSlugs.map(slug => `/blog/${slug}`)
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map(path => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')}
</urlset>`

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
