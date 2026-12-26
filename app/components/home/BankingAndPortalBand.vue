<script setup lang="ts">
const portalFeatures = [
  {
    title: 'Digital Document Vault',
    desc: 'Instant PDF access to your Certificate of Incorporation, Articles of Association, Share Certificates, and Statutory Registers.'
  },
  {
    title: 'ACSP-Ready ID Verification',
    desc: 'Streamlined online KYC & identity verification for UK and non-resident directors, compliant with Economic Crime Act standards.'
  },
  {
    title: 'Automated Filing Reminders',
    desc: 'Never miss a Confirmation Statement, Corporation Tax return, Annual Accounts, or VAT deadline across your active entities.'
  },
  {
    title: 'London Registered Office Mailroom',
    desc: 'Official HMRC and Companies House statutory mail received at 124 City Road, EC1V, scanned and forwarded the same business day.'
  }
]

const bankingPartners = [
  { name: 'Wise Business', region: 'UK · EU · Global Multi-Currency', note: 'GBP sort code, EUR IBAN & USD routing' },
  { name: 'Airwallex', region: 'Global Cross-Border EMIs', note: 'Multi-currency treasury & marketplace payouts' },
  { name: 'Revolut Business', region: 'UK & EEA Entities', note: 'Corporate cards & FX management' },
  { name: 'Tide', region: 'UK Resident & Hybrid Founders', note: 'Fast UK business current accounts' },
  { name: 'Mercury', region: 'US LLC & C-Corp', note: 'Remote US banking with IRS EIN' },
  { name: 'Wio Business', region: 'UAE Mainland & Freezone', note: 'Digital AED & USD corporate accounts' }
]
</script>

<template>
  <section class="relative overflow-hidden section-spacious bg-white border-y border-line">
    <CommonPortalLineArt variant="light" position="left" />
    <div class="relative container-site">
      <div class="max-w-2xl mx-auto text-center mb-12">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          Everything to run your company after day one
        </h2>
        <p class="mt-4 text-base sm:text-lg text-black leading-relaxed">
          Beyond incorporation certificates, you get structured compliance tracking, London mail handling, and realistic business bank account preparation.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <!-- Left: Online Company Manager & Compliance -->
        <div class="lg:col-span-7 rounded-2xl bg-white border border-line p-7 sm:p-8 shadow-card flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-line">
              <div>
                <h3 class="font-display text-2xl font-normal text-midnight">
                  Digital Governance &amp; Compliance Hub
                </h3>
              </div>
              <span class="badge-champagne shrink-0">Included</span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div
                v-for="item in portalFeatures"
                :key="item.title"
                class="rounded-xl border border-line bg-canvas p-4 space-y-1.5 hover:bg-white hover:border-ultramarine hover:shadow-card transition-all duration-200"
              >
                <h4 class="font-sans text-sm font-bold text-midnight">{{ item.title }}</h4>
                <p class="text-xs sm:text-sm text-black leading-relaxed">{{ item.desc }}</p>
              </div>
            </div>
          </div>

          <div class="mt-6 pt-5 border-t border-line flex flex-wrap items-center justify-between gap-3">
            <p class="text-xs font-medium text-black">
              Managed by London corporate administrators &amp; qualified UK accountants.
            </p>
            <NuxtLink to="/corporate-services" class="text-xs font-semibold text-ultramarine hover:underline underline-offset-2">
              Explore corporate services →
            </NuxtLink>
          </div>
        </div>

        <!-- Right: Banking & EMI Onboarding Ecosystem -->
        <div class="lg:col-span-5 rounded-2xl hero-midnight border border-midnight p-7 sm:p-8 shadow-elevated flex flex-col justify-between">
          <div>
            <h3 class="font-display text-2xl font-normal text-white">
              Business bank &amp; EMI preparation
            </h3>
            <p class="mt-2 text-sm text-white leading-relaxed">
              We match your residency and sector before incorporation and assemble a clean KYC &amp; source-of-funds pack for leading fintechs and banks.
            </p>

            <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              <div
                v-for="bank in bankingPartners"
                :key="bank.name"
                class="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 flex items-center justify-between gap-3"
              >
                <div>
                  <p class="font-sans text-sm font-bold text-white">{{ bank.name }}</p>
                  <p class="text-[11px] text-white">{{ bank.note }}</p>
                </div>
                <span class="text-[10px] font-semibold uppercase tracking-wider text-champagne text-right shrink-0">
                  {{ bank.region }}
                </span>
              </div>
            </div>
          </div>

          <div class="mt-6 pt-4 border-t border-white/15 flex items-center justify-between gap-3">
            <p class="text-[11px] text-white">
              Approval is always at each institution’s discretion.
            </p>
            <NuxtLink to="/bank-account-assistance" class="text-xs font-semibold text-champagne hover:text-white transition-colors shrink-0">
              Banking prep →
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
