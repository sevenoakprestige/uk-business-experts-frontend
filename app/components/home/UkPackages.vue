<script setup lang="ts">
const { jurisdictions: JURISDICTIONS } = await useSiteBootstrap()

const uk = computed(() => JURISDICTIONS.value.find(j => j.slug === 'united-kingdom'))
const showCompare = ref(true)

const fallbackComparisonColumns = ['Included Feature', 'Direct DIY (£100)', 'Launch (£299)', 'Complete (£399)']

const fallbackComparisonRows = [
  ['£100 Companies House statutory fee', 'Paid separately', 'Included', 'Included'],
  ['Adviser review before filing (name, SIC, shares, officers)', 'Self-managed', 'Included', 'Included'],
  ['Digital Certificate, Memorandum & Articles + Share Certificates', 'Digital only', 'Included', 'Included'],
  ['12 months London EC1V Registered Office', 'Not included', 'Included', 'Included'],
  ['Director Service Address privacy (12 months)', 'Home address public', 'Included', 'Included'],
  ['Director identity verification (ACSP)', 'Self-managed', 'Optional (£74)', '1 Director Included'],
  ['Business banking & EMI readiness dossier', 'Not included', 'Optional (£300)', 'Included'],
  ['Priority handling & dedicated adviser on WhatsApp', 'Not included', '—', 'Included']
]

const comparisonColumns = computed(() => {
  const cols = uk.value?.comparison?.columns
  if (Array.isArray(cols) && cols.length >= 2) {
    return cols as string[]
  }
  return fallbackComparisonColumns
})

const comparisonRows = computed(() => {
  const rows = uk.value?.comparison?.rows
  if (Array.isArray(rows) && rows.length > 0) {
    return rows.map((r: any) => {
      if (Array.isArray(r)) {
        return {
          label: String(r[0] ?? ''),
          cells: r.slice(1).map((c: any) => String(c ?? '—'))
        }
      }
      const values = Array.isArray(r.values)
        ? r.values
        : [r.diy, r.launch, r.complete].filter((v) => v !== undefined)
      return {
        label: String(r.label ?? r.feature ?? ''),
        cells: values.map((c: any) => String(c ?? '—'))
      }
    })
  }
  return fallbackComparisonRows.map((r) => ({
    label: r[0] ?? '',
    cells: r.slice(1)
  }))
})
</script>

