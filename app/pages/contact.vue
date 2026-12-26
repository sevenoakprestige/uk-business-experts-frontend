<script setup lang="ts">
const router = useRouter()
const api = useApi()
const { submitConsultation } = api
const [{ settings: SITE_SETTINGS, jurisdictions: JURISDICTIONS, services: SERVICES }, { data: contactPage }] =
  await Promise.all([
    useSiteBootstrap(),
    useAsyncData('page-contact', () => api.getPageBySlug('contact'))
  ])

const form = reactive({
  fullName: '',
  email: '',
  phone: '',
  jurisdiction: 'United Kingdom',
  service: 'Company Formation',
  message: ''
})

const submitting = ref(false)
const errorMsg = ref('')

async function handleSubmit() {
  errorMsg.value = ''
  if (!form.fullName.trim() || !form.email.trim()) {
    errorMsg.value = 'Please provide your full name and email address.'
    return
  }

  submitting.value = true
  try {
    await submitConsultation({ ...form, sourcePage: '/contact' })
    await router.push('/thank-you')
  } catch {
    errorMsg.value = 'Unable to send right now. Please email advisory@ukbusinessexperts.com directly.'
  } finally {
    submitting.value = false
  }
}

const fallbackSeoTitle = 'Contact & Book a Free Consultation | UK Business Experts'
const fallbackSeoDescription =
  'Speak with our London corporate advisers. Email advisory@ukbusinessexperts.com, call +44 20 4509 1200, or message WhatsApp +44 7883 307447.'

const seoTitle = computed(() => contactPage.value?.seo?.title || contactPage.value?.title || fallbackSeoTitle)
const seoDescription = computed(
  () => contactPage.value?.seo?.description || contactPage.value?.subtitle || fallbackSeoDescription
)

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogImage: computed(() => contactPage.value?.seo?.ogImage || undefined)
})

useHead({
  link: computed(() =>
    contactPage.value?.seo?.canonicalUrl
      ? [{ rel: 'canonical', href: contactPage.value.seo.canonicalUrl }]
      : []
  )
})

const eyebrow = computed(() => contactPage.value?.sections?.eyebrow || 'Contact & Consultation')
const pageTitle = computed(() => contactPage.value?.title || 'Book a free consultation')
const pageSubtitle = computed(
  () =>
    contactPage.value?.subtitle ||
    'Tell us about your business structure, residency, and target market. An adviser will respond with a written scope within one working day.'
)
const formHeading = computed(() => contactPage.value?.sections?.formHeading || 'Consultation Request Form')
const submitLabel = computed(() => contactPage.value?.sections?.submitLabel || 'Submit consultation request →')
const officeHeading = computed(() => contactPage.value?.sections?.officeHeading || 'London Office')
const responseSla = computed(
  () =>
    contactPage.value?.sections?.responseSla ||
    'An adviser will respond with a written scope within one working day.'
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
        <div class="lg:col-span-7 rounded-2xl border border-line bg-white p-7 sm:p-9 shadow-card">
          <h2 class="font-display text-2xl font-normal text-midnight mb-5">{{ formHeading }}</h2>

          <form class="space-y-4" @submit.prevent="handleSubmit">
            <div>
              <label for="contact-name" class="block text-xs font-semibold text-midnight mb-1">Full name *</label>
              <input id="contact-name" v-model="form.fullName" name="fullName" type="text" required autocomplete="name" class="w-full rounded-md border border-line px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-email" class="block text-xs font-semibold text-midnight mb-1">Email address *</label>
                <input id="contact-email" v-model="form.email" name="email" type="email" required autocomplete="email" class="w-full rounded-md border border-line px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
              </div>
              <div>
                <label for="contact-phone" class="block text-xs font-semibold text-midnight mb-1">Phone / WhatsApp</label>
                <input id="contact-phone" v-model="form.phone" name="phone" type="tel" autocomplete="tel" class="w-full rounded-md border border-line px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="contact-jur" class="block text-xs font-semibold text-midnight mb-1">Jurisdiction</label>
                <select id="contact-jur" v-model="form.jurisdiction" name="jurisdiction" class="w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
                  <option v-for="j in JURISDICTIONS" :key="j.slug" :value="j.name">{{ j.name }}</option>
                  <option value="Not sure yet">Not sure yet</option>
                </select>
              </div>
              <div>
                <label for="contact-srv" class="block text-xs font-semibold text-midnight mb-1">Service</label>
                <select id="contact-srv" v-model="form.service" name="service" class="w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none">
                  <option v-for="s in SERVICES" :key="s.slug" :value="s.title">{{ s.title }}</option>
                </select>
              </div>
            </div>

            <div>
              <label for="contact-msg" class="block text-xs font-semibold text-midnight mb-1">How can we help?</label>
              <textarea id="contact-msg" v-model="form.message" name="message" rows="4" class="w-full rounded-md border border-line px-3.5 py-2.5 text-sm focus:border-ultramarine focus:outline-none" />
            </div>

            <p v-if="errorMsg" role="alert" class="text-xs font-medium text-midnight bg-champagne-soft border border-champagne px-3 py-2 rounded-md">
              {{ errorMsg }}
            </p>

            <button type="submit" :disabled="submitting" class="btn-primary w-full">
              {{ submitting ? 'Submitting...' : submitLabel }}
            </button>
            <p v-if="responseSla" class="text-xs text-black/70 text-center">{{ responseSla }}</p>
          </form>
        </div>

        <div class="lg:col-span-5 space-y-6">
          <div class="rounded-2xl bg-midnight text-white p-7 space-y-4">
            
            <h2 class="font-display text-2xl font-normal">{{ officeHeading }}</h2>
            <div class="space-y-3 text-sm text-white">
              <p><strong class="text-white">Address:</strong><br>{{ SITE_SETTINGS.address }}</p>
              <p><strong class="text-white">Email:</strong><br><a :href="`mailto:${SITE_SETTINGS.email}`" class="underline hover:text-champagne">{{ SITE_SETTINGS.email }}</a></p>
              <p><strong class="text-white">Telephone:</strong><br><a :href="SITE_SETTINGS.telephoneHref" class="underline hover:text-champagne">{{ SITE_SETTINGS.telephone }}</a></p>
              <p><strong class="text-white">WhatsApp:</strong><br><a :href="SITE_SETTINGS.whatsappUrl" target="_blank" rel="noopener noreferrer" class="underline hover:text-champagne">{{ SITE_SETTINGS.whatsapp }}</a></p>
              <p><strong class="text-white">Hours:</strong><br>{{ SITE_SETTINGS.hours }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
