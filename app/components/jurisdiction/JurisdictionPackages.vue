<script setup lang="ts">
import type { Jurisdiction } from '~/types'

defineProps<{
  jurisdiction: Jurisdiction
}>()

const activeView = ref<'packages' | 'details'>('packages')

function billingLabel(cycle: string) {
  if (cycle === 'annual') return '/ year'
  if (cycle === 'monthly') return '/ month'
  return 'one-off'
}
</script>

<template>
  <section id="packages" class="relative overflow-hidden section-spacious bg-canvas-depth">
    <CommonPortalLineArt variant="light" position="right" />
    <div class="relative container-site">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div class="max-w-2xl">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            {{ jurisdiction.seo.h2 }}
          </h2>
          <p class="mt-2 text-sm sm:text-base text-black">
            Transparent formation packages and statutory overview for {{ jurisdiction.name }} ({{ jurisdiction.officialName }}).
          </p>
        </div>

        <div class="inline-flex rounded-lg bg-surface p-1 border border-line self-start" role="tablist" aria-label="Package view">
          <button
            type="button"
            role="tab"
            :aria-selected="activeView === 'packages'"
            class="px-4 py-2 rounded-md text-xs font-semibold transition-colors"
            :class="activeView === 'packages' ? 'bg-midnight text-white' : 'text-midnight hover:text-ultramarine'"
            @click="activeView = 'packages'"
          >
            Formation Packages
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="activeView === 'details'"
            class="px-4 py-2 rounded-md text-xs font-semibold transition-colors"
            :class="activeView === 'details' ? 'bg-midnight text-white' : 'text-midnight hover:text-ultramarine'"
            @click="activeView = 'details'"
          >
            Tax &amp; Residency Summary
          </button>
        </div>
      </div>

      <div
        v-if="activeView === 'packages'"
        class="grid gap-6"
        :class="jurisdiction.packages.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'"
      >
        <article
          v-for="pkg in jurisdiction.packages"
          :key="pkg.id"
          class="relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-200"
          :class="pkg.isPopular
            ? 'border-2 border-ultramarine bg-gradient-to-b from-[#F3F6FF] via-white to-white shadow-[0_12px_32px_-8px_rgba(29,57,245,0.18)]'
            : 'bg-white text-black border border-line hover:border-ultramarine hover:shadow-card'"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <h3 class="font-display text-2xl font-normal text-midnight">
                {{ pkg.name }}
              </h3>
              <span
                v-if="pkg.badge || pkg.isPopular"
                class="rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] shrink-0"
                :class="pkg.isPopular ? 'bg-ultramarine text-white' : 'bg-ultramarine-soft text-ultramarine'"
              >
                {{ pkg.badge || 'Most Popular' }}
              </span>
            </div>
            <p class="text-sm mb-5 text-black">{{ pkg.description }}</p>
            <p class="font-display text-4xl font-normal mb-6 flex items-baseline gap-2 tabular-nums leading-none text-midnight">
              <span>{{ pkg.price }}</span>
              <span class="font-sans text-xs font-normal text-ultramarine">
                {{ billingLabel(pkg.billingCycle) }}
              </span>
            </p>
            <ul class="space-y-2.5 text-sm mb-8 pt-4 border-t border-line">
              <li v-for="(rawFeat, idx) in pkg.features" :key="idx" class="flex items-start gap-2.5">
                <span
                  class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                  :class="!formatFeature(rawFeat).included
                    ? 'bg-surface border border-line text-black/40'
                    : pkg.isPopular
                      ? 'bg-ultramarine text-white'
                      : 'bg-[#E6F4EC] text-ok'"
                >
                  {{ formatFeature(rawFeat).included ? '✓' : '–' }}
                </span>
                <span
                  :class="[
                    formatFeature(rawFeat).bold ? 'font-semibold text-midnight' : 'text-black',
                    !formatFeature(rawFeat).included ? '!text-black/50' : ''
                  ]"
                >{{ formatFeature(rawFeat).text }}</span>
              </li>
            </ul>
          </div>

          <a
            v-if="pkg.stripePaymentLink"
            :href="pkg.stripePaymentLink"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary w-full"
          >
            Order via Stripe →
          </a>
          <NuxtLink
            v-else
            to="/contact"
            class="btn-primary w-full"
          >
            Request Quote →
          </NuxtLink>
        </article>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-6 rounded-2xl bg-surface border border-line p-8">
        <div class="rounded-xl bg-white border border-line p-5">
          <h3 class="font-sans text-xs font-bold uppercase tracking-wider text-ultramarine mb-1.5">Entity Structure</h3>
          <p class="text-base font-semibold text-midnight">{{ jurisdiction.formationDetails.entityType }}</p>
        </div>
        <div class="rounded-xl bg-white border border-line p-5">
          <h3 class="font-sans text-xs font-bold uppercase tracking-wider text-ultramarine mb-1.5">Tax Overview</h3>
          <p class="text-sm text-black leading-relaxed">{{ jurisdiction.formationDetails.taxSummary }}</p>
        </div>
        <div class="rounded-xl bg-white border border-line p-5">
          <h3 class="font-sans text-xs font-bold uppercase tracking-wider text-ultramarine mb-1.5">Residency &amp; Ownership</h3>
          <p class="text-sm text-black leading-relaxed">{{ jurisdiction.formationDetails.residencyRule }}</p>
        </div>
        <div class="rounded-xl bg-white border border-line p-5">
          <h3 class="font-sans text-xs font-bold uppercase tracking-wider text-ultramarine mb-1.5">Remote Setup</h3>
          <p class="text-sm text-black leading-relaxed">{{ jurisdiction.formationDetails.remoteSetup }}</p>
        </div>
      </div>

      <!-- Line-by-line Fee Notes -->
      <div v-if="jurisdiction.feeNotes?.length" class="mt-8 rounded-xl bg-surface border border-line p-5 sm:p-6">
        <p class="text-xs font-bold uppercase tracking-wider text-ultramarine mb-2.5">Fee &amp; Compliance Notes</p>
        <ul class="space-y-1.5 text-xs sm:text-sm text-black">
          <li v-for="note in jurisdiction.feeNotes" :key="note" class="flex items-start gap-2">
            <span class="text-ultramarine font-bold shrink-0">•</span>
            <span>{{ note }}</span>
          </li>
        </ul>
      </div>

      <!-- Jurisdiction Route / State / Entity Comparison Table -->
      <div v-if="jurisdiction.comparison" class="mt-12 space-y-4">
        <div class="max-w-2xl">
          <h3 class="font-display text-2xl sm:text-3xl font-normal text-midnight">{{ jurisdiction.comparison.heading }}</h3>
          <p v-if="jurisdiction.comparison.subtitle" class="mt-1.5 text-sm text-black">
            {{ jurisdiction.comparison.subtitle }}
          </p>
        </div>

        <p class="sm:hidden text-xs text-black">Swipe horizontally to view all columns →</p>
        <div class="overflow-x-auto rounded-2xl border border-line shadow-card">
          <table class="w-full min-w-[580px] text-left border-collapse text-sm">
            <thead>
              <tr class="bg-surface border-b border-line text-xs font-semibold uppercase tracking-wider text-midnight">
                <th v-for="col in jurisdiction.comparison.columns" :key="col" class="p-4">{{ col }}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-line bg-white">
              <tr v-for="(row, rIdx) in jurisdiction.comparison.rows" :key="rIdx" class="hover:bg-surface/40 transition-colors">
                <td
                  v-for="(cell, cIdx) in row"
                  :key="cIdx"
                  class="p-4"
                  :class="cIdx === 0 ? 'font-display font-normal text-midnight' : 'text-black'"
                >
                  {{ cell }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Guarantee Banner -->
      <div v-if="jurisdiction.guarantee" class="mt-10 rounded-2xl bg-midnight text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div class="space-y-1.5 max-w-2xl">
          <h3 class="font-display text-xl sm:text-2xl font-normal text-champagne">{{ jurisdiction.guarantee.title }}</h3>
          <p class="text-sm text-white leading-relaxed">{{ jurisdiction.guarantee.summary }}</p>
        </div>
        <NuxtLink to="/contact" class="btn-champagne shrink-0">
          Request written quote →
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
