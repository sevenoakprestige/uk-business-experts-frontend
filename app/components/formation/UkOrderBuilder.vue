<script setup lang="ts">
const { settings: SITE_SETTINGS, jurisdictions: JURISDICTIONS } = await useSiteBootstrap()

const ukPackages = computed(() => JURISDICTIONS.value.find(j => j.slug === 'united-kingdom')?.packages ?? [])
const launchPrice = computed(() => ukPackages.value.find(p => p.name.toLowerCase().includes('launch'))?.priceAmount ?? 299)
const completePrice = computed(() => ukPackages.value.find(p => p.name.toLowerCase().includes('complete'))?.priceAmount ?? 399)

const props = withDefaults(
  defineProps<{
    track?: 'resident' | 'non-resident'
    sectionId?: string
  }>(),
  {
    track: 'non-resident',
    sectionId: 'builder'
  }
)

const companyName = ref('')
const pkg = ref<'launch' | 'complete'>('complete')
const directors = ref(1)
const idvRoute = ref<'us' | 'own'>('us')
const addBanking = ref(false)
const addAccounting = ref(false)
const receiptEmail = ref('')
const payStatus = ref('')

const formattedCompanyName = computed(() => {
  const clean = companyName.value.trim()
  if (!clean) return 'YOUR COMPANY LTD'
  const upper = clean.toUpperCase()
  if (upper.endsWith(' LTD') || upper.endsWith(' LIMITED')) return upper
  return `${upper} LTD`
})

const idvNote = computed(() => {
  if (pkg.value === 'complete') {
    return directors.value === 1
      ? 'Included for 1 director in Complete'
      : `1 director included · +£${(directors.value - 1) * 74} for ${directors.value - 1} extra`
  }
  return `£74 per director in Launch (£${directors.value * 74})`
})

const directorIdCost = computed(() => {
  if (idvRoute.value === 'own') return 0
  if (pkg.value === 'complete') return Math.max(0, directors.value - 1) * 74
  return directors.value * 74
})

const bankingCost = computed(() => {
  if (pkg.value === 'complete') return 0
  return addBanking.value ? 300 : 0
})

const accountingCost = computed(() => (addAccounting.value ? 699 : 0))
const basePackageCost = computed(() => (pkg.value === 'complete' ? completePrice.value : launchPrice.value))

const totalCost = computed(
  () => basePackageCost.value + directorIdCost.value + bankingCost.value + accountingCost.value
)

const receiptLines = computed(() => {
  const lines: Array<{ label: string; sub?: string; amount: string }> = [
    {
      label: `${pkg.value === 'complete' ? 'Complete' : 'Launch'} formation package`,
      sub: '£100 Companies House fee + 12 months London EC1V addresses',
      amount: `£${basePackageCost.value}`
    }
  ]

  if (idvRoute.value === 'own') {
    lines.push({
      label: `Director ID verification (${directors.value})`,
      sub: 'Companies House personal codes supplied',
      amount: '£0'
    })
  } else if (pkg.value === 'complete') {
    lines.push({
      label: 'Primary director ID verification (ACSP)',
      amount: 'Included'
    })
    if (directors.value > 1) {
      const extra = directors.value - 1
      lines.push({
        label: `Additional director ID verification (×${extra})`,
        sub: '£74 per additional director',
        amount: `£${extra * 74}`
      })
    }
  } else {
    lines.push({
      label: `Director ID verification (×${directors.value})`,
      sub: '£74 per director via authorised ACSP',
      amount: `£${directors.value * 74}`
    })
  }

  if (pkg.value === 'complete') {
    lines.push({
      label: 'Banking & EMI readiness dossier',
      amount: 'Included'
    })
  } else if (addBanking.value) {
    lines.push({
      label: 'Banking & EMI readiness dossier',
      amount: '£300'
    })
  }

  if (addAccounting.value) {
    lines.push({
      label: 'Essential Accounting, 12 months',
      sub: 'Annual accounts, CT600 & Confirmation Statement',
      amount: '£699'
    })
  }

  return lines
})

const showNudge = computed(() => pkg.value === 'launch' && addBanking.value)

function switchToComplete() {
  pkg.value = 'complete'
  addBanking.value = false
}

function decDirectors() {
  if (directors.value > 1) directors.value -= 1
}

function incDirectors() {
  if (directors.value < 8) directors.value += 1
}

