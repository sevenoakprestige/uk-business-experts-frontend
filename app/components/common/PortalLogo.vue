<script setup lang="ts">
withDefaults(
  defineProps<{
    dark?: boolean
    showSubtext?: boolean
  }>(),
  {
    dark: false,
    showSubtext: true
  }
)
</script>

<template>
  <NuxtLink to="/" class="inline-flex items-center gap-3 shrink-0 group" aria-label="UK Business Experts home">
    <span
      class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03]"
      :class="dark ? 'bg-white' : 'bg-surface border border-line'"
    >
      <svg class="w-8 h-8" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M11 49h42" stroke="#0A2240" stroke-width="5.2" stroke-linecap="square" />
        <path d="M16 49V29c0-8.837 7.163-16 16-16s16 7.163 16 16v20" stroke="#0A2240" stroke-width="5.2" stroke-linecap="butt" />
        <path d="M25 49V31c0-3.866 3.134-7 7-7s7 3.134 7 7v18H25z" fill="#1D39F5" />
      </svg>
    </span>
    <span class="flex flex-col leading-tight">
      <strong
        class="font-sans text-[15px] sm:text-[17px] font-bold tracking-tight"
        :class="dark ? 'text-white' : 'text-midnight'"
      >
        UK Business Experts
      </strong>
      <small
        v-if="showSubtext"
        class="text-[10px] sm:text-[11px] font-medium tracking-wider uppercase"
        :class="dark ? 'text-champagne' : 'text-black'"
      >
        Corporate Advisory · London
      </small>
    </span>
  </NuxtLink>
</template>
