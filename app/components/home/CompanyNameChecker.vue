<script setup lang="ts">
const companyName = ref('')
const suffix = ref('Limited')
const checked = ref(false)

const sensitiveWords = ['bank', 'banking', 'royal', 'king', 'queen', 'crown', 'insurance', 'assurance', 'university', 'institute', 'trust', 'authority', 'british', 'government', 'chartered']

const cleanInput = computed(() => companyName.value.trim().replace(/\s+/g, ' '))
const fullCompanyName = computed(() => {
  if (!cleanInput.value) return ''
  const lower = cleanInput.value.toLowerCase()
  if (lower.endsWith('ltd') || lower.endsWith('limited') || lower.endsWith('llp') || lower.endsWith('llc') || lower.endsWith('gmbh')) {
    return cleanInput.value
  }
  return `${cleanInput.value} ${suffix.value}`
})

const hasSensitiveWord = computed(() => {
  const words = cleanInput.value.toLowerCase().split(/[\s\-_&.,]+/)
  return sensitiveWords.some(w => words.includes(w))
})

const validationState = computed<'empty' | 'short' | 'sensitive' | 'ready'>(() => {
  if (!cleanInput.value) return 'empty'
  if (cleanInput.value.length < 3) return 'short'
  if (hasSensitiveWord.value) return 'sensitive'
  return 'ready'
})

function runCheck() {
  checked.value = true
}

watch([companyName, suffix], () => {
  if (checked.value && !cleanInput.value) {
    checked.value = false
  }
})
</script>

<template>
  <section id="name-checker" class="relative overflow-hidden bg-surface border-b border-line py-10 sm:py-12">
    <div class="container-site">
      <div class="rounded-2xl bg-white border border-line shadow-card p-6 sm:p-8 lg:p-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div class="lg:col-span-5 space-y-2">
            <h2 class="font-display text-2xl sm:text-3xl font-normal text-midnight leading-tight">
              Check if your company name is <em class="italic text-ultramarine">ready to register</em>
            </h2>
            <p class="text-sm text-black leading-relaxed">
              Test your preferred trading name for UK Companies House rules or international registry formatting before you choose a package.
            </p>
          </div>

          <div class="lg:col-span-7 space-y-3">
            <form class="flex flex-col sm:flex-row gap-2.5" @submit.prevent="runCheck">
              <div class="flex-1 flex rounded-lg border border-line bg-canvas focus-within:border-ultramarine focus-within:ring-2 focus-within:ring-ultramarine/15 overflow-hidden">
                <label for="company-name-check" class="sr-only">Enter your proposed company name</label>
                <input
                  id="company-name-check"
                  v-model="companyName"
                  type="text"
                  placeholder="e.g. Albion Global Ventures"
                  class="w-full bg-transparent px-4 py-3 text-sm sm:text-base text-black placeholder:text-black/50 focus:outline-none"
                >
                <label for="company-suffix-check" class="sr-only">Entity suffix</label>
                <select
                  id="company-suffix-check"
                  v-model="suffix"
                  class="border-l border-line bg-white px-3 py-3 text-sm font-semibold text-midnight focus:outline-none shrink-0"
                >
                  <option value="Limited">Limited</option>
                  <option value="Ltd">Ltd</option>
                  <option value="LLP">LLP</option>
                  <option value="LLC">LLC (US)</option>
                  <option value="GmbH">GmbH (DE)</option>
                </select>
              </div>
              <button type="submit" class="btn-primary shrink-0 !py-3 !px-6">
                Check availability →
              </button>
            </form>

            <!-- Quick hints -->
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-black">
              <span>Includes £100 Companies House filing fee on all UK packages</span>
              <NuxtLink to="/pricing" class="font-semibold text-ultramarine hover:underline underline-offset-2">
                Compare all UK &amp; global packages →
              </NuxtLink>
            </div>

            <!-- Interactive Result Banner -->
            <div
              v-if="checked"
              class="mt-3 rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              :class="validationState === 'ready'
                ? 'bg-[#E6F4EC] border-ok/30 text-black'
                : validationState === 'sensitive'
                  ? 'bg-champagne-soft border-champagne/50 text-black'
                  : 'bg-canvas border-line text-black'"
            >
              <div class="space-y-0.5">
                <p v-if="validationState === 'empty'" class="text-sm font-semibold text-midnight">
                  Enter a company name above to run a pre-check.
                </p>
                <p v-else-if="validationState === 'short'" class="text-sm font-semibold text-midnight">
                  Please enter at least 3 characters for your proposed company name.
                </p>
                <template v-else-if="validationState === 'sensitive'">
                  <p class="text-sm font-bold text-midnight">
                    “{{ fullCompanyName }}” may contain a restricted or sensitive word
                  </p>
                  <p class="text-xs text-black">
                    Words such as Bank, Royal, Trust, or British require Companies House justification. Our London advisers can review eligibility for free.
                  </p>
                </template>
                <template v-else>
                  <p class="text-sm font-bold text-midnight">
                    ✓ “{{ fullCompanyName }}” passes formatting &amp; restricted-word checks
                  </p>
                  <p class="text-xs text-black">
                    Next step: choose a UK formation package or ask our London desk to run an exact-match registry search and reserve it.
                  </p>
                </template>
              </div>

              <div v-if="validationState === 'ready' || validationState === 'sensitive'" class="flex items-center gap-2 shrink-0">
                <a href="#uk-packages" class="btn-outline !py-2 !px-3.5 !text-xs bg-white">
                  View packages
                </a>
                <NuxtLink
                  :to="`/contact?company=${encodeURIComponent(fullCompanyName)}`"
                  class="btn-primary !py-2 !px-3.5 !text-xs"
                >
                  Reserve with adviser →
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
