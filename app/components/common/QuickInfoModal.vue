<script setup lang="ts">
export interface QuickInfoItem {
  eyebrow: string
  title: string
  price?: string
  summary: string
  bullets: string[]
  ctaLabel: string
  ctaTo: string
}

const props = defineProps<{
  item: QuickInfoItem | null
}>()

const emit = defineEmits<{
  close: []
}>()

onMounted(() => {
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && props.item) emit('close')
  }
  window.addEventListener('keydown', onKeyDown)
  onUnmounted(() => window.removeEventListener('keydown', onKeyDown))
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="item"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight-deep/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="'quick-info-title'"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-lg rounded-2xl bg-white border border-line shadow-elevated overflow-hidden">
        <div class="bg-midnight text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            
            <h3 id="quick-info-title" class="mt-1 font-display text-xl font-normal text-white">
              {{ item.title }}
            </h3>
          </div>
          <button
            type="button"
            class="w-8 h-8 rounded-md bg-white/10 text-white hover:bg-white/20 flex items-center justify-center text-lg leading-none"
            aria-label="Close modal"
            @click="emit('close')"
          >
            ×
          </button>
        </div>

        <div class="p-6 space-y-4">
          <div v-if="item.price" class="inline-flex items-center rounded-full bg-champagne-soft border border-champagne/50 px-3 py-1 text-xs font-bold text-midnight">
            {{ item.price }}
          </div>
          <p class="text-sm text-black leading-relaxed">
            {{ item.summary }}
          </p>
          <ul class="space-y-2 text-sm text-black">
            <li v-for="b in item.bullets" :key="b" class="flex items-start gap-2.5">
              <span class="text-ok font-bold shrink-0 mt-0.5">✓</span>
              <span>{{ b }}</span>
            </li>
          </ul>

          <div class="pt-4 border-t border-line flex flex-wrap items-center justify-end gap-3">
            <button type="button" class="btn-outline !py-2 !px-4 !text-xs" @click="emit('close')">
              Close
            </button>
            <NuxtLink :to="item.ctaTo" class="btn-primary !py-2 !px-5 !text-xs" @click="emit('close')">
              {{ item.ctaLabel }} →
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
