<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'dark' | 'light'
    position?: 'right' | 'center' | 'left'
  }>(),
  {
    variant: 'dark',
    position: 'right'
  }
)
</script>

<template>
  <svg
    aria-hidden="true"
    viewBox="0 0 720 520"
    fill="none"
    class="pointer-events-none absolute inset-y-0 h-full w-auto select-none"
    :class="[
      position === 'right'
        ? 'right-0 opacity-20'
        : position === 'left'
          ? 'left-0 opacity-20'
          : 'left-1/2 -translate-x-1/2 opacity-15',
      variant === 'dark' ? 'text-white' : 'text-ultramarine'
    ]"
  >
    <!-- Concentric Global Meridian & Latitude Rings -->
    <circle
      cx="490"
      cy="260"
      r="235"
      stroke="currentColor"
      :stroke-opacity="variant === 'dark' ? '0.09' : '0.08'"
      stroke-width="1"
    />
    <circle
      cx="490"
      cy="260"
      r="180"
      stroke="currentColor"
      :stroke-opacity="variant === 'dark' ? '0.11' : '0.09'"
      stroke-width="1"
      stroke-dasharray="5 6"
    />
    <ellipse
      cx="490"
      cy="260"
      rx="105"
      ry="235"
      stroke="currentColor"
      :stroke-opacity="variant === 'dark' ? '0.08' : '0.07'"
      stroke-width="1"
    />
    <ellipse
      cx="490"
      cy="260"
      rx="235"
      ry="88"
      stroke="currentColor"
      :stroke-opacity="variant === 'dark' ? '0.06' : '0.05'"
      stroke-width="1"
      stroke-dasharray="3 5"
    />
    <line
      x1="220"
      y1="260"
      x2="710"
      y2="260"
      stroke="currentColor"
      :stroke-opacity="variant === 'dark' ? '0.08' : '0.07'"
      stroke-width="1"
    />
    <line
      x1="490"
      y1="15"
      x2="490"
      y2="505"
      stroke="currentColor"
      :stroke-opacity="variant === 'dark' ? '0.07' : '0.06'"
      stroke-width="1"
    />

    <!-- Brand Portal Arch Formation -->
    <path
      d="M390 460V235C390 179.772 434.772 135 490 135C545.228 135 590 179.772 590 235V460"
      stroke="#D4AF7A"
      :stroke-opacity="variant === 'dark' ? '0.22' : '0.26'"
      stroke-width="1.25"
    />
    <path
      d="M424 460V242C424 205.549 453.549 176 490 176C526.451 176 556 205.549 556 242V460"
      stroke="currentColor"
      :stroke-opacity="variant === 'dark' ? '0.12' : '0.10'"
      stroke-width="1"
    />

    <!-- Architectural Corner Crosshairs & Coordinate Nodes -->
    <path
      d="M275 88h18M284 79v18"
      stroke="#D4AF7A"
      :stroke-opacity="variant === 'dark' ? '0.28' : '0.32'"
      stroke-width="1.15"
    />
    <circle cx="490" cy="135" r="3" fill="#D4AF7A" :fill-opacity="variant === 'dark' ? '0.35' : '0.40'" />
    <circle cx="315" cy="118" r="2.5" fill="#1D39F5" :fill-opacity="variant === 'dark' ? '0.35' : '0.28'" />
    <circle cx="645" cy="165" r="2.5" fill="#D4AF7A" :fill-opacity="variant === 'dark' ? '0.30' : '0.35'" />
  </svg>
</template>
