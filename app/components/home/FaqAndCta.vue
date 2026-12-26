<script setup lang="ts">
import { FAQS as FALLBACK_FAQS } from '~/data/mockData'

const props = withDefaults(defineProps<{ showFaq?: boolean }>(), {
  showFaq: true
})

const api = useApi()
const { settings: SITE_SETTINGS } = await useSiteBootstrap()
const { data: faqsData } = await useAsyncData(
  'home-faqs-cta',
  () => (props.showFaq ? api.getFaqs() : Promise.resolve([])),
  { default: () => (props.showFaq ? FALLBACK_FAQS : []) }
)
const FAQS = computed(() => (faqsData.value?.length ? faqsData.value : FALLBACK_FAQS))

const homeFaqs = computed(() => FAQS.value.slice(0, 6))
</script>

<template>
  <!-- Accessible FAQ Accordion -->
  <section v-if="showFaq" id="faq" class="section-spacious bg-surface border-t border-line">
    <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div class="lg:col-span-4 space-y-4">
        
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          Straight answers before you instruct us
        </h2>
        <p class="text-base text-black leading-relaxed">
          Clear explanations on non-resident eligibility, timelines, banking, and tax compliance.
        </p>
        <NuxtLink to="/faq" class="btn-outline !text-sm">
          View all FAQs →
        </NuxtLink>
      </div>

      <div class="lg:col-span-8 space-y-3">
        <details
          v-for="(faq, idx) in homeFaqs"
          :key="faq.id"
          :open="idx === 0"
          class="group rounded-xl border border-line bg-white px-6 py-4 transition-colors open:border-ultramarine"
        >
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-base font-semibold text-midnight hover:text-ultramarine">
            <span>{{ faq.question }}</span>
            <span class="w-7 h-7 rounded-full bg-surface border border-line flex items-center justify-center text-midnight font-bold shrink-0 group-open:rotate-45 transition-transform">+</span>
          </summary>
          <p class="mt-3 pt-3 border-t border-line/70 text-sm text-black leading-relaxed">
            {{ faq.answer }}
          </p>
        </details>
      </div>
    </div>
  </section>

  <!-- Midnight + Champagne "Speak to an adviser" Band (Zero Red) -->
  <section class="bg-midnight-deep text-white py-20 border-t border-white/10">
    <div class="container-site flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
      <div class="max-w-2xl space-y-3">
        
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-white">
          Ready to confirm your jurisdiction and written quote?
        </h2>
        <p class="text-base text-white leading-relaxed">
          Speak directly with our advisory team by consultation form, telephone, or WhatsApp — no obligation and no hidden government markups.
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3.5 shrink-0">
        <NuxtLink to="/contact" class="btn-primary !px-7 !py-3.5">
          Book free consultation →
        </NuxtLink>
        <a
          :href="SITE_SETTINGS.whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-champagne !px-6 !py-3.5"
        >
          WhatsApp {{ SITE_SETTINGS.whatsapp }}
        </a>
      </div>
    </div>
  </section>
</template>
