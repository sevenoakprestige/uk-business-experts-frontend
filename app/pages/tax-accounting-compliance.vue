<script setup lang="ts">
const txBand = ref<0 | 25 | 50 | 100>(25)
const vatRegistered = ref<boolean>(false)
const includeSa = ref<boolean>(false)
const addFreeAgent = ref<boolean>(false)
const isNonMicro = ref<boolean>(false)
const addPayroll = ref<boolean>(false)
const extraEmployees = ref<number>(0)
const addPension = ref<boolean>(false)
const dividendCount = ref<0 | 1 | 2 | 3 | 4>(0)
const payInstalments = ref<boolean>(false)
const incDate = ref<string>('2026-01-15')

const deadlineDates = computed(() => {
  const d = new Date(incDate.value)
  if (Number.isNaN(d.getTime())) return null
  const fmtDate = (dt: Date) => dt.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
  const csDue = new Date(d)
  csDue.setFullYear(csDue.getFullYear() + 1)
  csDue.setDate(csDue.getDate() + 14)

  const accDue = new Date(d)
  accDue.setMonth(accDue.getMonth() + 21)

  const ye = new Date(d.getFullYear() + 1, d.getMonth() + 1, 0)
  const ctPay = new Date(ye)
  ctPay.setMonth(ctPay.getMonth() + 9)
  ctPay.setDate(ctPay.getDate() + 1)

  const ctFile = new Date(ye)
  ctFile.setFullYear(ctFile.getFullYear() + 1)

  return {
    confirmationStatement: fmtDate(csDue),
    firstAccounts: fmtDate(accDue),
    ctPayment: fmtDate(ctPay),
    ct600Return: fmtDate(ctFile)
  }
})

const bestPlan = computed(() => {
  const cr = calcRates.value
  const bkMap = cr.bookkeepingMonthly ?? {}
  const bkPrices: Record<0 | 25 | 50 | 100, number> = {
    0: Number(bkMap['0'] ?? 0),
    25: Number(bkMap['25'] ?? 89),
    50: Number(bkMap['50'] ?? 119),
    100: Number(bkMap['100'] ?? 159)
  }
  const essential = { name: 'Essential', base: Number(cr.plans?.essential ?? 699), bk: bkPrices[txBand.value] * 12, saInc: 0 }
  const candidates: Array<{ name: string; base: number; bk: number; saInc: number }> = [essential]
  if (txBand.value <= 25) {
    candidates.push({ name: 'Managed', base: Number(cr.plans?.managed ?? 1699), bk: 0, saInc: 0 })
  }
  if (txBand.value <= 50) {
    candidates.push({ name: 'Managed Plus', base: Number(cr.plans?.managedPlus ?? 2199), bk: 0, saInc: 1 })
  }
  const saUnit = Number(cr.selfAssessmentAnnual ?? 200)
  const saCount = includeSa.value ? 1 : 0
  const costOf = (c: { base: number; bk: number; saInc: number }) =>
    c.base + c.bk + Math.max(0, saCount - c.saInc) * saUnit
  candidates.sort((a, b) => costOf(a) - costOf(b))
  return candidates[0] ?? essential
})

const recommendedTierName = computed(() => {
  const b = bestPlan.value
  return b.bk > 0 ? `${b.name} + Bookkeeping` : b.name
})

const estimatedYearly = computed(() => {
  const cr = calcRates.value
  const b = bestPlan.value
  const saCount = includeSa.value ? 1 : 0
  const saCost = Math.max(0, saCount - b.saInc) * Number(cr.selfAssessmentAnnual ?? 200)
  const vatCost = vatRegistered.value ? Number(cr.vatQuarterly ?? 119) * 4 : 0
  const faCost = addFreeAgent.value ? Number(cr.freeAgentMonthly ?? 20) * 12 : 0
  const microCost = isNonMicro.value ? Number(cr.smallCompanyUplift ?? 300) : 0
  const payrollCost = addPayroll.value
    ? (Number(cr.payrollMonthlyBase ?? 39) + extraEmployees.value * Number(cr.payrollExtraEmployeeMonthly ?? 10) + (addPension.value ? Number(cr.payrollPensionMonthly ?? 16) : 0)) * 12
    : 0
  const divCost = dividendCount.value * Number(cr.dividendDeclaration ?? 39)
  return b.base + b.bk + saCost + vatCost + faCost + microCost + payrollCost + divCost
})

function recordAccountingEstimate() {
  useApi().submitLead({
    leadType: 'accounting_estimate',
    jurisdiction: 'United Kingdom',
    service: 'Accounting & Tax',
    sourcePage: '/tax-accounting-compliance',
    metadata: {
      txBand: txBand.value,
      vatRegistered: vatRegistered.value,
      includeSa: includeSa.value,
      addFreeAgent: addFreeAgent.value,
      isNonMicro: isNonMicro.value,
      addPayroll: addPayroll.value,
      extraEmployees: extraEmployees.value,
      addPension: addPension.value,
      dividendCount: dividendCount.value,
      payInstalments: payInstalments.value,
      recommendedTier: recommendedTierName.value,
      estimatedYearly: estimatedYearly.value
    }
  }).catch(() => {})
}

