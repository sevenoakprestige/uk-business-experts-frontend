<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()

defineProps<{
  eyebrow?: string
  title: string
  subtitle: string
}>()
</script>

<template>
  <section class="hero-midnight py-14 lg:py-20 border-b border-white/10">
    <CommonPortalLineArt variant="dark" position="right" />
    <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
      <div class="lg:col-span-8 space-y-4">
        <h1 class="font-display text-4xl sm:text-5xl lg:text-[54px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
          {{ title }}
        </h1>
        <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
          {{ subtitle }}
        </p>
      </div>

      <div class="lg:col-span-4">
        <slot name="aside">
          <div class="rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/10 p-5 space-y-2.5 text-xs text-white">
            <p class="font-sans text-sm font-bold text-white">{{ SITE_SETTINGS.legalName }}</p>
            <p class="leading-relaxed">124 City Road, London EC1V 2NX · Company No. {{ SITE_SETTINGS.companyNumber }}</p>
            <div class="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <a :href="SITE_SETTINGS.telephoneHref" class="font-semibold text-champagne hover:text-white transition-colors">
                {{ SITE_SETTINGS.telephone }}
              </a>
              <span>{{ SITE_SETTINGS.hours }}</span>
            </div>
          </div>
        </slot>
      </div>
    </div>
  </section>
</template>
