<script setup lang="ts">
const {
  showBanner,
  isMinimized,
  preferences,
  loadSavedConsent,
  acceptAll,
  acceptEssentialOnly,
  saveConsent,
  minimizeBanner,
  restoreBanner
} = useCookieConsent()

const { settings: SITE_SETTINGS } = await useSiteBootstrap()
const cookieCopy = computed(() => {
  const raw = (SITE_SETTINGS.value as any)?.cookieBannerCopy || {}
  return {
    description: raw.description || 'We use essential cookies to keep forms secure and remember your choices. Optional analytics cookies are only enabled if you accept them.',
    policyUrl: raw.policyUrl || '/cookie-policy',
    acceptLabel: raw.acceptLabel || 'Accept all',
    rejectLabel: raw.rejectLabel || 'Essential only'
  }
})

const showCustomize = ref(false)
const analyticsToggle = ref(false)

onMounted(() => {
  loadSavedConsent()
  analyticsToggle.value = preferences.value.analytics
})

watch(
  () => preferences.value.analytics,
  (val) => {
    analyticsToggle.value = val
  }
)

function saveCustom() {
  saveConsent(analyticsToggle.value)
  showCustomize.value = false
}
</script>

<template>
  <!-- Unobtrusive minimized button -->
  <button
    v-if="showBanner && isMinimized"
    type="button"
    aria-label="Open cookie preferences"
    class="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3.5 py-2 text-xs font-semibold text-midnight shadow-card hover:border-midnight transition-colors"
    @click="restoreBanner"
  >
    <svg class="w-3.5 h-3.5 text-ultramarine shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke-linejoin="round" />
    </svg>
    <span>Cookie preferences</span>
  </button>

  <!-- Crisp architectural white cookie notice -->
  <aside
    v-else-if="showBanner"
    aria-label="Cookie preferences"
    class="fixed bottom-4 left-4 right-4 sm:right-auto sm:w-[400px] z-50 rounded-xl border border-line border-t-[3px] border-t-midnight bg-white p-5 text-black shadow-elevated"
  >
    <div class="flex items-start justify-between gap-3">
      <h3 class="font-display text-[15px] font-normal text-midnight">
        Cookie preferences
      </h3>
      <button
        type="button"
        aria-label="Minimize cookie notice"
        class="-mr-1 -mt-1 w-7 h-7 rounded-md text-black hover:text-midnight hover:bg-surface flex items-center justify-center transition-colors"
        @click="minimizeBanner"
      >
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M18 6L6 18M6 6l12 12" stroke-linecap="round" />
        </svg>
      </button>
    </div>

    <p class="mt-1.5 text-[13px] text-black leading-relaxed">
      {{ cookieCopy.description }}
      <NuxtLink :to="cookieCopy.policyUrl" class="text-midnight underline underline-offset-2 hover:text-ultramarine transition-colors">
        Cookie Policy
      </NuxtLink>
    </p>

    <!-- Customise panel with accessible switches -->
    <div v-if="showCustomize" class="mt-4 rounded-lg border border-line bg-surface divide-y divide-line">
      <div class="px-3.5 py-3 flex items-center justify-between gap-3">
        <div>
          <p class="text-xs font-semibold text-midnight">Strictly necessary</p>
          <p class="text-[11px] text-black">Security, forms &amp; consent storage</p>
        </div>
        <span class="text-[11px] font-semibold text-black shrink-0">Always active</span>
      </div>

      <div class="px-3.5 py-3 flex items-center justify-between gap-3">
        <div>
          <p id="ga4-label" class="text-xs font-semibold text-midnight">Analytics (GA4)</p>
          <p class="text-[11px] text-black">Anonymised page visit metrics</p>
        </div>
        <button
          type="button"
          role="switch"
          aria-labelledby="ga4-label"
          :aria-checked="analyticsToggle"
          class="relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-ultramarine"
          :class="analyticsToggle ? 'bg-ultramarine' : 'bg-[#CBD5E1]'"
          @click="analyticsToggle = !analyticsToggle"
        >
          <span
            class="pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transition-transform duration-200"
            :class="analyticsToggle ? 'translate-x-4' : 'translate-x-0'"
          />
        </button>
      </div>
    </div>

    <!-- Footer actions -->
    <div class="mt-4 pt-3.5 border-t border-line flex items-center justify-between gap-2">
      <button
        type="button"
        class="text-xs font-semibold text-black hover:text-midnight transition-colors"
        @click="showCustomize = !showCustomize"
      >
        {{ showCustomize ? 'Back' : 'Customise' }}
      </button>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="rounded-md border border-line bg-white px-3 py-1.5 text-xs font-semibold text-midnight hover:border-midnight transition-colors"
          @click="acceptEssentialOnly"
        >
          {{ cookieCopy.rejectLabel }}
        </button>
        <button
          v-if="showCustomize"
          type="button"
          class="rounded-md bg-midnight px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-ultramarine transition-colors"
          @click="saveCustom"
        >
          Save
        </button>
        <button
          v-else
          type="button"
          class="rounded-md bg-midnight px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-ultramarine transition-colors"
          @click="acceptAll"
        >
          {{ cookieCopy.acceptLabel }}
        </button>
      </div>
    </div>
  </aside>
</template>