const pillars = [
  {
    eyebrow: '01 · Companies House',
    title: 'Annual Statutory Accounts',
    description: 'Year-end FRS 105 / FRS 102 accounts prepared and filed publicly with Companies House before your statutory deadline.'
  },
  {
    eyebrow: '02 · HMRC',
    title: 'Corporation Tax (CT600)',
    description: 'Full tax computations, iXBRL tagging, and CT600 return submission — even if your company had zero profit or no UK customers.'
  },
  {
    eyebrow: '03 · Year-Round',
    title: 'Switching & Handover',
    description: 'Already formed elsewhere? We request your prior records from your previous accountant and authorise HMRC & CH agent access.'
  }
]

const bandBullets = [
  'First accounts due 21 months after incorporation, then 9 months post year-end',
  'CT600 required annually even for dormant or non-UK-trading companies',
  'Confirmation Statement (CS01) tracked to prevent compulsory strike-off',
  'Early guidance on director residency and double-taxation treaty implications'
]

const plans = [
  {
    name: 'Essential',
    audience: 'New or quiet companies keeping their own records',
    price: '£699',
    unit: '/year (no VAT added)',
    features: [
      'Annual statutory accounts (Companies House)',
      'Corporation Tax return (CT600) filed with HMRC',
      'One Confirmation Statement (£50 CH fee included)',
      'Deadline coordination all year · WhatsApp & email adviser'
    ]
  },
  {
    name: 'Managed',
    audience: 'Trading companies, up to 25 transactions / month',
    price: '£1,699',
    unit: '/year (no VAT added)',
    featured: true,
    features: [
      'Everything in Essential (£50 CH fee included)',
      'Monthly bookkeeping, up to 25 transactions',
      'Monthly record updates',
      'Receipt & transaction queries handled'
    ]
  },
  {
    name: 'Managed Plus',
    audience: 'Growing companies, up to 50 transactions / month',
    price: '£2,199',
    unit: 'from /year (no VAT added)',
    features: [
      'Everything in Managed',
      'Monthly bookkeeping, up to 50 transactions',
      'One director Self Assessment, where applicable',
      'Priority coordination (12 instalments for new companies)'
    ]
  }
]

const steps = [
  { num: '01', time: 'Day 1', title: 'Free review', desc: 'We check your filing history and upcoming statutory deadlines on Companies House.' },
  { num: '02', time: 'Week 1', title: 'Engagement letter', desc: 'Fixed price confirmed in writing alongside standard AML identity checks.' },
  { num: '03', time: 'Week 1–2', title: 'Handover', desc: 'We request prior-year accounts and trial balance from your previous accountant.' },
  { num: '04', time: 'Ongoing', title: 'Calendar live', desc: 'Authorised HMRC & CH agent access with every deadline tracked proactively.' }
]

const faqs = [
  {
    q: 'Do I need to file anything with HMRC or Companies House myself?',
    a: 'No. You accept one HMRC agent authorisation online; we then prepare and submit your accounts, CT600, VAT Returns, Confirmation Statement and, where included, payroll and Self Assessment. You approve your accounts before we file. The only thing we cannot do is pay the tax itself; we tell you exactly how much and how.'
  },
  {
    q: 'Does my UK company need annual accounts if I live abroad?',
    a: 'Yes. A non-resident director does not exempt the company. Directors remain responsible for accurate accounts being delivered on time, even when professionals prepare them.'
  },
  {
    q: 'What is the difference between annual accounts and a CT600?',
    a: 'Annual accounts show the company\'s financial position and are filed at Companies House. The CT600 is the Company Tax Return filed with HMRC, with tax computations. Their deadlines are different, and we coordinate both.'
  },
  {
    q: 'Do I still file if the company has no sales, or all customers are abroad?',
    a: 'Yes. Filing duties remain with zero sales or only overseas customers. A company with bank fees or subscriptions may not qualify as dormant just because revenue is zero; we review the actual activity first.'
  },
  {
    q: 'What if my company is dormant or my filings are overdue?',
    a: 'Genuinely dormant companies need a different service, from £249. For overdue accounts or returns, send us your company number; we estimate the catch-up hours at £117 an hour and confirm in writing before starting. Penalties and interest already charged are not included.'
  },
  {
    q: 'What exactly is included in Essential?',
    a: 'For an eligible micro-entity: annual accounts, the CT600 and one Confirmation Statement including the £50 Companies House fee, plus deadline coordination, for £699 a year with no VAT added. Bookkeeping, VAT Returns and software are separate.'
  },
  {
    q: 'Why is Managed cheaper than Essential plus bookkeeping?',
    a: 'Essential plus the 25-transaction add-on costs £699 + 12 × £89 = £1,767 a year. Managed includes the same bookkeeping for £1,699. The builder above always picks the cheaper route for you.'
  },
  {
    q: 'What counts as one bookkeeping transaction?',
    a: 'A recordable item such as a customer receipt, supplier payment, expense or bank fee. E-commerce payouts can contain many sales, refunds and fees, so one bank deposit is not always one transaction. We confirm the counting method for your platform first.'
  },
  {
    q: 'Are VAT Returns included?',
    a: 'No. VAT Returns are £119 a quarter on any plan, and VAT registration is £100 with a plan (£144 on its own). Whether you must register depends on your supplies, turnover and where goods are, not simply on having a UK company.'
  },
  {
    q: 'Why FreeAgent instead of Xero?',
    a: 'FreeAgent includes multi-currency on every plan for £20 a month through us. Xero\'s lowest UK plan with multi-currency is Comprehensive at £55 a month at its standard rate, so FreeAgent can save about £420 a year. If you already use Xero, we work with it.'
  },
  {
    q: 'Can I pay monthly?',
    a: 'Newly incorporated companies can pay in 12 instalments at exactly the same yearly price, subject to approval. Existing companies pay yearly. It is a 12-month engagement, not a cancel-anytime subscription.'
  },
  {
    q: 'Do I need to travel to the UK or appoint a UK director?',
    a: 'No. Identity checks, record sharing and approvals are all online, wherever you live. You do not need a UK-resident director to use our accounting service.'
  },
  {
    q: 'Does my UK company pay Corporation Tax if all customers are abroad?',
    a: 'A UK-incorporated company is generally within UK Corporation Tax, even with overseas customers. Where it is managed and controlled, permanent establishments and tax treaties can need closer review, which we flag and quote separately.'
  },
  {
    q: 'Can I pay myself dividends or a salary from abroad?',
    a: 'Yes, lawfully, but they are treated differently. Dividends need distributable profits and proper paperwork (£39 per declaration). Salary involves PAYE (from £39 a month). Your country of residence may tax you personally, so take local advice.'
  },
  {
    q: 'Do Amazon or Shopify sellers need UK VAT registration?',
    a: 'Possibly. For Amazon FBA, where stock is held and how it is imported can be decisive; for Shopify, the goods and where customers are matter. Neither platform automatically creates or removes a UK VAT requirement. We assess and quote VAT work separately.'
  },
  {
    q: 'Can you take over from my current accountant?',
    a: 'Yes, even if another provider formed the company. We request professional clearance, previous accounts, CT600s and records, then send you one HMRC invitation. Overdue periods are assessed separately so the ongoing plan starts clean.'
  },
  {
    q: 'What documents do I need to start?',
    a: 'Company number, director and beneficial-owner details, latest accounts and tax filings, bank statements and sales or expense records. E-commerce sellers may also need payment-processor and marketplace exports. We send a tailored checklist after review.'
  },
  {
    q: 'What if you cannot accept my company?',
    a: 'You receive a full refund. Work only begins after our checks and professional acceptance.'
  }
]