<template>
  <section id="uk-packages" class="relative overflow-hidden section-spacious bg-canvas-depth">
    <CommonPortalLineArt variant="light" position="right" />
    <div class="relative container-site">
      <!-- Centered calm section header (ukbusiness1 sec__head--center pattern) -->
      <div class="max-w-2xl mx-auto text-center mb-14">
        
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          Choose your UK formation package
        </h2>
        <p class="mt-4 text-base sm:text-lg text-black leading-relaxed">
          Both packages include the £100 Companies House fee and digital incorporation documents. Complete (£399) also includes identity verification for 1 director (optional £74/director on Launch).
        </p>
      </div>

      <div v-if="uk" class="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6 items-stretch">
        <article
          v-for="pkg in uk.packages"
          :key="pkg.id"
          class="relative flex flex-col justify-between rounded-2xl p-7 transition-all duration-200"
          :class="pkg.isPopular
            ? 'border-2 border-ultramarine bg-gradient-to-b from-[#F3F6FF] via-white to-white shadow-[0_12px_32px_-8px_rgba(29,57,245,0.18)]'
            : 'border border-line bg-white hover:border-ultramarine hover:shadow-card'"
        >
          <div>
            <NuxtLink to="/jurisdictions/united-kingdom" class="group block">
              <div class="flex items-center justify-between gap-3">
                <h3 class="font-display text-2xl font-normal text-midnight group-hover:text-ultramarine transition-colors">
                  {{ pkg.name }}
                </h3>
                <span
                  v-if="pkg.isPopular"
                  class="inline-flex items-center rounded-full bg-ultramarine px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white shrink-0"
                >
                  {{ pkg.badge || 'Best Value' }}
                </span>
              </div>
              <p class="mt-1.5 text-sm min-h-[40px] text-black">
                {{ pkg.description }}
              </p>
            </NuxtLink>

            <p class="mt-4 font-display text-4xl sm:text-[42px] font-normal tabular-nums leading-none text-midnight">
              {{ pkg.price }}
            </p>
            <p class="text-xs font-semibold mt-1.5 mb-5 text-ultramarine">
              £100 Companies House fee included
            </p>

            <a
              :href="pkg.stripePaymentLink"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full mb-6"
              :class="pkg.isPopular ? 'btn-primary' : 'btn-outline'"
            >
              Choose {{ pkg.name }}
            </a>

            <ul class="space-y-2.5 text-sm pt-4 border-t border-line text-black">
              <li
                v-for="(rawFeat, idx) in pkg.features"
                :key="idx"
                class="flex items-start gap-2.5"
              >
                <span
                  class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                  :class="!formatFeature(rawFeat).included
                    ? 'bg-surface border border-line text-black/40'
                    : pkg.isPopular
                      ? 'bg-ultramarine text-white'
                      : 'bg-[#E6F4EC] text-ok'"
                >{{ formatFeature(rawFeat).included ? '✓' : '–' }}</span>
                <span
                  :class="[
                    formatFeature(rawFeat).bold ? 'font-semibold text-midnight' : '',
                    !formatFeature(rawFeat).included ? 'text-black/50' : ''
                  ]"
                >{{ formatFeature(rawFeat).text }}</span>
              </li>
            </ul>
          </div>

          <NuxtLink
            to="/jurisdictions/united-kingdom"
            class="mt-6 block text-center text-xs font-semibold text-midnight hover:text-ultramarine transition-colors"
          >
            View full UK scope →
          </NuxtLink>
        </article>
      </div>

      <div class="mt-8 text-center">
        <button
          type="button"
          class="btn-outline !py-2.5 !px-5 !text-xs uppercase tracking-[0.12em]"
          :aria-expanded="showCompare"
          @click="showCompare = !showCompare"
        >
          <span>{{ showCompare ? 'Hide full package comparison' : 'Compare all UK package features' }}</span>
          <svg class="w-4 h-4 transition-transform" :class="{ 'rotate-180': showCompare }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>

      <div v-if="showCompare" class="mt-6 rounded-2xl border border-line bg-white shadow-card overflow-x-auto">
        <table class="w-full min-w-[640px] text-left border-collapse text-sm">
          <thead>
            <tr class="bg-midnight text-white">
              <th
                v-for="(col, idx) in comparisonColumns"
                :key="col"
                class="py-3.5 px-4 font-sans text-xs font-bold uppercase tracking-wider"
                :class="[
                  idx === 0 ? 'px-5 text-left' : 'text-center',
                  idx === comparisonColumns.length - 1 ? 'text-champagne' : ''
                ]"
              >
                {{ col }}
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            <tr v-for="row in comparisonRows" :key="row.label" class="hover:bg-canvas transition-colors">
              <td class="py-3 px-5 font-medium text-black">{{ row.label }}</td>
              <td
                v-for="(cell, cIdx) in row.cells"
                :key="cIdx"
                class="py-3 px-4 text-center font-semibold"
                :class="[
                  cIdx === row.cells.length - 1 ? 'bg-ultramarine-soft/40' : '',
                  /included/i.test(cell) ? 'text-ok' : 'text-black'
                ]"
              >
                {{ cell }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="mt-6 text-center text-xs text-black max-w-3xl mx-auto">
        Both packages include the £100 Companies House incorporation fee and 12 months London registered office &amp; director service address, with no VAT added. No package can guarantee a bank account; approval is always the bank's decision.
      </p>
    </div>
  </section>
</template>
