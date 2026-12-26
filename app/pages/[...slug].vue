<script setup lang="ts">
import { shallowRef } from 'vue'

const route = useRoute()
const router = useRouter()
const { redirects } = await useSiteBootstrap()

const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)
const current = normalize(route.path)

// 1. If current path is a redirect source, perform the redirect
const sourceMatch = redirects.value.find(r => normalize(r.sourcePath) === current)
if (sourceMatch) {
  const isExternal = /^https?:\/\//i.test(sourceMatch.targetPath)
  if (isExternal || normalize(sourceMatch.targetPath) !== current) {
    await navigateTo(sourceMatch.targetPath, {
      redirectCode: sourceMatch.statusCode === 302 ? 302 : 301,
      external: isExternal
    })
  }
}

// 2. If current path is the target of a redirect from an existing Nuxt route
// (e.g. /pricing -> /price), dynamically render that source page at the new URL
const matchedComponent = shallowRef<any>(null)
const aliasMatch = redirects.value.find(
  r => !/^https?:\/\//i.test(r.targetPath) && normalize(r.targetPath) === current
)

if (aliasMatch) {
  const resolved = router.resolve(aliasMatch.sourcePath)
  const record = resolved.matched[resolved.matched.length - 1]
  if (record && record.path !== '/:slug(.*)*') {
    const raw = record.components?.default as any
    if (typeof raw === 'function') {
      const mod = await raw()
      matchedComponent.value = mod?.default || mod
    } else if (raw) {
      matchedComponent.value = raw
    }
  }
}

const advisoryProps = shallowRef<Record<string, any> | null>(null)

if (!matchedComponent.value) {
  const slug = current.replace(/^\//, '')
  if (slug && !slug.includes('/')) {
    const api = useApi()
    const { data: dynamicService } = await useAsyncData(
      `dynamic-advisory-${slug}`,
      () => api.getAdvisoryBySlug(slug, null)
    )
    if (dynamicService.value) {
      const s = dynamicService.value
      useSeoMeta({
        title: s.seoTitle || s.heroTitle || s.title,
        description: s.seoDescription || s.heroSubtitle || s.shortDesc || ''
      })
      advisoryProps.value = {
        eyebrow: s.eyebrow || undefined,
        title: s.heroTitle || s.title,
        subtitle: s.heroSubtitle || s.shortDesc || '',
        pillarsEyebrow: s.pillarsEyebrow || undefined,
        pillarsHeading: s.pillarsHeading || 'Key Deliverables',
        pillars: Array.isArray(s.pillars) ? s.pillars : [],
        bandEyebrow: s.bandEyebrow || undefined,
        bandTitle: s.bandTitle || s.title,
        bandSubtitle: s.bandSubtitle || s.shortDesc || '',
        bandBullets: Array.isArray(s.bandBullets) ? s.bandBullets : [],
        plansEyebrow: s.plansEyebrow || undefined,
        plansHeading: s.plansHeading || 'Pricing & Scope',
        plans: Array.isArray(s.plans) ? s.plans : [],
        stepsEyebrow: s.stepsEyebrow || undefined,
        stepsHeading: s.stepsHeading || 'How It Works',
        steps: Array.isArray(s.steps) ? s.steps : [],
        faqsEyebrow: s.faqsEyebrow || undefined,
        faqsHeading: s.faqsHeading || 'Frequently Asked Questions',
        faqs: Array.isArray(s.faqs) ? s.faqs : []
      }
    }
  }
}

if (!matchedComponent.value && !advisoryProps.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found'
  })
}
</script>

<template>
  <component :is="matchedComponent" v-if="matchedComponent" />
  <AdvisoryPageTemplate v-else-if="advisoryProps" v-bind="advisoryProps" />
</template>
