export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)
  const rawSiteUrl = (config.public.siteUrl || 'https://www.ukbusinessexperts.com').replace(/\/$/, '')
  const siteUrl = rawSiteUrl.replace(/^https?:\/\/ukbusinessexperts\.com$/i, 'https://www.ukbusinessexperts.com')

  setHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return `User-agent: *\nAllow: /\nDisallow: /thank-you\n\nSitemap: ${siteUrl}/sitemap.xml\n`
})
