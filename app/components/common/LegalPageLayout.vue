<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()

const props = defineProps<{
  title: string
  updatedAt?: string
  legalName?: string
  sections?: Array<{ heading: string; body: string }>
}>()

const route = useRoute()

const formattedUpdatedAt = computed(() => {
  const raw = props.updatedAt?.trim()
  if (!raw) return 'December 2026'
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw)
  if (!match) return raw
  const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
  if (Number.isNaN(date.getTime())) return raw
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date)
})

const displayLegalName = computed(() => props.legalName || SITE_SETTINGS.value.legalName)

const EMAIL_RE = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g

function tokenizeEmails(text: string): Array<{ text: string; isEmail: boolean }> {
  if (!text) return []
  return text.split(EMAIL_RE).filter(Boolean).map(part => ({
    text: part,
    isEmail: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(part)
  }))
}

const legalLinks = [
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/cookie-policy', label: 'Cookie Policy' },
  { to: '/refund-policy', label: 'Refund Policy' },
  { to: '/disclaimer', label: 'Disclaimer' }
]
</script>

<template>
  <div>
    <section class="hero-midnight py-14 lg:py-16 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site space-y-3">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-white">
          <NuxtLink to="/" class="hover:text-white transition-colors">Home</NuxtLink>
          <span aria-hidden="true">/</span>
          <span class="text-champagne font-semibold">{{ title }}</span>
        </nav>
        <h1 class="font-display text-4xl sm:text-5xl font-normal text-white leading-[1.08]">{{ title }}</h1>
        <p class="text-sm text-white">
          {{ displayLegalName }} (Company No. {{ SITE_SETTINGS.companyNumber }}) · Last updated {{ formattedUpdatedAt }}
        </p>
      </div>
    </section>

    <section class="section-spacious bg-canvas-depth">
      <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-8 space-y-6 text-base text-black leading-relaxed">
          <template v-if="sections?.length">
            <template v-for="(section, idx) in sections" :key="idx">
              <h2 class="font-display text-xl font-normal text-midnight">{{ section.heading }}</h2>
              <p>
                <template v-for="(part, pIdx) in tokenizeEmails(section.body)" :key="pIdx">
                  <a
                    v-if="part.isEmail"
                    :href="`mailto:${part.text}`"
                    class="text-ultramarine underline"
                  >{{ part.text }}</a>
                  <template v-else>{{ part.text }}</template>
                </template>
              </p>
            </template>
          </template>
          <slot />
        </div>

        <aside class="lg:col-span-4 rounded-2xl bg-surface border border-line p-6 space-y-4 lg:sticky lg:top-28">
          <p class="text-xs font-bold uppercase tracking-wider text-ultramarine">Legal &amp; Governance</p>
          <ul class="space-y-1.5 text-sm">
            <li v-for="link in legalLinks" :key="link.to">
              <NuxtLink
                :to="link.to"
                class="block px-3 py-2 rounded-lg transition-colors"
                :class="route.path === link.to ? 'bg-midnight text-white font-semibold' : 'text-midnight hover:bg-white hover:text-ultramarine'"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
          <div class="pt-4 border-t border-line text-xs text-black space-y-1">
            <p class="font-semibold text-midnight">{{ SITE_SETTINGS.legalName }}</p>
            <p>{{ SITE_SETTINGS.address }}</p>
            <p>
              <a :href="`mailto:${SITE_SETTINGS.email}`" class="text-ultramarine hover:underline">
                {{ SITE_SETTINGS.email }}
              </a>
            </p>
          </div>
        </aside>
      </div>
    </section>
  </div>
</template>
