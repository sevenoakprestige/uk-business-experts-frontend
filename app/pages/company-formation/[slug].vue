<script setup lang="ts">
const route = useRoute()
const api = useApi()
const slug = String(route.params.slug || '')

const { data } = await useAsyncData(`formation-dynamic-${slug}`, () =>
  api.getFormationSubpage(slug, null)
)

if (!data.value) {
  throw createError({ statusCode: 404, statusMessage: 'Formation page not found' })
}

const page = computed(() => data.value!)

useSeoMeta({
  title: () => page.value.seoTitle || page.value.title,
  description: () => page.value.seoDescription || page.value.subtitle || '',
  ogTitle: () => page.value.seoTitle || page.value.title,
  ogDescription: () => page.value.seoDescription || page.value.subtitle || ''
})

const templateProps = computed(() => {
  const s = page.value
  return {
    breadcrumbLabel: s.breadcrumbLabel || s.title,
    title: s.title,
    subtitle: s.subtitle || '',
    highlights: Array.isArray(s.highlights) ? s.highlights : [],
    facts: Array.isArray(s.facts) ? s.facts : [],
    pillarsHeading: 'Key Benefits & Scope',
    pillarsSubtitle: s.subtitle || '',
    pillars: Array.isArray(s.pillars) ? s.pillars : [],
    requirementsTitle: 'What we need to get started',
    requirements: Array.isArray(s.requirements) ? s.requirements : [],
    deliverablesTitle: 'What is included',
    deliverables: Array.isArray(s.deliverables) ? s.deliverables : [],
    plansHeading: 'Available Packages',
    plansSubtitle: 'Transparent fixed-fee options with no hidden charges.',
    plans: Array.isArray(s.plans) ? s.plans : [],
    faqsHeading: 'Frequently Asked Questions',
    faqs: Array.isArray(s.faqs) ? s.faqs : []
  }
})
</script>

<template>
  <FormationSubpageTemplate v-bind="templateProps" />
</template>