const whatsappHref = computed(() => {
  const summary = [
    `Hello, I'm looking at UK ${props.track === 'resident' ? 'Resident' : 'Non-Resident'} company formation:`,
    `• Company: ${formattedCompanyName.value}`,
    `• Package: ${pkg.value === 'complete' ? 'Complete (£399)' : 'Launch (£299)'}`,
    `• Directors: ${directors.value} (${idvRoute.value === 'us' ? 'We handle ID verification' : 'Personal codes supplied'})`,
    addAccounting.value ? '• Add-on: Essential Accounting (£699/yr)' : '',
    `• Estimated total: £${totalCost.value}`
  ]
    .filter(Boolean)
    .join('\n')
  return `${SITE_SETTINGS.value.whatsappUrl}?text=${encodeURIComponent(summary)}`
})

function handleCheckout() {
  payStatus.value = ''
  if (!receiptEmail.value.trim() || !receiptEmail.value.includes('@')) {
    payStatus.value = 'Please enter a valid email address so we can send your itemised receipt.'
    return
  }
  useApi().submitLead({
    leadType: 'uk_order_estimate',
    email: receiptEmail.value.trim(),
    jurisdiction: 'United Kingdom',
    service: 'UK Company Formation',
    sourcePage: '/company-formation',
    metadata: {
      track: props.track,
      companyName: formattedCompanyName.value,
      package: pkg.value,
      directors: directors.value,
      idvRoute: idvRoute.value,
      addBanking: addBanking.value,
      addAccounting: addAccounting.value,
      totalCost: totalCost.value
    }
  }).catch(() => {})
  const stripeUrl =
    pkg.value === 'complete'
      ? 'https://buy.stripe.com/test_uk_complete'
      : 'https://buy.stripe.com/test_uk_launch'
  window.open(stripeUrl, '_blank', 'noopener,noreferrer')
  payStatus.value = `Checkout opened for ${formattedCompanyName.value} (£${totalCost.value}).`
}
</script>

