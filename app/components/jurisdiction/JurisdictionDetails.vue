<script setup lang="ts">
import type { Jurisdiction } from '~/types'

defineProps<{
  jurisdiction: Jurisdiction
}>()
</script>

<template>
  <section class="section-spacious bg-surface border-y border-line">
    <div class="container-site grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div class="rounded-2xl bg-white border border-line p-7 sm:p-8 space-y-6">
        <div>
          <h2 class="font-display text-2xl font-normal text-midnight">Requirements &amp; Necessary Documents</h2>
          <p class="mt-1 text-sm text-black">What you need in place before we submit your {{ jurisdiction.name }} filing.</p>
        </div>

        <div>
          <h3 class="font-sans text-xs font-bold uppercase tracking-wider text-ultramarine mb-3">Formation Requirements</h3>
          <ul class="space-y-2.5 text-sm text-black">
            <li v-for="req in jurisdiction.requirements" :key="req" class="flex items-start gap-2.5">
              <span class="w-4 h-4 rounded-full bg-[#E6F4EC] text-ok flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">✓</span>
              <span>{{ req }}</span>
            </li>
          </ul>
        </div>

        <div class="pt-5 border-t border-line">
          <h3 class="font-sans text-xs font-bold uppercase tracking-wider text-ultramarine mb-3">KYC Documents</h3>
          <ul class="space-y-2.5 text-sm text-black">
            <li v-for="doc in jurisdiction.documents" :key="doc" class="flex items-start gap-2.5">
              <span class="w-4 h-4 rounded-full bg-ultramarine-soft text-ultramarine flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">•</span>
              <span>{{ doc }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="rounded-2xl bg-white border border-line p-7 sm:p-8 space-y-6">
        <div>
          <h2 class="font-display text-2xl font-normal text-midnight">Formation Process &amp; Timelines</h2>
          <p class="mt-1 text-sm text-black">Typical registration timeline: <strong class="text-midnight">{{ jurisdiction.timeline }}</strong>.</p>
        </div>

        <div class="space-y-5">
          <div
            v-for="step in jurisdiction.processSteps"
            :key="step.step"
            class="flex items-start gap-4 pb-4 border-b border-line/70 last:border-b-0 last:pb-0"
          >
            <span class="w-8 h-8 rounded-lg bg-midnight text-champagne font-sans text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
              {{ step.step }}
            </span>
            <div class="flex-1 min-w-0">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <h3 class="font-display text-lg font-normal text-midnight">{{ step.title }}</h3>
                <span class="text-xs font-semibold text-ultramarine">{{ step.duration }}</span>
              </div>
              <p class="text-sm text-black mt-1 leading-relaxed">{{ step.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Special Jurisdiction Callout (e.g. ACSP ID Check, Form SS-4 EIN, UAE Visa, HK Banking, German Notary) -->
  <section v-if="jurisdiction.specialCallout" class="hero-midnight section-spacious border-b border-white/10">
    <div class="relative container-site space-y-10">
      <div class="max-w-2xl space-y-3">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-white">
          {{ jurisdiction.specialCallout.heading }}
        </h2>
        <p class="text-base text-white leading-relaxed">
          {{ jurisdiction.specialCallout.description }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="s in jurisdiction.specialCallout.steps"
          :key="s.num"
          class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-6 space-y-2.5"
        >
          <span class="inline-flex w-8 h-8 rounded-lg bg-champagne text-midnight font-sans text-xs font-bold items-center justify-center tabular-nums">
            {{ s.num }}
          </span>
          <h3 class="font-display text-xl font-normal text-white">{{ s.title }}</h3>
          <p class="text-sm text-white leading-relaxed">{{ s.detail }}</p>
        </div>
      </div>

      <p v-if="jurisdiction.specialCallout.note" class="text-xs text-white max-w-3xl leading-relaxed">
        {{ jurisdiction.specialCallout.note }}
      </p>
    </div>
  </section>

  <!-- Tax & Jurisdiction Rules Grid (UAE / Germany) -->
  <section v-if="jurisdiction.taxAndRules" class="section-spacious bg-canvas-depth border-b border-line">
    <div class="container-site space-y-10">
      <div class="max-w-2xl space-y-3">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          {{ jurisdiction.taxAndRules.heading }}
        </h2>
        <p class="text-base text-black leading-relaxed">
          {{ jurisdiction.taxAndRules.subtitle }}
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="fact in jurisdiction.taxAndRules.facts"
          :key="fact.label"
          class="card-premium p-6 space-y-2"
        >
          <p class="font-display text-3xl font-normal text-ultramarine tabular-nums">{{ fact.metric }}</p>
          <h3 class="font-display text-xl font-normal text-midnight">{{ fact.label }}</h3>
          <p class="text-sm text-black leading-relaxed">{{ fact.detail }}</p>
        </div>
      </div>

      <p v-if="jurisdiction.taxAndRules.footerNote" class="text-xs text-black max-w-3xl">
        {{ jurisdiction.taxAndRules.footerNote }}
      </p>
    </div>
  </section>

  <!-- Post-Formation Milestones & Deadlines (UK / US / HK) -->
  <section v-if="jurisdiction.postFormationTimeline" class="section-spacious bg-canvas-depth border-b border-line">
    <div class="container-site space-y-10">
      <div class="max-w-2xl space-y-3">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          {{ jurisdiction.postFormationTimeline.heading }}
        </h2>
        <p class="text-base text-black leading-relaxed">
          {{ jurisdiction.postFormationTimeline.subtitle }}
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div
          v-for="m in jurisdiction.postFormationTimeline.milestones"
          :key="m.time"
          class="card-premium p-5 space-y-2"
        >
          <span class="badge-champagne">{{ m.time }}</span>
          <h3 class="font-display text-lg font-normal text-midnight pt-1">{{ m.title }}</h3>
          <p class="text-xs text-black leading-relaxed">{{ m.detail }}</p>
        </div>
      </div>

      <div
        v-if="jurisdiction.postFormationTimeline.callout"
        class="rounded-2xl bg-surface border border-champagne/40 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div class="space-y-1 max-w-2xl">
          <p class="font-sans text-xs font-bold uppercase tracking-wider text-ultramarine">
            {{ jurisdiction.postFormationTimeline.callout.highlight }}
          </p>
          <p class="text-sm text-black leading-relaxed">
            {{ jurisdiction.postFormationTimeline.callout.text }}
          </p>
        </div>
        <NuxtLink
          v-if="jurisdiction.postFormationTimeline.callout.ctaTo"
          :to="jurisdiction.postFormationTimeline.callout.ctaTo"
          class="btn-primary !py-2.5 !px-5 !text-xs shrink-0 self-start md:self-auto"
        >
          {{ jurisdiction.postFormationTimeline.callout.ctaLabel }} →
        </NuxtLink>
      </div>
    </div>
  </section>

  <!-- Banking Application Support (UK / US) -->
  <section v-if="jurisdiction.bankingSupport" class="section-spacious bg-surface border-b border-line">
    <div class="container-site space-y-8">
      <div class="max-w-2xl space-y-3">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          {{ jurisdiction.bankingSupport.heading }}
        </h2>
        <p class="text-base text-black leading-relaxed">
          {{ jurisdiction.bankingSupport.description }}
        </p>
      </div>

      <div class="flex flex-wrap gap-3">
        <div
          v-for="p in jurisdiction.bankingSupport.providers"
          :key="p.name"
          class="rounded-xl bg-white border border-line px-4 py-3 shadow-sm flex items-center gap-2"
        >
          <span class="font-sans text-sm font-bold text-midnight">{{ p.name }}</span>
          <span v-if="p.note" class="text-[11px] font-medium text-black">({{ p.note }})</span>
        </div>
      </div>

      <p class="text-xs text-black max-w-3xl leading-relaxed">
        {{ jurisdiction.bankingSupport.disclaimer }}
      </p>
    </div>
  </section>
</template>
