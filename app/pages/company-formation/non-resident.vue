<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()
const api = useApi()

const fallbackPage = {
  title: 'UK Company Formation for Non-Residents',
  subtitle: 'Form a UK limited company without travelling. From £299, with the £100 Companies House fee and a London EC1V registered office included. An adviser checks everything before it is filed.',
  seoTitle: 'UK Company Formation for Non-Residents from £299 | UK Business Experts',
  seoDescription: 'Form a UK limited company from anywhere in the world. From £299 with the £100 Companies House fee and 12 months London EC1V registered office included. Director ID verification, banking readiness, and UK accounting from one London team.',
  highlights: [
    'No UK visit or local director required',
    '£100 government fee included',
    'London EC1V address for 12 months',
    'ACSP ID check & banking prep in Complete'
  ],
  plans: [],
  faqs: []
}

const { data: subpageData } = await useAsyncData('formation-non-resident', () =>
  api.getFormationSubpage('non-resident', fallbackPage)
)

if (!subpageData.value) {
  throw createError({ statusCode: 404, statusMessage: 'Formation page not found' })
}

const page = computed(() => subpageData.value ?? fallbackPage)

useSeoMeta({
  title: () => page.value.seoTitle || fallbackPage.seoTitle,
  description: () => page.value.seoDescription || fallbackPage.seoDescription
})

useHead({
  link: [{ rel: 'canonical', href: 'https://ukbusinessexperts.com/company-formation/non-resident' }]
})

const fallbackPackages = [
  {
    id: 'launch',
    name: 'Launch',
    price: 299,
    subtitle: 'UK formation + 12 months London statutory addresses from anywhere.',
    stripeLink: 'https://buy.stripe.com/test_uk_launch',
    features: [
      '£100 Companies House incorporation fee included',
      'Digital Certificate of Incorporation, Memorandum & Articles',
      '12 months London EC1V Registered Office address',
      '12 months Director Service Address & official mail scan',
      '100% remote setup — no UK visit required'
    ]
  },
  {
    id: 'complete',
    name: 'Complete',
    badge: 'Best Value',
    price: 399,
    subtitle: 'Everything in Launch, plus the two steps where overseas founders usually get stuck.',
    stripeLink: 'https://buy.stripe.com/test_uk_complete',
    popular: true,
    features: [
      'Everything in Launch (£100 government fee included)',
      '1 director ACSP identity verification included (additional directors £74)',
      'Business banking & EMI readiness dossier (Wise, Airwallex, Revolut)',
      'Pre-filing KYC & business activity review by London adviser',
      'Formed, or refunded guarantee'
    ]
  },
  {
    id: 'executive',
    name: 'Executive',
    price: 699,
    subtitle: 'Full year-one administration, VAT & EORI setup, and private adviser onboarding.',
    stripeLink: 'https://buy.stripe.com/test_uk_executive',
    features: [
      'Everything in Complete',
      '1-to-1 London adviser onboarding call across your time zone',
      'UK VAT & GB EORI registration + UTR activation',
      'First Confirmation Statement (CS01) filing prep',
      'Direct handover to our ACCA/CIMA non-resident accounting desk'
    ]
  }
]

const packages = computed(() => {
  const apiPlans = page.value.plans
  if (Array.isArray(apiPlans)) {
    return apiPlans.map((p: any, idx: number) => ({
      id: p.id || p.name?.toLowerCase().replace(/\s+/g, '-') || `plan-${idx}`,
      name: p.name,
      badge: p.badge || (p.featured ? 'Best Value' : undefined),
      price: typeof p.price === 'number' ? p.price : Number(String(p.price ?? '').replace(/[^0-9.]/g, '')) || 299,
      subtitle: p.subtitle || p.audience || '',
      stripeLink: p.stripeLink || fallbackPackages[idx]?.stripeLink || 'https://buy.stripe.com/test_uk_launch',
      popular: Boolean(p.popular ?? p.featured),
      features: Array.isArray(p.features) ? p.features : []
    }))
  }
  return fallbackPackages
})

const heroHighlights = computed(() =>
  Array.isArray(page.value.highlights) && page.value.highlights.length
    ? page.value.highlights
    : fallbackPage.highlights
)

const steps = [
  { num: '01', time: 'Same day', title: 'Name & structure check', desc: 'We check your proposed name against Companies House rules and confirm shareholdings and SIC codes.' },
  { num: '02', time: '1–2 hours', title: 'Remote ID & AML verification', desc: 'Upload passport and address proof securely from abroad through our authorised ACSP identity workflow.' },
  { num: '03', time: '24–48 hours', title: 'Companies House filing', desc: 'We prepare IN01, Memorandum & Articles and file electronically with £100 fee included.' },
  { num: '04', time: 'On approval', title: 'Certificates & banking pack', desc: 'Receive digital incorporation documents and your prepared EMI/bank application file.' }
]

