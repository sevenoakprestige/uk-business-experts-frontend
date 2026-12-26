<script setup lang="ts">
const { services: SERVICES } = await useSiteBootstrap()

const steps = [
  {
    num: '01',
    title: 'Share your business plan',
    desc: 'Tell us where you live, where your customers are, and how you plan to bank. We reply with a written scope and transparent government fees.'
  },
  {
    num: '02',
    title: 'Complete AML & KYC checks',
    desc: 'Upload passport and address verification securely under UK GDPR — protecting you, your company, and future banking applications.'
  },
  {
    num: '03',
    title: 'Registry filing & certificates',
    desc: 'We prepare and file your incorporation documents directly with Companies House or the relevant overseas registry.'
  },
  {
    num: '04',
    title: 'Banking prep & ongoing tax',
    desc: 'Receive your digital company kit, prepare your business bank or EMI application, and stay compliant with annual accounting.'
  }
]
</script>

<template>
  <!-- Services Grid -->
  <section id="services" class="section-spacious bg-canvas-depth">
    <div class="container-site">
      <div class="max-w-2xl mb-12">
        
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          Formation, banking prep, and ongoing compliance
        </h2>
        <p class="mt-4 text-base sm:text-lg text-black leading-relaxed">
          Everything required to incorporate cleanly, prepare for banking, and keep statutory filings in order — under one London-based team.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <NuxtLink
          v-for="(srv, idx) in SERVICES"
          :key="srv.slug"
          :to="srv.to"
          class="group rounded-2xl border p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card"
          :class="idx === SERVICES.length - 1
            ? 'bg-midnight text-white border-midnight'
            : 'bg-white text-black border-line hover:border-ultramarine'"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              
              
            </div>

            <h3
              class="font-display text-lg font-normal mb-2"
              :class="idx === SERVICES.length - 1 ? 'text-white' : 'text-midnight group-hover:text-ultramarine'"
            >
              {{ srv.title }}
            </h3>
            <p
              class="text-sm leading-relaxed"
              :class="idx === SERVICES.length - 1 ? 'text-white' : 'text-black'"
            >
              {{ srv.shortDesc }}
            </p>
          </div>

          
        </NuxtLink>
      </div>
    </div>
  </section>

  <!-- How It Works (Midnight/Champagne step numbers - Zero Red) -->
  <section class="section-spacious bg-surface border-y border-line">
    <div class="container-site">
      <div class="max-w-2xl mb-12">
        
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
          Four clear steps from enquiry to trading
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="item in steps"
          :key="item.num"
          class="rounded-2xl bg-white border border-line p-6 space-y-3"
        >
          
          <h3 class="font-display text-lg font-normal text-midnight">{{ item.title }}</h3>
          <p class="text-sm text-black leading-relaxed">{{ item.desc }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Accounting & London Address & Commodity Highlight -->
  <section class="section-spacious bg-canvas-depth">
    <div class="container-site grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Accounting for Non-Resident Directors -->
      <div class="rounded-2xl border border-line bg-surface p-8 flex flex-col justify-between">
        <div>
          
          <h2 class="font-display text-2xl sm:text-3xl font-normal text-midnight">
            UK Accounting for Non-Resident Directors
          </h2>
          <p class="mt-3 text-sm sm:text-base text-black leading-relaxed">
            Annual statutory accounts, CT600 Corporation Tax returns, managed bookkeeping, and VAT filings from <strong class="text-midnight">£699/year</strong> — even if your company was formed elsewhere.
          </p>
        </div>
        <div class="mt-6 flex flex-wrap gap-3">
          <NuxtLink to="/tax-accounting-compliance" class="btn-primary !text-sm">
            Explore UK accounting
          </NuxtLink>
          <NuxtLink to="/contact" class="btn-outline !text-sm">
            Request accounting quote
          </NuxtLink>
        </div>
      </div>

      <!-- London Registered Office + Commodity Codes -->
      <div class="rounded-2xl bg-midnight text-white p-8 flex flex-col justify-between">
        <div>
          
          <h2 class="font-display text-2xl sm:text-3xl font-normal text-white">
            124 City Road, London EC1V 2NX &amp; UK Commodity Codes
          </h2>
          <p class="mt-3 text-sm sm:text-base text-white leading-relaxed">
            Use our central London address as your statutory registered office with digital mail scanning, or classify your UK import/export goods with verified 10-digit HS commodity codes from <strong class="text-white">£149</strong>.
          </p>
        </div>
        <div class="mt-6 flex flex-wrap gap-3">
          <NuxtLink to="/commodity-code-classification" class="btn-champagne !text-sm">
            Commodity code service
          </NuxtLink>
          <NuxtLink to="/company-formation#london-address" class="inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
            London address details
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
