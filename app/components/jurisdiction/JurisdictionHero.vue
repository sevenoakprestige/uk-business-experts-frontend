<script setup lang="ts">
import type { Jurisdiction } from '~/types'

defineProps<{
  jurisdiction: Jurisdiction
}>()
</script>

<template>
  <section class="relative bg-midnight text-white py-16 lg:py-20 overflow-hidden border-b border-white/10">
    <img :src="jurisdiction.photoUrl" alt="" aria-hidden="true" class="absolute inset-0 w-full h-full object-cover opacity-55">
    <div aria-hidden="true" class="absolute inset-0 bg-gradient-to-r from-midnight-deep/85 via-midnight/55 to-midnight/25" />
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(29,57,245,0.16),transparent_52%)]" />
    <CommonPortalLineArt variant="dark" position="right" />

    <div class="relative container-site space-y-8">
      <!-- Top Country Identity Header -->
      <div class="space-y-4 pb-6 border-b border-white/15">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-white/80">
          <NuxtLink to="/jurisdictions" class="hover:text-white transition-colors">Countries</NuxtLink>
          <span aria-hidden="true">/</span>
          <span>{{ jurisdiction.region }}</span>
          <span aria-hidden="true">/</span>
          <span class="text-champagne font-semibold">{{ jurisdiction.name }}</span>
        </nav>

        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div class="flex items-center gap-4">
            <img
              :src="`/img/flags/${jurisdiction.flagCode}.svg`"
              :alt="`${jurisdiction.name} flag`"
              width="52"
              height="36"
              class="w-13 h-9 rounded-md border border-white/30 object-cover shadow-md shrink-0"
            >
            <div>
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="font-display text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-none tracking-tight">
                  {{ jurisdiction.name }}
                </span>
                <span class="rounded-full bg-white/10 border border-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-champagne">
                  {{ jurisdiction.region }}
                </span>
              </div>
              <p class="text-xs font-semibold uppercase tracking-[0.14em] text-champagne/95 mt-1.5">
                {{ jurisdiction.officialName }}
              </p>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <div class="rounded-xl bg-white/[0.07] backdrop-blur-sm border border-white/15 px-4 py-2 text-xs">
              <span v-if="!jurisdiction.startingPrice.toLowerCase().startsWith('from')" class="text-white/75 mr-1.5">From</span>
              <strong class="font-sans text-sm font-bold text-white tabular-nums">{{ jurisdiction.startingPrice }}</strong>
            </div>
            <a href="#packages" class="btn-champagne !py-2.5 !px-4 !text-xs">
              View packages ↓
            </a>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-7 space-y-5">
          <h1 class="font-display text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            {{ jurisdiction.seo.h1 }}
          </h1>
        <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
          {{ jurisdiction.heroSubtitle }}
        </p>

        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-white pt-1">
          <li v-for="h in jurisdiction.highlights" :key="h" class="flex items-start gap-2.5">
            <span class="text-champagne font-bold mt-0.5 shrink-0">✓</span>
            <span>{{ h }}</span>
          </li>
        </ul>

        <!-- Country Key Facts Strip -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div class="rounded-xl bg-white/[0.05] backdrop-blur-sm border border-white/10 px-4 py-3">
            <p class="text-[11px] text-white">Starting fee</p>
            <p class="font-sans text-base font-bold text-white mt-0.5 tabular-nums">{{ jurisdiction.startingPrice }}</p>
          </div>
          <div class="rounded-xl bg-white/[0.05] backdrop-blur-sm border border-white/10 px-4 py-3">
            <p class="text-[11px] text-white">Timeline</p>
            <p class="font-sans text-base font-bold text-white mt-0.5">{{ jurisdiction.timeline }}</p>
          </div>
          <div class="rounded-xl bg-white/[0.05] backdrop-blur-sm border border-white/10 px-4 py-3">
            <p class="text-[11px] text-white">Incorporation</p>
            <p class="font-sans text-base font-bold text-white mt-0.5">
              {{ jurisdiction.slug === 'germany' ? 'Via Power of Attorney' : (jurisdiction.slug === 'united-arab-emirates' || jurisdiction.slug === 'estonia' ? 'Company Online*' : '100% Remote') }}
            </p>
          </div>
          <div class="rounded-xl bg-white/[0.05] backdrop-blur-sm border border-white/10 px-4 py-3">
            <p class="text-[11px] text-white">Currency</p>
            <p class="font-sans text-base font-bold text-white mt-0.5">{{ jurisdiction.currency }}</p>
          </div>
        </div>
      </div>

      <div class="lg:col-span-5 space-y-4">
        <div
          v-if="jurisdiction.heroCard"
          class="rounded-2xl bg-canvas text-midnight border border-line border-t-4 border-t-ultramarine p-5 sm:p-6 shadow-elevated space-y-4"
        >
          <div class="flex items-start justify-between gap-3 border-b border-line pb-3">
            <div>
              <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-ultramarine">
                {{ jurisdiction.heroCard.eyebrow }}
              </p>
              <p class="font-display text-xl sm:text-2xl font-normal text-midnight mt-0.5">
                {{ jurisdiction.heroCard.title }}
              </p>
              <p class="text-[11px] uppercase tracking-[0.08em] text-black/70 mt-0.5">
                {{ jurisdiction.heroCard.subtitle }}
              </p>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 text-xs">
            <div
              v-for="row in jurisdiction.heroCard.rows"
              :key="row.label"
              class="rounded-lg bg-white border border-line px-3 py-2"
            >
              <p class="text-[10px] uppercase tracking-wider text-black/65">{{ row.label }}</p>
              <p class="font-semibold text-midnight mt-0.5 tabular-nums">{{ row.value }}</p>
            </div>
          </div>

          <ul v-if="jurisdiction.heroCard.steps?.length" class="space-y-2 pt-1 text-xs">
            <li
              v-for="step in jurisdiction.heroCard.steps"
              :key="step.label"
              class="flex items-center justify-between gap-3"
            >
              <span class="flex items-center gap-2 text-midnight font-medium">
                <span
                  class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                  :class="step.live ? 'bg-ok text-white' : 'bg-ultramarine text-white'"
                >✓</span>
                <span>{{ step.label }}</span>
              </span>
              <span
                class="text-[10px] font-bold uppercase tracking-wider shrink-0"
                :class="step.live ? 'text-ok' : 'text-black/60'"
              >{{ step.badge }}</span>
            </li>
          </ul>

          <p v-if="jurisdiction.heroCard.note" class="text-[11px] text-black/75 leading-relaxed pt-2 border-t border-line">
            {{ jurisdiction.heroCard.note }}
          </p>
        </div>

        <div
          v-else
          class="rounded-2xl bg-canvas text-midnight border border-line border-t-4 border-t-ultramarine p-5 sm:p-6 shadow-elevated space-y-4"
        >
          <div class="border-b border-line pb-3">
            <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-ultramarine">
              {{ jurisdiction.region }} · {{ jurisdiction.name }}
            </p>
            <p class="font-display text-xl sm:text-2xl font-normal text-midnight mt-0.5">
              {{ jurisdiction.officialName }}
            </p>
          </div>
          <div class="grid grid-cols-1 gap-3 text-xs">
            <div class="rounded-lg bg-white border border-line px-3 py-2">
              <p class="text-[10px] uppercase tracking-wider text-black/65">Tax Summary</p>
              <p class="font-medium text-midnight mt-0.5">{{ jurisdiction.formationDetails.taxSummary }}</p>
            </div>
            <div class="rounded-lg bg-white border border-line px-3 py-2">
              <p class="text-[10px] uppercase tracking-wider text-black/65">Residency Rule</p>
              <p class="font-medium text-midnight mt-0.5">{{ jurisdiction.formationDetails.residencyRule }}</p>
            </div>
            <div class="rounded-lg bg-white border border-line px-3 py-2">
              <p class="text-[10px] uppercase tracking-wider text-black/65">Remote Setup</p>
              <p class="font-medium text-midnight mt-0.5">{{ jurisdiction.formationDetails.remoteSetup }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  </section>
</template>
