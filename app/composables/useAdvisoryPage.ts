export interface AdvisoryPageFallback {
  eyebrow?: string
  title?: string
  shortDesc?: string
  heroTitle: string
  heroSubtitle: string
  pillarsEyebrow?: string
  pillarsHeading: string
  pillars: Array<{ eyebrow: string; title: string; description: string }>
  bandEyebrow?: string
  bandTitle: string
  bandSubtitle: string
  bandBullets: string[]
  plansEyebrow?: string
  plansHeading: string
  plans: Array<{
    name: string
    audience: string
    price: string
    unit: string
    features: string[]
    featured?: boolean
    ctaLabel?: string
  }>
  stepsEyebrow?: string
  stepsHeading: string
  steps: Array<{ num: string; time: string; title: string; desc: string }>
  faqsEyebrow?: string
  faqsHeading: string
  faqs: Array<{ q?: string; a?: string; question?: string; answer?: string }>
  extraSections?: Record<string, any>
  seoTitle: string
  seoDescription: string
}

/**
 * Fetch an advisory service by slug, throw 404 if unpublished/missing,
 * bind SEO meta, and expose reactive props for AdvisoryPageTemplate.
 */
export async function useAdvisoryPage(slug: string, fallback: AdvisoryPageFallback) {
  const api = useApi()
  const asyncData = useAsyncData(`advisory-${slug}`, () => api.getAdvisoryBySlug(slug, fallback))

  const service = computed(() => asyncData.data.value ?? fallback)

  const seoTitle = computed(() => service.value.seoTitle || service.value.heroTitle || fallback.seoTitle)
  const seoDescription = computed(
    () => service.value.seoDescription || service.value.heroSubtitle || fallback.seoDescription
  )

  useSeoMeta({
    title: seoTitle,
    description: seoDescription,
    ogTitle: seoTitle,
    ogDescription: seoDescription
  })

  await asyncData

  if (!asyncData.data.value) {
    throw createError({ statusCode: 404, statusMessage: 'Service not found' })
  }

  const templateProps = computed(() => {
    const s = service.value
    return {
      eyebrow: s.eyebrow || fallback.eyebrow,
      title: s.heroTitle || s.title || fallback.heroTitle,
      subtitle: s.heroSubtitle || s.shortDesc || fallback.heroSubtitle,
      pillarsEyebrow: s.pillarsEyebrow || fallback.pillarsEyebrow,
      pillarsHeading: s.pillarsHeading || fallback.pillarsHeading,
      pillars: Array.isArray(s.pillars) && s.pillars.length ? s.pillars : fallback.pillars,
      bandEyebrow: s.bandEyebrow || fallback.bandEyebrow,
      bandTitle: s.bandTitle || fallback.bandTitle,
      bandSubtitle: s.bandSubtitle || fallback.bandSubtitle,
      bandBullets: Array.isArray(s.bandBullets) && s.bandBullets.length ? s.bandBullets : fallback.bandBullets,
      plansEyebrow: s.plansEyebrow || fallback.plansEyebrow,
      plansHeading: s.plansHeading || fallback.plansHeading,
      plans: Array.isArray(s.plans) ? s.plans : fallback.plans,
      stepsEyebrow: s.stepsEyebrow || fallback.stepsEyebrow,
      stepsHeading: s.stepsHeading || fallback.stepsHeading,
      steps: Array.isArray(s.steps) && s.steps.length ? s.steps : fallback.steps,
      faqsEyebrow: s.faqsEyebrow || fallback.faqsEyebrow,
      faqsHeading: s.faqsHeading || fallback.faqsHeading,
      faqs: Array.isArray(s.faqs) && s.faqs.length ? s.faqs : fallback.faqs
    }
  })

  const extraSections = computed<Record<string, any>>(
    () => service.value.extraSections ?? fallback.extraSections ?? {}
  )

  return { service, templateProps, extraSections }
}
