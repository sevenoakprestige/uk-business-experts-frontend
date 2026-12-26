<script setup lang="ts">
import { FAQS as FALLBACK_FAQS } from '~/data/mockData'

const api = useApi()
const { data: faqsData } = await useAsyncData('faq-page', () => api.getFaqs(), {
  default: () => FALLBACK_FAQS
})
const FAQS = computed(() => (faqsData.value?.length ? faqsData.value : FALLBACK_FAQS))

const query = ref('')
const selectedCategory = ref<string>('All')
const categories = ['All', 'Company Formation', 'Banking', 'Accounting & Tax', 'Commodity Codes', 'General']

const filteredFaqs = computed(() => {
  return FAQS.value.filter((item) => {
    const matchesCat = selectedCategory.value === 'All' || item.category === selectedCategory.value
    const q = query.value.trim().toLowerCase()
    const matchesQuery = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)
    return matchesCat && matchesQuery
  })
})

useSeoMeta({
  title: 'Frequently Asked Questions | UK Business Experts',
  description: 'Answers to common questions on non-resident UK & international company formation, business banking, accounting, and UK commodity codes.'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.value.map(f => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer }
        }))
      })
    }
  ]
})
</script>

<template>
  <div>
    <CommonPageHeader
      eyebrow="Help & Guidance"
      title="Frequently asked questions"
      subtitle="Clear, straightforward answers on non-resident incorporation, banking, tax compliance, and timelines."
    />

    <section class="section-spacious bg-canvas-depth">
      <div class="container-site max-w-4xl space-y-8">
        <div class="flex flex-col sm:flex-row gap-4 justify-between">
          <search class="flex-1">
            <label for="faq-search" class="sr-only">Search FAQs</label>
            <input
              id="faq-search"
              v-model="query"
              type="search"
              placeholder="Search questions (e.g. non-resident, bank, VAT, timeline)..."
              class="w-full rounded-lg border border-line px-4 py-2.5 text-sm text-black focus:border-ultramarine focus:outline-none"
            >
          </search>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors"
            :class="selectedCategory === cat ? 'bg-midnight text-white border-midnight' : 'bg-surface text-midnight border-line'"
            @click="selectedCategory = cat"
          >
            {{ cat }}
          </button>
        </div>

        <div class="space-y-3">
          <details
            v-for="(faq, idx) in filteredFaqs"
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
      </div>
    </section>

    <HomeFaqAndCta :show-faq="false" />
  </div>
</template>
