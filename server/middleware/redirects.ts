import { defineEventHandler, sendRedirect } from 'h3'

interface BootstrapRedirect {
  sourcePath: string
  targetPath: string
  statusCode: number
}

export default defineEventHandler(async (event) => {
  const rawUrl = event.path || '/'
  const [pathname = '/', search = ''] = rawUrl.split('?')

  if (
    pathname.startsWith('/_nuxt') ||
    pathname.startsWith('/__nuxt') ||
    pathname.startsWith('/api') ||
    /\.[a-z0-9]{2,5}$/i.test(pathname)
  ) {
    return
  }

  const config = useRuntimeConfig(event)
  const apiBase = (config.apiBase || config.public.apiBase || 'http://127.0.0.1:8000/api/v1').replace(/\/+$/, '')

  try {
    const data = await $fetch<{ redirects?: BootstrapRedirect[] }>(`${apiBase}/bootstrap`, {
      timeout: 2000
    })

    const redirects = data?.redirects ?? []
    if (!redirects.length) return

    const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)
    const current = normalize(pathname)

    const match = redirects.find(r => normalize(r.sourcePath) === current)
    if (!match) return

    const isExternal = /^https?:\/\//i.test(match.targetPath)
    if (!isExternal && normalize(match.targetPath) === current) return

    const target = search && !match.targetPath.includes('?')
      ? `${match.targetPath}?${search}`
      : match.targetPath

    return sendRedirect(event, target, match.statusCode === 302 ? 302 : 301)
  } catch {
    // Allow normal rendering if backend is temporarily unreachable
  }
})
