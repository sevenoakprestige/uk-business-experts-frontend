<script setup lang="ts">
import type { FaqItem } from '~/types'

withDefaults(
  defineProps<{
    items: FaqItem[]
    groupName?: string
  }>(),
  {
    groupName: 'faq-group'
  }
)
</script>

<template>
  <div class="divide-y divide-line rounded-xl border border-line bg-white">
    <details
      v-for="item in items"
      :key="item.id"
      :name="groupName"
      class="group p-5 sm:p-6 open:bg-surface/40 transition-colors"
    >
      <summary class="flex cursor-pointer list-none items-center justify-between gap-4 font-sans text-base sm:text-lg font-bold text-midnight hover:text-ultramarine select-none">
        <span>{{ item.question }}</span>
        <span class="w-7 h-7 rounded-full bg-surface border border-line flex items-center justify-center text-midnight font-bold shrink-0 group-open:rotate-45 transition-transform">+</span>
      </summary>
      <div class="pt-3 pr-8 text-sm sm:text-base text-black leading-relaxed">
        {{ item.answer }}
      </div>
    </details>
  </div>
</template>
