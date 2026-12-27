import { BLOG_POSTS, JURISDICTIONS } from '~/data/mockData'

interface SitemapEntry {
  loc: string
  lastmod?: string | null
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const rawSiteUrl = (config.public.siteUrl || 'https://www.ukbusinessexperts.com').replace(/\/$/, '')
  const siteUrl = rawSiteUrl.replace(/^https?:\/\/ukbusinessexperts\.com$/i, 'https://www.ukbusinessexperts.com')

  const staticRoutes = [
    '/',
    '/about',
    '/how-it-works',
    '/pricing',
    '/advisory',
    '/company-formation',
    '/company-formation/uk-resident',
    '/company-formation/non-resident',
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
    '/nominee-director-services',
    '/blog',
    '/faq',
    '/contact',
    '/terms',
    '/privacy',
    '/refund-policy',
    '/cookie-policy',
    '/disclaimer'
  ]

  const entriesByLoc = new Map<string, SitemapEntry>()
  for (const path of staticRoutes) {
    entriesByLoc.set(path, { loc: path })
  }

  let loadedFromApi = false
  if (config.apiBase) {
    try {
      const data = await $fetch<{ urls?: SitemapEntry[] }>(`${config.apiBase}/sitemap-urls`, {
        timeout: 4000
      })
      if (Array.isArray(data.urls) && data.urls.length > 0) {
        loadedFromApi = true
        for (const item of data.urls) {
          if (!item?.loc || item.loc === '/thank-you') continue
          const normalizedLoc = item.loc.startsWith('/') ? item.loc : `/${item.loc}`
          entriesByLoc.set(normalizedLoc, {
            loc: normalizedLoc,
            lastmod: item.lastmod || null
          })
        }
      }
    } catch {
      // Fallback to local static + mockData routes below
    }
  }

  if (!loadedFromApi) {
    for (const j of JURISDICTIONS) {
      const loc = `/jurisdictions/${j.slug}`
      entriesByLoc.set(loc, { loc })
    }
    for (const p of BLOG_POSTS) {
      const loc = `/blog/${p.slug}`
      entriesByLoc.set(loc, { loc, lastmod: p.publishedAt || null })
    }
  }

  const urlNodes = Array.from(entriesByLoc.values()).map((entry) => {
    const locTag = `<loc>${escapeXml(`${siteUrl}${entry.loc}`)}</loc>`
    const lastmodTag = entry.lastmod ? `<lastmod>${escapeXml(entry.lastmod)}</lastmod>` : ''
    return `  <url>${locTag}${lastmodTag}</url>`
  })

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes.join('\n')}
</urlset>`

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return xml
})
