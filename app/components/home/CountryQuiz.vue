<script setup lang="ts">
import type { QuizCustomers, QuizEuResident, QuizPriority } from '~/composables/useQuiz'

const { customers, priority, euResident, isComplete, shortlist, reset } = useQuiz()

const customerOptions: { value: QuizCustomers; label: string }[] = [
  { value: 'uk', label: 'United Kingdom' },
  { value: 'eu', label: 'European Union' },
  { value: 'na', label: 'North America' },
  { value: 'me', label: 'Middle East' },
  { value: 'apac', label: 'Asia-Pacific' },
  { value: 'global', label: 'Everywhere / online' }
]

const priorityOptions: { value: QuizPriority; label: string }[] = [
  { value: 'speed', label: 'Trading quickly' },
  { value: 'cost', label: 'Lowest starting cost' },
  { value: 'credibility', label: 'Local credibility' }
]

const euOptions: { value: QuizEuResident; label: string }[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' }
]

function recordQuizLead() {
  useApi().submitLead({
    leadType: 'quiz_lead',
    jurisdiction: shortlist.value[0]?.name,
    service: 'Country Shortlist Quiz',
    sourcePage: '/#quiz',
    metadata: {
      customers: customers.value,
      priority: priority.value,
      euResident: euResident.value,
      recommended: shortlist.value.map(s => s.slug)
    }
  }).catch(() => {})
}
</script>

<template>
  <section id="quiz" class="hero-midnight py-20 lg:py-28 border-y border-white/10">
    <CommonPortalLineArt variant="dark" position="right" />
    <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <!-- Left Column: Calmer Editorial Heading -->
      <div class="lg:col-span-5 space-y-5">
        <div class="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-white">
          <span class="w-5 h-[1.5px] bg-champagne" aria-hidden="true" />
          <span>Not sure yet?</span>
        </div>

        <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-[1.08]">
          Three questions. A <em class="italic font-medium text-champagne">sensible</em> shortlist.
        </h2>

        <p class="text-base text-white leading-relaxed max-w-md">
          This is a starting point, not advice. Where your company pays tax depends on where it is managed and what it does. We confirm that with you before you commit.
        </p>

        <button
          v-if="customers || priority || euResident"
          type="button"
          class="text-xs font-semibold uppercase tracking-wider text-champagne hover:underline"
          @click="reset"
        >
          Reset answers
        </button>
      </div>

      <!-- Right Column: 3-Question Interactive Selector -->
      <div class="lg:col-span-7 space-y-8">
        <!-- Q1 -->
        <div>
          <p class="font-display text-lg font-normal text-white mb-3.5 flex items-baseline gap-2.5">
            <span class="text-xs font-bold text-champagne tabular-nums">1/3</span>
            <span>Where are most of your customers?</span>
          </p>
          <div class="flex flex-wrap gap-2.5">
            <button
              v-for="opt in customerOptions"
              :key="opt.value"
              type="button"
              class="rounded-full px-4 py-2 text-sm font-medium border transition-all"
              :class="customers === opt.value
                ? 'bg-ultramarine border-ultramarine text-white shadow-md'
                : 'border-white/25 text-white hover:border-champagne hover:text-white'"
              :aria-pressed="customers === opt.value"
              @click="customers = opt.value"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <!-- Q2 -->
        <div>
          <p class="font-display text-lg font-normal text-white mb-3.5 flex items-baseline gap-2.5">
            <span class="text-xs font-bold text-champagne tabular-nums">2/3</span>
            <span>What matters most right now?</span>
          </p>
          <div class="flex flex-wrap gap-2.5">
            <button
              v-for="opt in priorityOptions"
              :key="opt.value"
              type="button"
              class="rounded-full px-4 py-2 text-sm font-medium border transition-all"
              :class="priority === opt.value
                ? 'bg-ultramarine border-ultramarine text-white shadow-md'
                : 'border-white/25 text-white hover:border-champagne hover:text-white'"
              :aria-pressed="priority === opt.value"
              @click="priority = opt.value"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <!-- Q3 -->
        <div>
          <p class="font-display text-lg font-normal text-white mb-3.5 flex items-baseline gap-2.5">
            <span class="text-xs font-bold text-champagne tabular-nums">3/3</span>
            <span>Do you live in the EU or EEA?</span>
          </p>
          <div class="flex flex-wrap gap-2.5">
            <button
              v-for="opt in euOptions"
              :key="opt.value"
              type="button"
              class="rounded-full px-5 py-2 text-sm font-medium border transition-all"
              :class="euResident === opt.value
                ? 'bg-ultramarine border-ultramarine text-white shadow-md'
                : 'border-white/25 text-white hover:border-champagne hover:text-white'"
              :aria-pressed="euResident === opt.value"
              @click="euResident = opt.value"
            >
              {{ opt.label }}
            </button>
          </div>
        </div>

        <!-- Live Shortlist Result -->
        <div
          v-if="isComplete && shortlist.length"
          aria-live="polite"
          class="rounded-2xl bg-midnight-light/80 border border-white/15 p-6 space-y-5"
        >
          <div class="divide-y divide-white/10">
            <NuxtLink
              v-for="(item, idx) in shortlist"
              :key="item.slug"
              :to="`/jurisdictions/${item.slug}`"
              class="group flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0 hover:text-champagne transition-colors"
            >
              <div class="flex items-start gap-4 min-w-0">
                <span class="font-display italic text-xl font-normal text-champagne shrink-0 mt-0.5 tabular-nums">
                  {{ idx + 1 }}
                </span>
                <div class="min-w-0">
                  <div class="flex items-center gap-2.5">
                    <img
                      :src="`/img/flags/${item.flagCode}.svg`"
                      :alt="`${item.name} flag`"
                      width="20"
                      height="14"
                      class="rounded-[2px] border border-white/20 shrink-0"
                    >
                    <h3 class="font-display text-lg sm:text-xl font-normal text-white group-hover:text-champagne transition-colors">
                      {{ item.name }}
                    </h3>
                  </div>
                  <p class="text-xs sm:text-sm text-white mt-1 leading-relaxed">{{ item.reason }}</p>
                </div>
              </div>

              <div class="text-right shrink-0">
                <span class="block text-[10px] font-semibold uppercase tracking-widest text-white">Price</span>
                <strong class="font-sans text-base sm:text-lg font-bold text-white tabular-nums">{{ item.startingPrice }}</strong>
              </div>
            </NuxtLink>
          </div>

          <div class="pt-4 border-t border-white/10 flex flex-wrap items-center gap-5">
            <NuxtLink to="/contact" class="btn-primary !py-2.5 !px-5 !text-sm" @click="recordQuizLead">
              Get a written quote for {{ shortlist[0]?.name }} →
            </NuxtLink>
            <NuxtLink to="/jurisdictions" class="text-sm font-semibold text-white underline underline-offset-4 hover:text-champagne transition-colors">
              Compare all ten
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