const { templateProps, extraSections } = await useAdvisoryPage('tax-accounting-compliance', {
  seoTitle: 'UK Accounting for Non-Resident Directors from £699/yr | UK Business Experts',
  seoDescription: 'Annual statutory accounts, CT600 Corporation Tax returns, managed bookkeeping, and MTD VAT filings for UK companies with non-resident directors.',
  eyebrow: 'Advisory · Accounting & Tax',
  heroTitle: 'UK Accounting for Non-Resident Directors',
  heroSubtitle: "Your UK company's books, statutory accounts, and CT600 Corporation Tax returns handled from London — while you run your business from anywhere.",
  pillarsEyebrow: 'Statutory Obligations',
  pillarsHeading: 'The UK keeps the deadlines, even when you are abroad',
  pillars,
  bandEyebrow: 'Accredited UK Partner',
  bandTitle: 'Built for international directors & cross-border founders',
  bandSubtitle: 'Delivered by our accredited UK accounting partner with clear scope and fixed annual pricing.',
  bandBullets,
  plansEyebrow: 'Fixed Yearly Fees',
  plansHeading: 'Pick by activity, not by guesswork',
  plans,
  stepsEyebrow: 'Switching To Us',
  stepsHeading: 'Formed elsewhere? We take it from here',
  steps,
  faqsEyebrow: 'Accounting FAQs',
  faqsHeading: 'Questions directors abroad ask us most',
  faqs
})

const calcRates = computed<Record<string, any>>(() => extraSections.value?.calculatorRates ?? {})
</script>

