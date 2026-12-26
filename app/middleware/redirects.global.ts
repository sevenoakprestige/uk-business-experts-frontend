export default defineNuxtRouteMiddleware(async (to) => {
  const { redirects } = await useSiteBootstrap()
  if (!redirects.value.length) return

  const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)
  const current = normalize(to.path)

  const match = redirects.value.find(r => normalize(r.sourcePath) === current)
  if (!match) return

  const isExternal = /^https?:\/\//i.test(match.targetPath)
  if (!isExternal && normalize(match.targetPath) === current) return

  return navigateTo(match.targetPath, {
    redirectCode: match.statusCode === 302 ? 302 : 301,
    external: isExternal
  })
})
