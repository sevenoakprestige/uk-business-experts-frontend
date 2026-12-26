<script setup lang="ts">
import { FAQS as FALLBACK_FAQS } from '~/data/mockData'

const { settings: SITE_SETTINGS } = await useSiteBootstrap()

const api = useApi()
const { data: faqsData } = await useAsyncData('home-faqs', () => api.getFaqs(), {
  default: () => FALLBACK_FAQS
})
const FAQS = computed(() => (faqsData.value?.length ? faqsData.value : FALLBACK_FAQS))

const activeTab = ref<'formation' | 'banking' | 'general'>('formation')

const filteredFaqs = computed(() => {
  if (activeTab.value === 'formation') {
    return FAQS.value.filter(f => f.category === 'Company Formation')
  }
  if (activeTab.value === 'banking') {
    return FAQS.value.filter(f => f.category === 'Banking' || f.category === 'Accounting & Tax')
  }
  return FAQS.value.filter(f => f.category === 'General' || f.category === 'Commodity Codes')
})
</script>

<template>
  <!-- Clean hairline-divider FAQ accordion (ukbusiness1 .faq .acc pattern) -->
  <section id="faq" class="section-spacious bg-canvas-depth border-t border-line">
    <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div class="lg:col-span-4 space-y-4">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          Common questions
        </h2>
        <p class="text-base text-black leading-relaxed">
          Cannot find what you are looking for? Speak directly with our London team.
        </p>
        <div class="space-y-2 pt-2 text-sm font-semibold text-midnight">
          <a :href="SITE_SETTINGS.telephoneHref" class="flex items-center gap-2.5 hover:text-ultramarine transition-colors">
            <span class="w-4 h-4 text-ultramarine">☎</span>
            {{ SITE_SETTINGS.telephone }}
          </a>
          <a :href="`mailto:${SITE_SETTINGS.email}`" class="flex items-center gap-2.5 hover:text-ultramarine transition-colors">
            <span class="w-4 h-4 text-ultramarine">✉</span>
            {{ SITE_SETTINGS.email }}
          </a>
        </div>
        <NuxtLink to="/faq" class="btn-outline !text-sm mt-2">
          View all FAQs →
        </NuxtLink>
      </div>

      <div class="lg:col-span-8">
        <div class="flex flex-wrap gap-4 border-b border-line mb-2" role="tablist" aria-label="FAQ categories">
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'formation'"
            class="pb-3 px-2 text-sm font-semibold border-b-[3px] transition-colors -mb-px"
            :class="activeTab === 'formation' ? 'border-ultramarine text-midnight' : 'border-transparent text-black hover:text-midnight'"
            @click="activeTab = 'formation'"
          >
            Formation
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'banking'"
            class="pb-3 px-2 text-sm font-semibold border-b-[3px] transition-colors -mb-px"
            :class="activeTab === 'banking' ? 'border-ultramarine text-midnight' : 'border-transparent text-black hover:text-midnight'"
            @click="activeTab = 'banking'"
          >
            Banking &amp; tax
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeTab === 'general'"
            class="pb-3 px-2 text-sm font-semibold border-b-[3px] transition-colors -mb-px"
            :class="activeTab === 'general' ? 'border-ultramarine text-midnight' : 'border-transparent text-black hover:text-midnight'"
            @click="activeTab = 'general'"
          >
            Working with us &amp; Trade
          </button>
        </div>

        <div class="divide-y divide-line">
          <details
            v-for="(faq, idx) in filteredFaqs"
            :key="faq.id"
            :open="idx === 0"
            class="group"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-sans text-[17px] font-bold text-midnight hover:text-ultramarine transition-colors">
              <span>{{ faq.question }}</span>
              <span
                class="shrink-0 w-7 h-7 rounded-full bg-surface text-midnight flex items-center justify-center text-base font-bold transition-transform duration-200 group-open:rotate-45 group-open:bg-ultramarine-soft group-open:text-ultramarine"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p class="pb-5 pr-10 text-sm sm:text-[15px] text-black leading-relaxed">
              {{ faq.answer }}
            </p>
          </details>
        </div>
      </div>
    </div>
  </section>
</template>
