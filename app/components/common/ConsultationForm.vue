<script setup lang="ts">
const { settings: SITE_SETTINGS, jurisdictions: JURISDICTIONS, services: SERVICES } = await useSiteBootstrap()

const props = withDefaults(
  defineProps<{
    compact?: boolean
    defaultJurisdiction?: string
    defaultService?: string
    sourcePage?: string
  }>(),
  {
    compact: false,
    defaultJurisdiction: 'United Kingdom',
    defaultService: 'Company Formation',
    sourcePage: 'website'
  }
)

const router = useRouter()
const { submitConsultation } = useApi()

const uid = useId()
const form = reactive({
  fullName: '',
  email: '',
  phone: '',
  jurisdiction: props.defaultJurisdiction,
  service: props.defaultService,
  message: ''
})

const submitting = ref(false)
const errorMsg = ref('')

async function handleSubmit() {
  errorMsg.value = ''
  if (!form.fullName.trim() || !form.email.trim()) {
    errorMsg.value = 'Please enter your full name and a valid email address.'
    return
  }

  submitting.value = true
  try {
    await submitConsultation({
      ...form,
      sourcePage: props.sourcePage
    })
    await router.push('/thank-you')
  } catch {
    errorMsg.value = `Unable to send right now. Please email ${SITE_SETTINGS.email} or message us on WhatsApp.`
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="space-y-4" @submit.prevent="handleSubmit">
    <div>
      <label :for="`${uid}-name`" class="block text-xs font-semibold text-midnight mb-1">
        Full name 
      </label>
      <input
        :id="`${uid}-name`"
        v-model="form.fullName"
        name="fullName"
        type="text"
        required
        autocomplete="name"
        placeholder="e.g. Sarah Jenkins"
        class="w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-black focus:border-ultramarine focus:outline-none"
      >
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <div>
        <label :for="`${uid}-email`" class="block text-xs font-semibold text-midnight mb-1">
          Email address 
        </label>
        <input
          :id="`${uid}-email`"
          v-model="form.email"
          name="email"
          type="email"
          required
          autocomplete="email"
          autocorrect="off"
          autocapitalize="none"
          placeholder="name@company.com"
          class="w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-black focus:border-ultramarine focus:outline-none"
        >
      </div>
      <div>
        <label :for="`${uid}-phone`" class="block text-xs font-semibold text-midnight mb-1">
          Phone / WhatsApp
        </label>
        <input
          :id="`${uid}-phone`"
          v-model="form.phone"
          name="phone"
          type="tel"
          autocomplete="tel"
          placeholder="+44 7..."
          class="w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-black focus:border-ultramarine focus:outline-none"
        >
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <div>
        <label :for="`${uid}-jur`" class="block text-xs font-semibold text-midnight mb-1">
          Jurisdiction
        </label>
        <select
          :id="`${uid}-jur`"
          v-model="form.jurisdiction"
          name="jurisdiction"
          class="w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-black focus:border-ultramarine focus:outline-none"
        >
          <option v-for="j in JURISDICTIONS" :key="j.slug" :value="j.name">
            {{ j.name }}
          </option>
          <option value="Not sure yet">Not sure yet — advise me</option>
        </select>
      </div>
      <div>
        <label :for="`${uid}-svc`" class="block text-xs font-semibold text-midnight mb-1">
          Service needed
        </label>
        <select
          :id="`${uid}-svc`"
          v-model="form.service"
          name="service"
          class="w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-black focus:border-ultramarine focus:outline-none"
        >
          <option v-for="s in SERVICES" :key="s.slug" :value="s.title">
            {{ s.title }}
          </option>
        </select>
      </div>
    </div>

    <div>
      <label :for="`${uid}-msg`" class="block text-xs font-semibold text-midnight mb-1">
        Brief note {{ compact ? '(optional)' : '' }}
      </label>
      <textarea
        :id="`${uid}-msg`"
        v-model="form.message"
        name="message"
        :rows="compact ? 2 : 4"
        placeholder="Your country of residence, main customers, or timeline..."
        class="w-full rounded-md border border-line bg-white px-3.5 py-2 text-sm text-black focus:border-ultramarine focus:outline-none"
      />
    </div>

    <p v-if="errorMsg" role="alert" class="text-xs font-medium text-midnight bg-champagne-soft border border-champagne px-3 py-2 rounded-md">
      {{ errorMsg }}
    </p>

    <button type="submit" :disabled="submitting" class="btn-primary w-full">
      {{ submitting ? 'Sending request...' : 'Request free consultation →' }}
    </button>

    <p class="text-[11px] text-black text-center">
      Direct email: <a :href="`mailto:${SITE_SETTINGS.email}`" class="underline">{{ SITE_SETTINGS.email }}</a> · Handled under UK GDPR.
    </p>
  </form>
</template>