<template>
  <AdvisoryPageTemplate v-bind="templateProps">
    <template #interactive>
      <!-- Interactive 4-Question Accounting Estimator -->
      <section class="section-spacious bg-canvas-depth border-b border-line">
        <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-7 space-y-5">
            <h2 class="font-display text-2xl sm:text-3xl font-normal text-midnight">
              Answer four questions. See your exact yearly price.
            </h2>
            <div class="rounded-2xl bg-surface border border-line p-6 space-y-5 shadow-card">
              <div>
                <p class="text-xs font-semibold text-midnight mb-2">1. Monthly bookkeeping transactions</p>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    v-for="opt in [
                      { val: 0 as const, label: 'None (DIY)' },
                      { val: 25 as const, label: 'Up to 25 / mo' },
                      { val: 50 as const, label: 'Up to 50 / mo' },
                      { val: 100 as const, label: 'Up to 100 / mo' }
                    ]"
                    :key="opt.val"
                    type="button"
                    class="rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors"
                    :class="txBand === opt.val ? 'bg-midnight text-white border-midnight' : 'bg-white text-midnight border-line'"
                    @click="txBand = opt.val"
                  >
                    {{ opt.label }}
                  </button>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label class="flex items-center gap-2.5 rounded-lg bg-white border border-line px-4 py-3 text-xs font-semibold text-midnight cursor-pointer">
                  <input v-model="vatRegistered" type="checkbox" class="accent-ultramarine">
                  <span>2. Quarterly VAT Returns (£119 / quarter)</span>
                </label>
                <label class="flex items-center gap-2.5 rounded-lg bg-white border border-line px-4 py-3 text-xs font-semibold text-midnight cursor-pointer">
                  <input v-model="includeSa" type="checkbox" class="accent-ultramarine">
                  <span>3. Director Self Assessment (£200; incl. in Plus)</span>
                </label>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label class="flex items-center gap-2.5 rounded-lg bg-white border border-line px-4 py-3 text-xs font-semibold text-midnight cursor-pointer">
                  <input v-model="addFreeAgent" type="checkbox" class="accent-ultramarine">
                  <span>4. FreeAgent multi-currency feeds (£20/mo · £240/yr)</span>
                </label>
                <label class="flex items-center gap-2.5 rounded-lg bg-white border border-line px-4 py-3 text-xs font-semibold text-midnight cursor-pointer">
                  <input v-model="isNonMicro" type="checkbox" class="accent-ultramarine">
                  <span>5. Small company (not micro-entity) (+£300/yr)</span>
                </label>
                <label class="flex items-center gap-2.5 rounded-lg bg-white border border-line px-4 py-3 text-xs font-semibold text-midnight cursor-pointer">
                  <input v-model="addPayroll" type="checkbox" class="accent-ultramarine">
                  <span>6. Director payroll PAYE (£39/mo + £10/emp)</span>
                </label>
                <div class="rounded-lg bg-white border border-line px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-midnight">
                  <span>7. Dividend vouchers (£39 each)</span>
                  <select v-model.number="dividendCount" class="rounded border border-line bg-surface px-2 py-1 text-xs">
                    <option :value="0">0 / yr</option>
                    <option :value="1">1 / yr</option>
                    <option :value="2">2 / yr</option>
                    <option :value="3">3 / yr</option>
                    <option :value="4">4 / yr</option>
                  </select>
                </div>
              </div>

              <div v-if="addPayroll" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="rounded-lg bg-white border border-line px-4 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-midnight">
                  <span>Additional employees (+£10/mo each)</span>
                  <select v-model.number="extraEmployees" class="rounded border border-line bg-surface px-2 py-1 text-xs">
                    <option v-for="n in [0, 1, 2, 3, 4, 5]" :key="n" :value="n">+{{ n }} employee{{ n === 1 ? '' : 's' }}</option>
                  </select>
                </div>
                <label class="flex items-center gap-2.5 rounded-lg bg-white border border-line px-4 py-2.5 text-xs font-semibold text-midnight cursor-pointer">
                  <input v-model="addPension" type="checkbox" class="accent-ultramarine">
                  <span>Auto-enrolment pension submission (+£16/mo)</span>
                </label>
              </div>

              <div class="pt-4 border-t border-line flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span class="text-xs text-black block">Recommended: <strong class="text-ultramarine">{{ recommendedTierName }}</strong> (£0 VAT added)</span>
                  <div class="flex items-baseline gap-2">
                    <strong class="font-display text-4xl font-normal text-midnight tabular-nums">
                      £{{ payInstalments ? (estimatedYearly / 12).toFixed(2) : estimatedYearly.toLocaleString() }}
                    </strong>
                    <span class="text-xs text-black">{{ payInstalments ? '/ month (12 instalments)' : '/ year' }}</span>
                  </div>
                  <div class="flex items-center gap-3 mt-1.5 text-xs">
                    <button type="button" class="underline font-semibold" :class="!payInstalments ? 'text-ultramarine' : 'text-black'" @click="payInstalments = false">Pay yearly</button>
                    <button type="button" class="underline font-semibold" :class="payInstalments ? 'text-ultramarine' : 'text-black'" @click="payInstalments = true">12 instalments (new companies)</button>
                  </div>
                </div>
                <NuxtLink to="/contact" class="btn-primary !py-2.5 !px-5 !text-sm" @click="recordAccountingEstimate">
                  Confirm written scope →
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Live Deadline Calendar + Late-Filing Penalty Comparison -->
          <div class="lg:col-span-5 space-y-6">
            <div class="rounded-2xl bg-surface border border-line p-6 space-y-4 shadow-card">
              <div class="flex items-center justify-between">
                <span class="text-[11px] font-bold uppercase tracking-wider text-ultramarine">Your Deadline Calendar</span>
                <span class="badge-champagne">Live</span>
              </div>
              <h3 class="font-display text-2xl font-normal text-midnight">When is your company due?</h3>
              <div>
                <label for="inc-date" class="block text-xs font-semibold text-midnight mb-1.5">Your company's date of incorporation</label>
                <input id="inc-date" v-model="incDate" type="date" class="w-full rounded-lg border border-line bg-white px-3.5 py-2 text-sm text-midnight focus:border-ultramarine focus:outline-none">
              </div>
              <dl v-if="deadlineDates" class="divide-y divide-line text-xs">
                <div class="py-2 flex justify-between gap-3">
                  <dt class="text-black">Confirmation Statement</dt>
                  <dd class="font-semibold text-midnight">{{ deadlineDates.confirmationStatement }}</dd>
                </div>
                <div class="py-2 flex justify-between gap-3">
                  <dt class="text-black">First annual accounts</dt>
                  <dd class="font-semibold text-midnight">{{ deadlineDates.firstAccounts }}</dd>
                </div>
                <div class="py-2 flex justify-between gap-3">
                  <dt class="text-black">Corporation Tax payment</dt>
                  <dd class="font-semibold text-midnight">{{ deadlineDates.ctPayment }}</dd>
                </div>
                <div class="py-2 flex justify-between gap-3">
                  <dt class="text-black">CT600 return</dt>
                  <dd class="font-semibold text-midnight">{{ deadlineDates.ct600Return }}</dd>
                </div>
              </dl>
              <p class="text-[11px] text-black">Simplified for a company's first year using standard UK rules. We confirm your exact dates on the Companies House register when you join.</p>
            </div>

            <div class="hero-midnight rounded-2xl border border-white/10 shadow-elevated p-6 sm:p-7 space-y-4">
              <h3 class="font-display text-2xl font-normal text-white">
                A missed date costs more than a year of Essential
              </h3>
              <p class="text-xs text-white leading-relaxed">
                Companies House and HMRC apply automatic penalties even when a company had zero profit.
              </p>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p class="text-[11px] font-bold uppercase tracking-wider text-champagne mb-2">Companies House · Accounts</p>
                  <dl class="divide-y divide-white/10 text-xs">
                    <div class="py-1.5 flex justify-between gap-2"><dt class="text-white">Up to 1 month</dt><dd class="font-bold text-champagne">£150</dd></div>
                    <div class="py-1.5 flex justify-between gap-2"><dt class="text-white">1–3 months</dt><dd class="font-bold text-champagne">£375</dd></div>
                    <div class="py-1.5 flex justify-between gap-2"><dt class="text-white">3–6 months</dt><dd class="font-bold text-champagne">£750</dd></div>
                    <div class="py-1.5 flex justify-between gap-2"><dt class="text-white">Over 6 months</dt><dd class="font-bold text-champagne">£1,500</dd></div>
                  </dl>
                </div>
                <div>
                  <p class="text-[11px] font-bold uppercase tracking-wider text-champagne mb-2">HMRC · Late CT600</p>
                  <dl class="divide-y divide-white/10 text-xs">
                    <div class="py-1.5 flex justify-between gap-2"><dt class="text-white">1 day late</dt><dd class="font-bold text-champagne">£100</dd></div>
                    <div class="py-1.5 flex justify-between gap-2"><dt class="text-white">3 months late</dt><dd class="font-bold text-champagne">+£100</dd></div>
                    <div class="py-1.5 flex justify-between gap-2"><dt class="text-white">6 months late</dt><dd class="font-bold text-champagne">+10% tax</dd></div>
                    <div class="py-1.5 flex justify-between gap-2"><dt class="text-white">12 months late</dt><dd class="font-bold text-champagne">+10% tax</dd></div>
                  </dl>
                </div>
              </div>
              <p class="text-[11px] text-white/75">Companies House penalties double if accounts are late two years in a row. HMRC penalties rise if returns are late three times in a row.</p>
            </div>
          </div>
        </div>

        <!-- Add only what your company needs -->
        <div class="container-site mt-12 pt-10 border-t border-line">
          <div class="max-w-2xl mb-6">
            <h3 class="font-display text-2xl font-normal text-midnight">Add only what your company needs</h3>
            <p class="mt-1 text-sm text-black">Optional monthly bookkeeping, quarterly VAT, and dormant account add-ons.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">Bookkeeping (up to 25 tx)</p>
                <p class="text-xs text-black">Monthly, added to Essential</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£89 /mo</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">Bookkeeping (up to 50 tx)</p>
                <p class="text-xs text-black">Monthly ledger reconciliation</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£119 /mo</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">Bookkeeping (up to 100 tx)</p>
                <p class="text-xs text-black">Monthly high-volume ledger</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£159 /mo</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">VAT return (MTD)</p>
                <p class="text-xs text-black">Making Tax Digital, quarterly</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£119 /qtr</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">Dormant company accounts</p>
                <p class="text-xs text-black">For companies with no activity</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">from £249</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">FreeAgent bank feeds</p>
                <p class="text-xs text-black">Multi-currency (vs Xero £55/mo)</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£20 /mo</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">UK VAT registration</p>
                <p class="text-xs text-black">£144 standalone without a plan</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£100 w/ plan</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">Director Self Assessment</p>
                <p class="text-xs text-black">1 included in Managed Plus</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£200 /yr</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">PAYE &amp; RTI payroll</p>
                <p class="text-xs text-black">+ £10/employee · £16 pension</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">from £39 /mo</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">Dividend declaration</p>
                <p class="text-xs text-black">Board minutes &amp; tax voucher</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£39 /decl.</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">Overdue filings catch-up</p>
                <p class="text-xs text-black">Estimated in writing upfront</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">£117 /hr</span>
            </div>
            <div class="rounded-xl bg-surface border border-line p-4 flex items-center justify-between gap-3">
              <div>
                <p class="text-sm font-bold text-midnight">Small company (not micro-entity)</p>
                <p class="text-xs text-black">Fuller statutory accounts</p>
              </div>
              <span class="font-sans text-base font-extrabold text-ultramarine whitespace-nowrap">+£300 /yr</span>
            </div>
          </div>

          <!-- Plan Comparison Table -->
          <div class="mt-10 rounded-2xl border border-line bg-white shadow-card overflow-x-auto">
            <table class="w-full min-w-[640px] text-left border-collapse text-sm">
              <thead>
                <tr class="bg-midnight text-white">
                  <th class="py-3.5 px-5 font-sans text-xs font-bold uppercase tracking-wider">Feature</th>
                  <th class="py-3.5 px-4 font-sans text-xs font-bold uppercase tracking-wider text-center">Essential (£699/yr)</th>
                  <th class="py-3.5 px-4 font-sans text-xs font-bold uppercase tracking-wider text-center text-champagne">Managed (£1,699/yr)</th>
                  <th class="py-3.5 px-4 font-sans text-xs font-bold uppercase tracking-wider text-center">Managed Plus (from £2,199/yr)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-line">
                <tr class="hover:bg-canvas transition-colors">
                  <td class="py-3 px-5 font-medium text-black">Annual accounts + CT600</td>
                  <td class="py-3 px-4 text-center font-semibold text-ok">✓</td>
                  <td class="py-3 px-4 text-center font-semibold text-ok bg-ultramarine-soft/40">✓</td>
                  <td class="py-3 px-4 text-center font-semibold text-ok">✓</td>
                </tr>
                <tr class="hover:bg-canvas transition-colors">
                  <td class="py-3 px-5 font-medium text-black">Confirmation Statement + £50 fee</td>
                  <td class="py-3 px-4 text-center font-semibold text-ok">✓</td>
                  <td class="py-3 px-4 text-center font-semibold text-ok bg-ultramarine-soft/40">✓</td>
                  <td class="py-3 px-4 text-center font-semibold text-ok">✓</td>
                </tr>
                <tr class="hover:bg-canvas transition-colors">
                  <td class="py-3 px-5 font-medium text-black">Monthly bookkeeping</td>
                  <td class="py-3 px-4 text-center text-black">Add-on from £89/mo</td>
                  <td class="py-3 px-4 text-center font-semibold text-midnight bg-ultramarine-soft/40">Up to 25 tx</td>
                  <td class="py-3 px-4 text-center font-semibold text-midnight">Up to 50 tx</td>
                </tr>
                <tr class="hover:bg-canvas transition-colors">
                  <td class="py-3 px-5 font-medium text-black">Director Self Assessment</td>
                  <td class="py-3 px-4 text-center text-black">£200 add-on</td>
                  <td class="py-3 px-4 text-center text-black bg-ultramarine-soft/40">£200 add-on</td>
                  <td class="py-3 px-4 text-center font-semibold text-ok">1 included</td>
                </tr>
                <tr class="hover:bg-canvas transition-colors">
                  <td class="py-3 px-5 font-medium text-black">VAT Returns (quarterly)</td>
                  <td class="py-3 px-4 text-center text-black">£119 / quarter</td>
                  <td class="py-3 px-4 text-center text-black bg-ultramarine-soft/40">£119 / quarter</td>
                  <td class="py-3 px-4 text-center text-black">£119 / quarter</td>
                </tr>
                <tr class="hover:bg-canvas transition-colors">
                  <td class="py-3 px-5 font-medium text-black">Accounting software</td>
                  <td colspan="3" class="py-3 px-4 text-center text-black">FreeAgent £20/month through us, or your own Xero at Xero's published price</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- Why directors abroad need this -->
      <section class="section-spacious bg-surface border-b border-line">
        <div class="container-site space-y-10">
          <div class="max-w-2xl space-y-3">
            <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
              The UK keeps the deadlines. Even when you're not there.
            </h2>
            <p class="text-base text-black leading-relaxed">
              A UK limited company files the same documents every year, whoever runs it and wherever they live. Most problems for overseas founders come from post they never see and dates nobody reminded them of.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div class="card-premium p-6 space-y-2">
              <span class="badge-champagne">Companies House</span>
              <h3 class="font-display text-xl font-normal text-midnight pt-1">Annual accounts</h3>
              <p class="text-sm text-black leading-relaxed">
                Filed every year, publicly. First accounts are due 21 months after incorporation, then 9 months after each year end.
              </p>
            </div>
            <div class="card-premium p-6 space-y-2">
              <span class="badge-champagne">HMRC</span>
              <h3 class="font-display text-xl font-normal text-midnight pt-1">Corporation Tax return</h3>
              <p class="text-sm text-black leading-relaxed">
                A CT600 every year, even with no profit or no UK customers. Tax is paid 9 months and 1 day after the period ends.
              </p>
            </div>
            <div class="card-premium p-6 space-y-2">
              <span class="badge-champagne">Companies House</span>
              <h3 class="font-display text-xl font-normal text-midnight pt-1">Confirmation Statement</h3>
              <p class="text-sm text-black leading-relaxed">
                Confirms directors, shareholders and address once a year. Late filing can lead to the company being struck off.
              </p>
            </div>
            <div class="card-premium p-6 space-y-2">
              <span class="badge-champagne">Abroad</span>
              <h3 class="font-display text-xl font-normal text-midnight pt-1">Your own position</h3>
              <p class="text-sm text-black leading-relaxed">
                Where you live can affect how you and the company are taxed. We flag it early and point you to the right adviser.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Qualified accountants. One point of contact. -->
      <section class="section-spacious bg-canvas-depth border-b border-line">
        <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-6 space-y-5">
            <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
              Qualified accountants. One point of contact.
            </h2>
            <p class="text-base text-black leading-relaxed">
              Your filings are prepared by our UK accounting partner, a team holding chartered and certified designations and covered by professional indemnity insurance. UK Business Experts manages your file, your deadlines and every question, so you never chase two firms.
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div class="rounded-xl bg-white border border-line p-4 space-y-1">
                <p class="font-sans text-xs font-bold text-ultramarine">01 · We collect, they prepare</p>
                <p class="text-xs text-black leading-relaxed">We gather your bank statements and receipts; the accountants prepare, review and file.</p>
              </div>
              <div class="rounded-xl bg-white border border-line p-4 space-y-1">
                <p class="font-sans text-xs font-bold text-ultramarine">02 · You approve before filing</p>
                <p class="text-xs text-black leading-relaxed">Nothing goes to Companies House or HMRC until you have seen and approved it.</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            <div class="card-premium p-4 space-y-1">
              <p class="font-display text-2xl font-normal text-midnight">FCCA</p>
              <p class="text-xs text-black">Fellow Chartered Certified Accountant</p>
            </div>
            <div class="card-premium p-4 space-y-1">
              <p class="font-display text-2xl font-normal text-midnight">ACCA</p>
              <p class="text-xs text-black">Chartered Certified Accountant</p>
            </div>
            <div class="card-premium p-4 space-y-1">
              <p class="font-display text-2xl font-normal text-midnight">ACMA</p>
              <p class="text-xs text-black">Associate Chartered Management Accountant</p>
            </div>
            <div class="card-premium p-4 space-y-1">
              <p class="font-display text-2xl font-normal text-midnight">CGMA</p>
              <p class="text-xs text-black">Chartered Global Management Accountant</p>
            </div>
            <div class="card-premium p-4 space-y-1">
              <p class="font-display text-2xl font-normal text-midnight">ATT</p>
              <p class="text-xs text-black">Association of Taxation Technicians</p>
            </div>
            <div class="card-premium p-4 space-y-1">
              <p class="font-display text-2xl font-normal text-ultramarine">PII</p>
              <p class="text-xs text-black">Professional indemnity insurance in place</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Switching to us: Formed elsewhere? We take it from here. -->
      <section class="hero-midnight section-spacious border-b border-white/10">
        <CommonPortalLineArt variant="dark" position="right" />
        <div class="relative container-site space-y-10">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div class="max-w-2xl space-y-3">
              <h2 class="font-display text-3xl sm:text-4xl font-normal text-white">
                Formed elsewhere? We take it from here.
              </h2>
              <p class="text-base text-white leading-relaxed">
                Most of our accounting clients did not form their company with us. Moving is simple and you keep your company exactly as it is.
              </p>
            </div>
            <div class="flex flex-wrap gap-2.5">
              <NuxtLink to="/jurisdictions/united-kingdom" class="btn-champagne !py-2.5 !px-4 !text-xs">UK formation →</NuxtLink>
              <NuxtLink to="/jurisdictions" class="btn-outline !py-2.5 !px-4 !text-xs">All 11 jurisdictions</NuxtLink>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-5 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-champagne">01 · Day 1</span>
              <h3 class="font-display text-lg font-normal text-white">Free review</h3>
              <p class="text-xs text-white leading-relaxed">We check your filing history and next deadlines on the public register.</p>
            </div>
            <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-5 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-champagne">02 · Week 1</span>
              <h3 class="font-display text-lg font-normal text-white">Engagement letter</h3>
              <p class="text-xs text-white leading-relaxed">Fixed price in writing, and identity checks for each director.</p>
            </div>
            <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-5 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-champagne">03 · Week 1–2</span>
              <h3 class="font-display text-lg font-normal text-white">Handover</h3>
              <p class="text-xs text-white leading-relaxed">We request your records from your current accountant.</p>
            </div>
            <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-5 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-champagne">04 · Week 2</span>
              <h3 class="font-display text-lg font-normal text-white">Agent access</h3>
              <p class="text-xs text-white leading-relaxed">We are authorised as your agent with HMRC and Companies House.</p>
            </div>
            <div class="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 p-5 space-y-2">
              <span class="text-[11px] font-bold uppercase tracking-wider text-champagne">05 · Ongoing</span>
              <h3 class="font-display text-lg font-normal text-white">Calendar live</h3>
              <p class="text-xs text-white leading-relaxed">Every deadline tracked, with reminders well before each one.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- How we file for you -->
      <section id="we-file" class="section-spacious bg-canvas-depth border-b border-line">
        <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-7 space-y-6">
            <div class="space-y-2">
              <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-ultramarine">How we file for you</p>
              <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">You approve once. We submit everything.</h2>
              <p class="text-sm sm:text-base text-black leading-relaxed">No HMRC logins, no Companies House portals. We become your company's authorised agent and file in its name, on time.</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div class="card-premium p-5 space-y-1.5">
                <span class="text-xs font-bold text-ultramarine">01 · HMRC invitation</span>
                <p class="text-xs text-black">An official agent authorisation request arrives by email.</p>
              </div>
              <div class="card-premium p-5 space-y-1.5">
                <span class="text-xs font-bold text-ultramarine">02 · Accept online</span>
                <p class="text-xs text-black">A few minutes, from any country. The only portal step you ever take.</p>
              </div>
              <div class="card-premium p-5 space-y-1.5">
                <span class="text-xs font-bold text-ultramarine">03 · Approve accounts</span>
                <p class="text-xs text-black">We prepare the accounts and tax computation and send them to you to approve.</p>
              </div>
              <div class="card-premium p-5 space-y-1.5">
                <span class="text-xs font-bold text-ultramarine">04 · File and confirm</span>
                <p class="text-xs text-black">Proof of every submission, and exactly what tax to pay, how and when.</p>
              </div>
            </div>
          </div>
          <div class="lg:col-span-5 rounded-2xl bg-surface border border-line p-6 sm:p-7 space-y-4">
            <h3 class="font-display text-xl font-normal text-midnight">Submitted by us, for you</h3>
            <ul class="space-y-2 text-sm text-black">
              <li>✓ Annual accounts to Companies House</li>
              <li>✓ Corporation Tax return (CT600) to HMRC</li>
              <li>✓ VAT Returns, every quarter</li>
              <li>✓ Confirmation Statement</li>
              <li>✓ Payroll (RTI) submissions</li>
              <li>✓ Director Self Assessment, where included</li>
              <li>✓ Replies to HMRC and Companies House letters about your filings</li>
            </ul>
            <p class="text-xs text-black pt-2 border-t border-line">The one thing we can't do for you is pay the tax itself; we tell you exactly how much and how.</p>
          </div>
        </div>
      </section>

      <!-- Software comparison & 10-country coordination -->
      <section class="section-spacious bg-surface border-b border-line">
        <div class="container-site space-y-12">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div class="lg:col-span-6 space-y-3">
              <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-ultramarine">Software for international companies</p>
              <h2 class="font-display text-3xl font-normal text-midnight">Multi-currency books for £20 a month.</h2>
              <p class="text-sm text-black leading-relaxed">FreeAgent includes multi-currency (GBP, EUR, USD and more) on every plan and links to your accounting team from day one. Already on Xero? We work with it at Xero's published price.</p>
            </div>
            <div class="lg:col-span-6 rounded-2xl bg-white border border-line p-6 shadow-card">
              <table class="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr class="border-b border-line text-[11px] uppercase tracking-wider text-black">
                    <th class="py-2">Plan</th>
                    <th class="py-2">Monthly</th>
                    <th class="py-2 text-right">Yearly</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-line">
                  <tr><td class="py-2.5 text-black">Xero Grow (no multi-currency)</td><td class="py-2.5">£39/mo</td><td class="py-2.5 text-right">N/A</td></tr>
                  <tr><td class="py-2.5 text-black">Xero Comprehensive</td><td class="py-2.5">£55/mo</td><td class="py-2.5 text-right">£660</td></tr>
                  <tr><td class="py-2.5 text-black">FreeAgent direct</td><td class="py-2.5">£33/mo</td><td class="py-2.5 text-right">£396</td></tr>
                  <tr class="bg-ultramarine-soft/40"><td class="py-2.5 font-bold text-midnight">FreeAgent through us</td><td class="py-2.5 font-bold text-ultramarine">£20/mo</td><td class="py-2.5 text-right font-bold text-ultramarine">£240</td></tr>
                </tbody>
              </table>
              <p class="text-xs font-semibold text-midnight mt-3">You save £420 a year compared with Xero Comprehensive.</p>
            </div>
          </div>

          <div class="pt-8 border-t border-line space-y-5">
            <div>
              <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-ultramarine">Companies outside the UK too</p>
              <h3 class="font-display text-2xl font-normal text-midnight">One team for your company, in any of 11 countries.</h3>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
              <NuxtLink to="/jurisdictions/united-states" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">United States</strong><span class="text-black">IRS Form 5472 + 1120</span></NuxtLink>
              <NuxtLink to="/jurisdictions/hong-kong" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">Hong Kong</strong><span class="text-black">Audit + Profits Tax Return</span></NuxtLink>
              <NuxtLink to="/jurisdictions/united-arab-emirates" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">UAE</strong><span class="text-black">Corporate tax + VAT</span></NuxtLink>
              <NuxtLink to="/jurisdictions/singapore" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">Singapore</strong><span class="text-black">Annual return + tax</span></NuxtLink>
              <NuxtLink to="/jurisdictions/ireland" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">Ireland</strong><span class="text-black">CRO + Revenue filings</span></NuxtLink>
              <NuxtLink to="/jurisdictions/germany" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">Germany</strong><span class="text-black">Tax adviser accounts</span></NuxtLink>
              <NuxtLink to="/jurisdictions/france" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">France</strong><span class="text-black">Expert-comptable</span></NuxtLink>
              <NuxtLink to="/jurisdictions/estonia" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">Estonia</strong><span class="text-black">Annual report</span></NuxtLink>
              <NuxtLink to="/jurisdictions/malta" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">Malta</strong><span class="text-black">Audit + tax return</span></NuxtLink>
              <NuxtLink to="/jurisdictions/united-kingdom" class="rounded-xl bg-white border border-line p-3.5 hover:border-ultramarine"><strong class="block text-midnight">United Kingdom</strong><span class="text-black">Accounts + CT600</span></NuxtLink>
            </div>
          </div>
        </div>
      </section>
    </template>
  </AdvisoryPageTemplate>
</template>
