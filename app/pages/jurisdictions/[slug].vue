<script setup lang="ts">
import { useApi } from '~/composables/useApi'

const route = useRoute()
const api = useApi()
const slug = String(route.params.slug || '')

const { data: jurisdiction } = await useAsyncData(`jurisdiction-${slug}`, () =>
  api.getJurisdictionBySlug(slug)
)

if (!jurisdiction.value) {
  throw createError({ statusCode: 404, statusMessage: 'Jurisdiction not found' })
}

const j = computed(() => jurisdiction.value!)

useSeoMeta({
  title: () => j.value.seo?.title || j.value.name,
  description: () => j.value.seo?.description || j.value.summary,
  ogTitle: () => j.value.seo?.title || j.value.name,
  ogDescription: () => j.value.seo?.description || j.value.summary
})

useHead({
  link: () => [{ rel: 'canonical', href: `https://ukbusinessexperts.com/jurisdictions/${j.value.slug}` }],
  script: () => [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: `${j.value.name} Company Formation`,
        provider: { '@type': 'Organization', name: 'UK Business Experts Ltd' },
        areaServed: j.value.name,
        description: j.value.seo?.description || j.value.summary
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://ukbusinessexperts.com/' },
          { '@type': 'ListItem', position: 2, name: 'Jurisdictions', item: 'https://ukbusinessexperts.com/jurisdictions' },
          { '@type': 'ListItem', position: 3, name: j.value.name, item: `https://ukbusinessexperts.com/jurisdictions/${j.value.slug}` }
        ]
      })
    },
    ...(j.value.faqs?.length
      ? [{
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: j.value.faqs.map(f => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer }
            }))
          })
        }]
      : [])
  ]
})
</script>

<template>
  <div v-if="j">
    <JurisdictionHero :jurisdiction="j" />
    <JurisdictionPackages :jurisdiction="j" />
    <JurisdictionDetails :jurisdiction="j" />

    <section v-if="j.faqs.length" class="section-spacious bg-canvas-depth">
      <div class="container-site max-w-3xl space-y-4">
        <h2 class="font-display text-2xl sm:text-3xl font-normal text-midnight mb-6">
          {{ j.name }} Formation FAQs
        </h2>
        <details
          v-for="(faq, idx) in j.faqs"
          :key="faq.id"
          :open="idx === 0"
          class="group rounded-xl border border-line bg-white px-6 py-4 hover:border-ultramarine hover:shadow-card transition-all duration-200 open:bg-white open:border-ultramarine"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-base font-semibold text-midnight hover:text-ultramarine">
            <span>{{ faq.question }}</span>
            <span class="w-7 h-7 rounded-full bg-white border border-line flex items-center justify-center text-midnight font-bold shrink-0 group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p class="mt-3 pt-3 border-t border-line/70 text-sm text-black leading-relaxed">{{ faq.answer }}</p>
        </details>
      </div>
    </section>

    <JurisdictionSwitcher :current-slug="j.slug" />
  </div>
</template>