<template>
  <section :id="sectionId" class="section-spacious bg-surface border-b border-line">
    <div class="container-site">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
        <div class="max-w-2xl">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            See exactly what you pay. <em class="italic text-ultramarine">Line by line.</em>
          </h2>
        </div>
        <p class="text-sm sm:text-base text-black max-w-md leading-relaxed">
          Choose your package and directors. Your receipt updates as you go, then checkout is one secure payment. No account to create.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Left Interactive Configuration Panel -->
        <div class="lg:col-span-7 rounded-2xl bg-white border border-line p-6 sm:p-8 shadow-card space-y-6">
          <!-- 1. Proposed Company Name -->
          <div class="space-y-2">
            <label for="bName" class="block text-sm font-bold text-midnight">Proposed company name</label>
            <input
              id="bName"
              v-model="companyName"
              type="text"
              maxlength="60"
              placeholder="e.g. Northbridge Global"
              autocomplete="organization"
              class="w-full rounded-lg border border-line bg-canvas px-4 py-3 text-sm sm:text-base text-black placeholder:text-black/50 focus:border-ultramarine focus:outline-none"
            >
            <p class="text-xs text-black">
              <a
                href="https://find-and-update.company-information.service.gov.uk/search"
                target="_blank"
                rel="noopener noreferrer"
                class="text-ultramarine font-semibold hover:underline"
              >
                Search the Companies House register ↗
              </a>
              · Final approval rests with Companies House.
            </p>
          </div>

          <!-- 2. Package Selector -->
          <div class="space-y-2.5 pt-2 border-t border-line">
            <p class="text-sm font-bold text-midnight">Package</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Package">
              <label
                class="cursor-pointer rounded-xl border p-4 transition-all block"
                :class="pkg === 'launch' ? 'border-ultramarine bg-ultramarine-soft/45' : 'border-line bg-canvas hover:border-ultramarine'"
              >
                <input v-model="pkg" type="radio" name="pkg" value="launch" class="sr-only">
                <div class="flex items-center justify-between gap-2">
                  <strong class="text-base font-bold text-midnight">Launch</strong>
                  <span class="font-display text-xl text-midnight">£299</span>
                </div>
                <small class="block mt-1 text-xs text-black">Formation + London addresses</small>
              </label>

              <label
                class="cursor-pointer rounded-xl border p-4 transition-all block"
                :class="pkg === 'complete' ? 'border-ultramarine bg-ultramarine-soft/45' : 'border-line bg-canvas hover:border-ultramarine'"
              >
                <input v-model="pkg" type="radio" name="pkg" value="complete" class="sr-only">
                <div class="flex items-center justify-between gap-2">
                  <span class="inline-flex items-center gap-1.5">
                    <strong class="text-base font-bold text-midnight">Complete</strong>
                    <span class="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-ultramarine to-[#2F54EB] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                      Best Value
                    </span>
                  </span>
                  <span class="font-display text-xl text-midnight">£399</span>
                </div>
                <small class="block mt-1 text-xs text-black">+ 1 director ID check + banking readiness</small>
              </label>
            </div>
          </div>

          <!-- 3. How many directors? -->
          <div class="space-y-2.5 pt-2 border-t border-line">
            <div class="flex items-center justify-between gap-4">
              <div>
                <p class="text-sm font-bold text-midnight">
                  How many directors?
                  <span class="font-normal text-xs text-black ml-1">Each must verify ID</span>
                </p>
              </div>
              <div class="inline-flex items-center rounded-lg border border-line bg-canvas overflow-hidden">
                <button
                  type="button"
                  aria-label="Fewer directors"
                  class="w-10 h-10 flex items-center justify-center text-lg font-bold text-midnight hover:bg-surface disabled:opacity-40"
                  :disabled="directors <= 1"
                  @click="decDirectors"
                >
                  −
                </button>
                <output aria-live="polite" class="w-10 text-center text-sm font-bold text-midnight tabular-nums">
                  {{ directors }}
                </output>
                <button
                  type="button"
                  aria-label="More directors"
                  class="w-10 h-10 flex items-center justify-center text-lg font-bold text-midnight hover:bg-surface disabled:opacity-40"
                  :disabled="directors >= 8"
                  @click="incDirectors"
                >
                  +
                </button>
              </div>
            </div>
            <p class="text-xs text-black">
              Since 18 November 2025, Companies House will not accept an incorporation until every director has verified their identity.
            </p>
          </div>

          <!-- 4. Who handles director ID verification? -->
          <div class="space-y-2.5 pt-2 border-t border-line">
            <p class="text-sm font-bold text-midnight">Who handles director ID verification?</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3" role="radiogroup" aria-label="Identity verification route">
              <label
                class="cursor-pointer rounded-xl border p-4 transition-all block"
                :class="idvRoute === 'us' ? 'border-ultramarine bg-ultramarine-soft/45' : 'border-line bg-canvas hover:border-ultramarine'"
              >
                <input v-model="idvRoute" type="radio" name="idv" value="us" class="sr-only">
                <span class="inline-flex items-center gap-1.5">
                  <strong class="text-sm font-bold text-midnight">We handle it</strong>
                  <span class="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-ultramarine to-[#2F54EB] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                    Recommended
                  </span>
                </span>
                <small class="block mt-1 text-xs text-black">{{ idvNote }}</small>
              </label>

              <label
                class="cursor-pointer rounded-xl border p-4 transition-all block"
                :class="idvRoute === 'own' ? 'border-ultramarine bg-ultramarine-soft/45' : 'border-line bg-canvas hover:border-ultramarine'"
              >
                <input v-model="idvRoute" type="radio" name="idv" value="own" class="sr-only">
                <strong class="block text-sm font-bold text-midnight">Directors have codes</strong>
                <small class="block mt-1 text-xs text-black">Each director already holds a Companies House personal code · £0</small>
              </label>
            </div>
            <p class="text-xs text-black">
              GOV.UK One Login often fails for non-biometric passports. A failed check holds up the whole incorporation.
            </p>
          </div>

          <!-- 5. Add-ons -->
          <div class="space-y-3 pt-2 border-t border-line">
            <p class="text-sm font-bold text-midnight">Add-ons</p>

            <label
              v-if="pkg === 'launch'"
              class="flex items-start justify-between gap-4 rounded-xl border border-line bg-canvas p-4 cursor-pointer hover:border-ultramarine transition-colors"
            >
              <span class="flex items-start gap-3">
                <input v-model="addBanking" type="checkbox" class="mt-1 rounded border-line text-ultramarine">
                <span>
                  <strong class="block text-sm font-bold text-midnight">Banking &amp; EMI readiness</strong>
                  <small class="block text-xs text-black">Profile and application prepared. Providers decide independently.</small>
                </span>
              </span>
              <span class="text-sm font-bold text-midnight shrink-0">£300</span>
            </label>

            <div
              v-if="showNudge"
              class="rounded-xl border border-ultramarine/30 bg-ultramarine-soft p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-black"
            >
              <span>
                Complete includes banking readiness <strong>and</strong> one director's ID verification for just <strong>£100 more</strong> than Launch.
              </span>
              <button
                type="button"
                class="font-bold text-ultramarine hover:underline shrink-0"
                @click="switchToComplete"
              >
                Switch to Complete →
              </button>
            </div>

            <label class="flex items-start justify-between gap-4 rounded-xl border border-line bg-canvas p-4 cursor-pointer hover:border-ultramarine transition-colors">
              <span class="flex items-start gap-3">
                <input v-model="addAccounting" type="checkbox" class="mt-1 rounded border-line text-ultramarine">
                <span>
                  <strong class="block text-sm font-bold text-midnight">Essential Accounting, 12 months</strong>
                  <small class="block text-xs text-black">Annual accounts, CT600 and Confirmation Statement, delivered with our accredited UK accounting partner</small>
                </span>
              </span>
              <span class="text-sm font-bold text-midnight shrink-0">£699/yr</span>
            </label>
          </div>
        </div>

        <!-- Right Live Receipt -->
        <aside class="lg:col-span-5 hero-midnight rounded-2xl border border-midnight p-6 sm:p-8 shadow-elevated space-y-5 lg:sticky lg:top-24" aria-live="polite">
          <div class="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-champagne border-b border-white/15 pb-3">
            <span>Your Formation Receipt</span>
            <span>UKBE-UK</span>
          </div>

          <p class="font-display text-2xl font-normal text-white tracking-wide break-words">
            {{ formattedCompanyName }}
          </p>

          <div class="space-y-3 border-y border-white/15 py-4 text-sm text-white">
            <div v-for="line in receiptLines" :key="line.label" class="flex items-start justify-between gap-4">
              <div>
                <p class="font-medium text-white">{{ line.label }}</p>
                <p v-if="line.sub" class="text-xs text-white">{{ line.sub }}</p>
              </div>
              <span class="font-semibold text-champagne tabular-nums shrink-0">{{ line.amount }}</span>
            </div>
          </div>

          <div class="flex items-end justify-between gap-4">
            <div>
              <p class="text-[11px] font-bold uppercase tracking-wider text-champagne">Total Today</p>
              <p class="text-xs text-white">One payment · no VAT added</p>
            </div>
            <p class="font-display text-4xl sm:text-[44px] leading-none text-white tabular-nums">£{{ totalCost }}</p>
          </div>

          <div class="space-y-3 pt-1">
            <label for="rcEmail" class="sr-only">Email for your receipt</label>
            <input
              id="rcEmail"
              v-model="receiptEmail"
              type="email"
              placeholder="Email for your receipt"
              autocomplete="email"
              maxlength="160"
              class="w-full rounded-lg border border-white/20 bg-white px-4 py-3 text-sm text-black placeholder:text-black/55 focus:border-champagne focus:outline-none"
            >

            <button type="button" class="btn-primary w-full !py-3.5" @click="handleCheckout">
              <svg viewBox="0 0 24 24" class="w-4 h-4" aria-hidden="true">
                <rect x="5" y="10" width="14" height="10" rx="2" fill="currentColor" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2" />
              </svg>
              <span>Pay £{{ totalCost }} securely →</span>
            </button>

            <a
              :href="whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              Ask an adviser on WhatsApp first
            </a>

            <p v-if="payStatus" class="text-xs font-medium text-champagne" role="status">
              {{ payStatus }}
            </p>
          </div>

          <div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-white/15 text-[10px] font-bold uppercase tracking-wider text-white">
            <span class="rounded border border-white/20 px-2 py-0.5">Visa</span>
            <span class="rounded border border-white/20 px-2 py-0.5">Mastercard</span>
            <span class="rounded border border-white/20 px-2 py-0.5">Amex</span>
            <span class="rounded border border-white/20 px-2 py-0.5">Apple Pay</span>
            <span class="rounded border border-white/20 px-2 py-0.5">Google Pay</span>
            <span class="rounded border border-white/20 px-2 py-0.5">Stripe</span>
          </div>

          <div class="rounded-xl bg-white/10 border border-white/15 p-3.5 flex items-start gap-2.5 text-xs text-white leading-relaxed">
            <svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true">
              <path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3z" fill="#1D39F5" />
              <path d="m8 12 3 3 5-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" />
            </svg>
            <span>
              Full refund if we cannot accept your application after checks, or if you cancel before we file. Never send passports by WhatsApp: secure onboarding follows payment.
            </span>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