const fallbackFaqs = [
  {
    q: 'Can I register a UK company if I don’t live in the UK?',
    a: 'Yes. There is no residency or nationality requirement to be a director or shareholder of a UK private limited company. You need a UK registered office address — included for 12 months in all our packages — and every director must complete identity verification.'
  },
  {
    q: 'Do directors need to verify their identity?',
    a: 'Yes. Since 18 November 2025 every new director must verify their identity before Companies House accepts an incorporation. Complete includes verification for one director through our authorised ACSP partner; additional directors cost £74 each (or £0 if they already hold a Companies House personal code).'
  },
  {
    q: 'Can you guarantee a UK business bank account for non-residents?',
    a: 'No. Every bank and EMI (such as Wise Business, Airwallex, or Revolut Business) makes independent compliance decisions. Complete includes preparation of your business profile, source-of-funds narrative, and UBO pack to give you the strongest application.'
  },
  {
    q: 'What does a UK company cost after the first year?',
    a: 'Every UK company files annual accounts, a Corporation Tax return (CT600), and a Confirmation Statement (£50 Companies House fee). If you keep our London addresses, the registered office renews at £59/year and the director service address at £35/year. Our non-resident accounting plans start from £699/year.'
  }
]

const faqs = computed(() => {
  const apiFaqs = page.value.faqs
  const list = Array.isArray(apiFaqs) && apiFaqs.length ? apiFaqs : fallbackFaqs
  return list.map((f: any) => ({
    q: f.q ?? f.question ?? '',
    a: f.a ?? f.answer ?? ''
  }))
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="hero-midnight py-14 lg:py-20 border-b border-white/10">
      <CommonPortalLineArt variant="dark" position="right" />
      <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <div class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-xs font-semibold text-white">
            <NuxtLink to="/company-formation" class="text-champagne hover:text-white transition-colors">UK Formation</NuxtLink>
            <span>/</span>
            <span>Non-Residents</span>
          </div>

          <h1 class="font-display text-4xl sm:text-5xl lg:text-[52px] font-normal text-white leading-[1.06] tracking-[-0.02em]">
            UK company formation for <em class="italic text-champagne">non-residents</em>
          </h1>

          <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
            {{ page.subtitle || fallbackPage.subtitle }}
          </p>

          <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-white pt-1">
            <li v-for="h in heroHighlights" :key="h" class="flex items-center gap-2">
              <span class="w-4 h-4 rounded-full bg-ultramarine text-white flex items-center justify-center text-[10px] font-bold shrink-0">✓</span>
              <span>{{ h }}</span>
            </li>
          </ul>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a href="#non-resident-builder" class="btn-primary">Build your order from £299 →</a>
            <NuxtLink
              to="/company-formation/uk-resident"
              class="inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              Living in the UK? View UK Resident page →
            </NuxtLink>
          </div>
        </div>

        <div class="lg:col-span-5">
          <div class="rounded-2xl bg-white text-black border border-line p-6 sm:p-7 shadow-elevated space-y-4">
            <div class="flex items-center justify-between border-b border-line pb-4">
              <div>
                <p class="text-xs font-bold uppercase tracking-wider text-ultramarine">Non-Resident Track</p>
                <p class="font-display text-2xl text-midnight mt-0.5">All-in from £299</p>
              </div>
              <span class="badge-champagne">No VAT added</span>
            </div>
            <div class="space-y-2.5 text-sm text-black">
              <div class="flex justify-between">
                <span>100% foreign ownership</span>
                <strong class="text-midnight">Permitted</strong>
              </div>
              <div class="flex justify-between">
                <span>Government fee</span>
                <strong class="text-midnight">£100 · Included</strong>
              </div>
              <div class="flex justify-between">
                <span>1 director ID check</span>
                <strong class="text-midnight">Included in Complete</strong>
              </div>
              <div class="flex justify-between">
                <span>Year 2 London office renewal</span>
                <strong class="text-midnight">£59/yr · Service £35/yr</strong>
              </div>
            </div>
            <a href="#non-resident-packages" class="btn-outline w-full">Compare non-resident packages</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Packages -->
    <section v-if="packages.length > 0" id="non-resident-packages" class="section-spacious bg-canvas-depth border-b border-line">
      <CommonPortalLineArt variant="light" position="right" />
      <div class="relative container-site">
        <div class="max-w-2xl mx-auto text-center mb-12">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Three ways in. <em class="italic text-ultramarine">No hidden extras.</em>
          </h2>
          <p class="mt-3 text-base text-black">
            All packages include the £100 Companies House fee and London statutory addresses for 12 months. Complete adds director identity verification and a prepared banking application.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article
            v-for="pkg in packages"
            :key="pkg.id"
            class="relative flex flex-col justify-between rounded-2xl p-7 transition-all duration-200"
            :class="pkg.popular
              ? 'border-2 border-ultramarine bg-gradient-to-b from-[#F3F6FF] via-white to-white shadow-[0_12px_32px_-8px_rgba(29,57,245,0.18)]'
              : 'border border-line bg-white hover:border-ultramarine hover:shadow-card'"
          >
            <div>
              <div class="flex items-center justify-between gap-3">
                <h3 class="font-display text-2xl font-normal text-midnight">
                  {{ pkg.name }}
                </h3>
                <span
                  v-if="pkg.badge"
                  class="inline-flex items-center rounded-full bg-ultramarine px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white shrink-0"
                >
                  {{ pkg.badge }}
                </span>
              </div>
              <p class="mt-1.5 text-sm min-h-[40px] text-black">
                {{ pkg.subtitle }}
              </p>
              <p class="mt-4 font-display text-4xl tabular-nums text-midnight">
                £{{ pkg.price }}
              </p>
              <p class="text-xs font-semibold mt-1 mb-5 text-ultramarine">
                £100 Companies House fee included · one-off
              </p>

              <a
                :href="pkg.stripeLink"
                target="_blank"
                rel="noopener noreferrer"
                class="w-full mb-6"
                :class="pkg.popular ? 'btn-primary' : 'btn-outline'"
              >
                Choose {{ pkg.name }} — £{{ pkg.price }}
              </a>

              <ul class="space-y-2.5 text-sm pt-4 border-t border-line text-black">
                <li v-for="feat in pkg.features" :key="feat" class="flex items-start gap-2.5">
                  <span
                    class="w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"
                    :class="pkg.popular ? 'bg-ultramarine text-white' : 'bg-[#E6F4EC] text-ok'"
                  >✓</span>
                  <span>{{ feat }}</span>
                </li>
              </ul>
            </div>
          </article>
        </div>

        <p class="mt-6 text-center text-xs text-black">
          Additional directors: identity verification £74 each, or £0 if they already have a Companies House personal code.
        </p>
      </div>
    </section>

    <!-- Interactive Order Builder (Line by Line Receipt) -->
    <FormationUkOrderBuilder track="non-resident" section-id="non-resident-builder" />

    <!-- 4-Step Non-Resident Process -->
    <section class="section-spacious bg-white border-b border-line">
      <div class="container-site">
        <div class="max-w-2xl mb-10">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            From overseas application to UK incorporation in four steps
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div v-for="step in steps" :key="step.num" class="rounded-2xl border border-line bg-white p-6 space-y-2.5 hover:border-ultramarine hover:shadow-card transition-all duration-200">
            <div class="flex items-center justify-between">
              <span class="w-8 h-8 rounded-full bg-ultramarine text-white flex items-center justify-center text-xs font-bold">{{ step.num }}</span>
              <span class="text-xs font-semibold text-ultramarine">{{ step.time }}</span>
            </div>
            <h3 class="font-display text-xl text-midnight">{{ step.title }}</h3>
            <p class="text-sm text-black leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Non-Resident Accounting & FAQs -->
    <section class="section-spacious bg-canvas-depth">
      <div class="container-site max-w-4xl">
        <div class="rounded-2xl hero-midnight border border-midnight p-7 sm:p-9 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="space-y-2 max-w-xl">
            <h3 class="font-display text-2xl sm:text-3xl font-normal text-white">
              Need UK accounting for non-resident directors?
            </h3>
            <p class="text-sm text-white leading-relaxed">
              Fixed yearly plans from £699/yr (no VAT added, payable over 10 months) covering annual accounts, CT600, and Confirmation Statement.
            </p>
          </div>
          <NuxtLink to="/tax-accounting-compliance" class="btn-champagne shrink-0">
            Explore Non-Resident Accounting →
          </NuxtLink>
        </div>

        <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight mb-8 text-center">
          Non-resident UK formation questions
        </h2>
        <div class="space-y-3">
          <details
            v-for="faq in faqs"
            :key="faq.q"
            class="rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-sm hover:border-ultramarine hover:shadow-card transition-all duration-200"
          >
            <summary class="cursor-pointer font-sans text-base font-bold text-midnight list-none flex items-center justify-between gap-4">
              <span>{{ faq.q }}</span>
              <span class="text-ultramarine font-bold">+</span>
            </summary>
            <p class="mt-3 pt-3 border-t border-line/70 text-sm text-black leading-relaxed">{{ faq.a }}</p>
          </details>
        </div>

        <div class="mt-8 text-center text-xs text-black">
          Direct London desk:
          <a :href="SITE_SETTINGS.telephoneHref" class="font-semibold text-midnight hover:text-ultramarine">{{ SITE_SETTINGS.telephone }}</a>
        </div>
      </div>
    </section>
  </div>
</template>
