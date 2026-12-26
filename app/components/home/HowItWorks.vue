<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()

const steps = [
  {
    num: '1',
    title: 'Establish',
    desc: 'Choose your jurisdiction, complete identity checks online, and we prepare and file your company.'
  },
  {
    num: '2',
    title: 'Connect',
    desc: 'We review which banks and payment providers fit your profile and prepare your application.'
  },
  {
    num: '3',
    title: 'Manage',
    desc: 'Bookkeeping, accounts and tax organised from day one.'
  },
  {
    num: '4',
    title: 'Stay compliant',
    desc: 'Filings and renewals in a compliance calendar, with reminders before each deadline.'
  }
]
</script>

<template>
  <!-- Dark Midnight section with horizontal connector lines (ukbusiness1 .steps pattern) -->
  <section id="how" class="hero-midnight section-spacious border-y border-white/10">
    <CommonPortalLineArt variant="dark" position="center" />
    <div class="relative container-site">
      <div class="max-w-2xl mx-auto text-center mb-12 space-y-3">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-white">
          From idea to operation — <em class="italic text-champagne">a clear plan.</em>
        </h2>
      </div>

      <ol class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        <li
          v-for="(item, idx) in steps"
          :key="item.num"
          class="relative"
        >
          <!-- Connector line on desktop (ukbusiness1 .steps li:not(:last-child)::after) -->
          <span
            v-if="idx < steps.length - 1"
            aria-hidden="true"
            class="hidden lg:block absolute top-11 -right-6 w-6 h-0.5 bg-white/20"
          />
          <NuxtLink
            to="/how-it-works"
            class="group block h-full rounded-xl bg-midnight-light border border-white/10 p-6 space-y-3 hover:border-champagne/60 transition-colors"
          >
            <span class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-ultramarine text-white font-sans text-base font-extrabold shadow-sm">
              {{ item.num }}
            </span>
            <h3 class="font-display text-lg font-normal text-white pt-1 group-hover:text-champagne transition-colors">{{ item.title }}</h3>
            <p class="text-sm text-white leading-relaxed">{{ item.desc }}</p>
          </NuxtLink>
        </li>
      </ol>

      <div class="mt-11 flex flex-col sm:flex-row items-center justify-center gap-6">
        <NuxtLink to="/contact" class="btn-primary !px-7 !py-3.5">
          Start with a free consultation
        </NuxtLink>
        <a
          :href="SITE_SETTINGS.whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 hover:text-champagne transition-colors"
        >
          <span class="w-2.5 h-2.5 rounded-full bg-whatsapp" aria-hidden="true" />
          Or message us on WhatsApp
        </a>
      </div>
    </div>
  </section>
</template>
