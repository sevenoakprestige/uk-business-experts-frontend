<script setup lang="ts">
const api = useApi()
const [{ settings: SITE_SETTINGS }, { data: aboutPage }] = await Promise.all([
  useSiteBootstrap(),
  useAsyncData('page-about', () => api.getPageBySlug('about'))
])

const fallbackSeoTitle = 'About Us | UK Business Experts Ltd'
const fallbackSeoDescription =
  'Learn about UK Business Experts Ltd (Company No. 17359654), our London corporate advisory team, AML standards, and accredited UK accounting partner.'
const fallbackEyebrow = 'About UK Business Experts'
const fallbackTitle = 'London corporate advisers for international founders'
const fallbackSubtitle =
  'UK Business Experts Ltd (Company No. 17359654) helps UK and non-resident founders incorporate cleanly, prepare for banking, and manage ongoing UK accounting.'
const fallbackH2 = 'Written scope, verified compliance, and zero hidden fees'
const fallbackParagraphs = [
  'Our team has been registering UK companies for international founders long before launching UK Business Experts Ltd. Every engagement starts with a clear written scope detailing deliverables, statutory government fees, and realistic timelines before you instruct us.',
  'Every client completes proper anti-money-laundering (AML) and identity checks. That protects you, your company, and your future banking relationships. Where ongoing accounting is required, work is delivered by our accredited UK accounting partner with clear responsibilities agreed upfront.'
]
const fallbackCredentials = ['FCCA', 'ACCA', 'ACMA', 'CGMA', 'ATT', 'PII']
const fallbackHeroStats = [
  { label: 'Credentials', value: 'FCCA · ACCA · ACMA · CGMA · ATT' },
  { label: 'Company No.', value: '17359654' }
]

const seoTitle = computed(() => aboutPage.value?.seo?.title || aboutPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => aboutPage.value?.seo?.description || aboutPage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => aboutPage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    aboutPage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: aboutPage.value.seo.canonicalUrl }]
      : []
  )
})

const eyebrow = computed(() => aboutPage.value?.sections?.eyebrow || fallbackEyebrow)
const pageTitle = computed(() => aboutPage.value?.title || aboutPage.value?.h1 || fallbackTitle)
const pageSubtitle = computed(() => aboutPage.value?.subtitle || fallbackSubtitle)
const pageH2 = computed(() => aboutPage.value?.h2 || fallbackH2)
const paragraphs = computed<string[]>(() => {
  const list = aboutPage.value?.sections?.paragraphs
  return Array.isArray(list) && list.length > 0 ? list : fallbackParagraphs
})
const credentials = computed<string[]>(() => {
  const list = aboutPage.value?.sections?.credentials
  return Array.isArray(list) && list.length > 0 ? list : fallbackCredentials
})
const heroStats = computed<Array<{ label: string; value: string }>>(() => {
  const list = aboutPage.value?.heroStats
  return Array.isArray(list) && list.length > 0 ? list : fallbackHeroStats
})
const ctaPrimaryLabel = computed(
  () => aboutPage.value?.sections?.ctaPrimaryLabel || 'Book a free consultation'
)
const ctaSecondaryLabel = computed(
  () => aboutPage.value?.sections?.ctaSecondaryLabel || 'Verify on Companies House ↗'
)
</script>

<template>
  <div>
    <CommonPageHeader
      :eyebrow="eyebrow"
      :title="pageTitle"
      :subtitle="pageSubtitle"
    />

    <section class="section-spacious bg-canvas-depth">
      <div class="container-site grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div class="lg:col-span-7 space-y-6 text-base text-black leading-relaxed">
          <h2 class="font-display text-3xl font-normal text-midnight">{{ pageH2 }}</h2>
          <p v-for="(para, idx) in paragraphs" :key="idx">
            {{ para }}
          </p>
          <div v-if="credentials.length" class="flex flex-wrap gap-2 pt-1">
            <span
              v-for="badge in credentials"
              :key="badge"
              class="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold uppercase tracking-wider text-midnight"
            >
              {{ badge }}
            </span>
          </div>
          <div class="pt-4 flex flex-wrap gap-3">
            <NuxtLink to="/contact" class="btn-primary">{{ ctaPrimaryLabel }}</NuxtLink>
            <a :href="SITE_SETTINGS.companiesHouseUrl" target="_blank" rel="noopener noreferrer" class="btn-outline">
              {{ ctaSecondaryLabel }}
            </a>
          </div>
        </div>

        <div class="lg:col-span-5 rounded-2xl bg-surface border border-line p-7 space-y-4">
          <p class="text-xs font-semibold uppercase tracking-widest text-ultramarine">Company Details</p>
          <dl class="space-y-3 text-sm">
            <div>
              <dt class="text-black">Legal Name</dt>
              <dd class="font-semibold text-midnight">{{ SITE_SETTINGS.legalName }}</dd>
            </div>
            <div>
              <dt class="text-black">Registration Number</dt>
              <dd class="font-semibold text-midnight">England &amp; Wales · {{ SITE_SETTINGS.companyNumber }}</dd>
            </div>
            <div>
              <dt class="text-black">London Office</dt>
              <dd class="font-semibold text-midnight">{{ SITE_SETTINGS.address }}</dd>
            </div>
            <div>
              <dt class="text-black">Email &amp; Telephone</dt>
              <dd class="font-semibold text-midnight">{{ SITE_SETTINGS.email }} · {{ SITE_SETTINGS.telephone }}</dd>
            </div>
            <div v-for="stat in heroStats" :key="stat.label">
              <dt class="text-black">{{ stat.label }}</dt>
              <dd class="font-semibold text-midnight">{{ stat.value }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <HomeFaqAndCta />
  </div>
</template>

