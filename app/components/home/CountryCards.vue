<script setup lang="ts">
import { JURISDICTIONS as FALLBACK_JURISDICTIONS } from '~/data/mockData'

const api = useApi()
const { data: jurisdictionsData } = await useAsyncData('home-jurisdictions', () => api.getJurisdictions(), {
  default: () => FALLBACK_JURISDICTIONS
})
const JURISDICTIONS = computed(() => jurisdictionsData.value ?? FALLBACK_JURISDICTIONS)

const selectedRegion = ref<'All' | 'Europe' | 'North America' | 'Middle East' | 'Asia-Pacific'>('All')
const flippedSlug = ref<string | null>(null)
const trackRef = ref<HTMLElement | null>(null)
const canPrev = ref(false)
const canNext = ref(true)
let flipTimer: ReturnType<typeof setTimeout> | null = null

const regions: Array<{ value: 'All' | 'Europe' | 'North America' | 'Middle East' | 'Asia-Pacific'; label: string }> = [
  { value: 'All', label: 'All' },
  { value: 'Europe', label: 'Europe' },
  { value: 'North America', label: 'Americas' },
  { value: 'Middle East', label: 'Middle East' },
  { value: 'Asia-Pacific', label: 'Asia-Pacific' }
]

function regionCount(val: 'All' | 'Europe' | 'North America' | 'Middle East' | 'Asia-Pacific') {
  if (val === 'All') return JURISDICTIONS.value.length
  return JURISDICTIONS.value.filter(j => j.region === val).length
}

const filteredJurisdictions = computed(() => {
  if (selectedRegion.value === 'All') return JURISDICTIONS.value
  return JURISDICTIONS.value.filter(j => j.region === selectedRegion.value)
})

function updateScrollState() {
  const el = trackRef.value
  if (!el) return
  canPrev.value = el.scrollLeft > 8
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
}

function scrollCarousel(direction: 'prev' | 'next') {
  const el = trackRef.value
  if (!el) return
  const step = Math.max(el.clientWidth * 0.75, 280)
  el.scrollBy({
    left: direction === 'next' ? step : -step,
    behavior: 'smooth'
  })
}

function clearFlipTimer() {
  if (flipTimer) {
    clearTimeout(flipTimer)
    flipTimer = null
  }
}

function unflipCard() {
  clearFlipTimer()
  flippedSlug.value = null
}

function toggleDetails(slug: string) {
  if (flippedSlug.value === slug) {
    unflipCard()
    return
  }
  clearFlipTimer()
  flippedSlug.value = slug
  flipTimer = setTimeout(() => {
    if (flippedSlug.value === slug) {
      flippedSlug.value = null
    }
    flipTimer = null
  }, 4000)
}

watch(selectedRegion, async () => {
  unflipCard()
  await nextTick()
  if (trackRef.value) {
    trackRef.value.scrollTo({ left: 0, behavior: 'smooth' })
  }
  updateScrollState()
})

onMounted(() => {
  updateScrollState()
  window.addEventListener('resize', updateScrollState)
  onUnmounted(() => {
    window.removeEventListener('resize', updateScrollState)
    clearFlipTimer()
  })
})
</script>

