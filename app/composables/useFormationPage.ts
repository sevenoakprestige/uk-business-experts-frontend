export interface FormationPageFallback {
  breadcrumbLabel: string
  title: string
  subtitle: string
  highlights: string[]
  facts: Array<{ label: string; value: string }>
  pillarsHeading: string
  pillarsSubtitle: string
  pillars: Array<{ num: string; title: string; description: string }>
  requirementsTitle: string
  requirements: string[]
  deliverablesTitle: string
  deliverables: string[]
  plansHeading: string
  plansSubtitle: string
  plans: Array<{
    name: string
    price: string
    unit: string
    audience: string
    features: string[]
    featured?: boolean
    ctaLabel?: string
    ctaTo?: string
  }>
  faqsHeading: string
  faqs: Array<{ q?: string; a?: string; question?: string; answer?: string }>
  seoTitle: string
  seoDescription: string
}

/**
 * Fetch a formation subpage by slug, throw 404 if unpublished/missing,
 * bind SEO meta, and expose reactive props for FormationSubpageTemplate.
 */
export async function useFormationPage(slug: string, fallback: FormationPageFallback) {
  const api = useApi()
  const asyncData = useAsyncData(`formation-${slug}`, () => api.getFormationSubpage(slug, fallback))

  const page = computed(() => asyncData.data.value ?? fallback)

  const seoTitle = computed(() => page.value.seoTitle || page.value.title || fallback.seoTitle)
  const seoDescription = computed(
    () => page.value.seoDescription || page.value.subtitle || fallback.seoDescription
  )

  useSeoMeta({
    title: seoTitle,
    description: seoDescription,
    ogTitle: seoTitle,
    ogDescription: seoDescription
  })

  await asyncData

  if (!asyncData.data.value) {
    throw createError({ statusCode: 404, statusMessage: 'Formation page not found' })
  }

  const templateProps = computed(() => {
    const s = page.value
    return {
      breadcrumbLabel: s.breadcrumbLabel || fallback.breadcrumbLabel,
      title: s.title || fallback.title,
      subtitle: s.subtitle || fallback.subtitle,
      highlights: Array.isArray(s.highlights) && s.highlights.length ? s.highlights : fallback.highlights,
      facts: Array.isArray(s.facts) && s.facts.length ? s.facts : fallback.facts,
      pillarsHeading: fallback.pillarsHeading,
      pillarsSubtitle: fallback.pillarsSubtitle,
      pillars: Array.isArray(s.pillars) && s.pillars.length ? s.pillars : fallback.pillars,
      requirementsTitle: fallback.requirementsTitle,
      requirements: Array.isArray(s.requirements) && s.requirements.length ? s.requirements : fallback.requirements,
      deliverablesTitle: fallback.deliverablesTitle,
      deliverables: Array.isArray(s.deliverables) && s.deliverables.length ? s.deliverables : fallback.deliverables,
      plansHeading: fallback.plansHeading,
      plansSubtitle: fallback.plansSubtitle,
      plans: Array.isArray(s.plans) ? s.plans : fallback.plans,
      faqsHeading: fallback.faqsHeading,
      faqs: Array.isArray(s.faqs) && s.faqs.length ? s.faqs : fallback.faqs
    }
  })

  return { page, templateProps }
}