<template>
  <section id="countries" class="section-spacious bg-surface border-t border-line">
    <div class="container-site">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div class="max-w-2xl">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Form your company in <em class="italic text-ultramarine">{{ JURISDICTIONS.length }} countries</em>
          </h2>
          <p class="mt-2.5 text-base text-black leading-relaxed">
            Compare registration timelines, remote setup availability, and transparent starting fees across {{ JURISDICTIONS.length }} jurisdictions.
          </p>
        </div>

        <div class="flex items-center gap-3 self-start lg:self-auto">
          <div class="inline-flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous countries"
              :disabled="!canPrev"
              class="w-10 h-10 rounded-full border border-line bg-white text-midnight flex items-center justify-center hover:border-ultramarine hover:text-ultramarine transition-colors disabled:opacity-40 disabled:pointer-events-none"
              @click="scrollCarousel('prev')"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next countries"
              :disabled="!canNext"
              class="w-10 h-10 rounded-full border border-line bg-white text-midnight flex items-center justify-center hover:border-ultramarine hover:text-ultramarine transition-colors disabled:opacity-40 disabled:pointer-events-none"
              @click="scrollCarousel('next')"
            >
              →
            </button>
          </div>
          <NuxtLink
            to="/jurisdictions"
            class="btn-outline !py-2.5 !px-4 !text-xs whitespace-nowrap"
          >
            View all countries →
          </NuxtLink>
        </div>
      </div>

      <!-- Region Filter Pills -->
      <div class="flex flex-wrap gap-2 mb-7" role="tablist" aria-label="Filter countries by region">
        <button
          v-for="r in regions"
          :key="r.value"
          type="button"
          role="tab"
          :aria-selected="selectedRegion === r.value"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold transition-all"
          :class="selectedRegion === r.value
            ? 'bg-ultramarine text-white shadow-sm ring-1 ring-ultramarine'
            : 'bg-white text-midnight border border-line hover:border-ultramarine hover:text-ultramarine'"
          @click="selectedRegion = r.value"
        >
          <span>{{ r.label }}</span>
          <span
            class="rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none tabular-nums"
            :class="selectedRegion === r.value ? 'bg-white/20 text-white' : 'bg-surface text-midnight border border-line'"
          >
            {{ regionCount(r.value) }}
          </span>
        </button>
      </div>

      <!-- Country Carousel Track (matches BlogCarousel pattern, keeps 3D bottom-half flip) -->
      <div
        ref="trackRef"
        class="flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        @scroll.passive="updateScrollState"
      >
        <article
          v-for="country in filteredJurisdictions"
          :key="country.slug"
          class="group shrink-0 w-[82%] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)] xl:w-[calc(20%-16px)] snap-start flex flex-col rounded-2xl bg-white border border-line overflow-hidden transition-all duration-200 hover:border-ultramarine hover:shadow-card"
        >
          <!-- Static Top Image (never flips) -->
          <NuxtLink :to="`/jurisdictions/${country.slug}`" class="relative block aspect-[16/10] bg-midnight overflow-hidden shrink-0">
            <img
              :src="country.photoUrl"
              :alt="`${country.name} business hub`"
              loading="lazy"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            >
            <img
              :src="`/img/flags/${country.flagCode}.svg`"
              :alt="`${country.name} flag`"
              width="36"
              height="26"
              class="absolute left-3 bottom-2.5 z-10 w-9 h-[26px] object-cover rounded-[3px] border-2 border-white shadow"
            >
          </NuxtLink>

          <!-- 3D Flipping Bottom Body -->
          <div class="relative flex-1 [perspective:1000px]">
            <div
              class="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
              :class="flippedSlug === country.slug ? '[transform:rotateY(180deg)]' : ''"
            >
              <!-- Front Face -->
              <div class="p-4 flex flex-col h-full [backface-visibility:hidden] bg-white">
                <NuxtLink :to="`/jurisdictions/${country.slug}`" class="hover:text-ultramarine transition-colors">
                  <h3 class="font-display text-[17px] font-normal text-midnight leading-snug group-hover:text-ultramarine transition-colors">{{ country.name }}</h3>
                </NuxtLink>
                <p class="text-[13px] text-black mt-0.5 line-clamp-1">{{ country.officialName }}</p>

                <!-- Horizontal key-value facts -->
                <dl class="my-3.5 py-2.5 border-y border-line space-y-1.5 text-[12.5px]">
                  <div class="flex justify-between gap-2">
                    <dt class="text-black">Registration</dt>
                    <dd class="font-bold text-midnight text-right">{{ country.timeline }}</dd>
                  </div>
                  <div class="flex justify-between gap-2">
                    <dt class="text-black">Setup</dt>
                    <dd class="font-bold text-midnight text-right">Remote</dd>
                  </div>
                </dl>

                <div class="mt-auto flex items-end justify-between gap-2">
                  <p class="font-display text-xl font-normal text-midnight leading-none tabular-nums">
                    <span class="block font-sans text-[11px] font-medium text-black mb-1">Starting</span>
                    {{ country.startingPrice }}
                  </p>
                  <button
                    type="button"
                    class="inline-flex items-center gap-1 text-[13px] font-bold text-ultramarine hover:text-ultramarine-dark whitespace-nowrap py-1"
                    :aria-expanded="flippedSlug === country.slug"
                    @click.stop="toggleDetails(country.slug)"
                  >
                    Details
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                      <path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>

              <!-- Back Face (Revealed on Details click; click/tap flips back, or auto-flips after 4s) -->
              <div
                class="absolute inset-0 p-4 flex flex-col justify-between bg-[#F4F7FF] [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer"
                @click="unflipCard"
              >
                <div class="space-y-2 overflow-hidden">
                  <div class="flex items-center justify-between gap-2">
                    <h4 class="font-display text-[15px] font-semibold text-midnight truncate">{{ country.name }}</h4>
                    <button
                      type="button"
                      aria-label="Flip back"
                      class="text-[11px] font-bold text-ultramarine hover:underline shrink-0"
                      @click.stop="unflipCard"
                    >
                      Back ↺
                    </button>
                  </div>
                  <p class="text-xs text-black leading-relaxed line-clamp-5">
                    {{ country.summary }}
                  </p>
                </div>

                <NuxtLink
                  :to="`/jurisdictions/${country.slug}`"
                  class="btn-primary w-full !py-2 !px-3 !text-xs whitespace-nowrap justify-center mt-2"
                  @click.stop
                >
                  View full guide →
                </NuxtLink>
              </div>
            </div>
          </div>
        </article>
      </div>

      <p class="mt-7 text-center text-xs text-black max-w-4xl mx-auto leading-relaxed">
        Registration times are the authority's usual processing time once a complete application is filed. Prices are our fees; government, state, notary and registry fees are confirmed in your written quote.
      </p>
    </div>
  </section>
</template>
