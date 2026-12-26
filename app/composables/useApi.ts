import type { BlogPost, ConsultationPayload, FaqItem, Jurisdiction, ServiceItem, SiteSettings } from '~/types'
import { BLOG_POSTS, FAQS, JURISDICTIONS, SERVICES, SITE_SETTINGS } from '~/data/mockData'

export type LeadType =
  | 'consultation'
  | 'hero_lead'
  | 'nominee_quote'
  | 'commodity_estimate'
  | 'accounting_estimate'
  | 'uk_order_estimate'
  | 'quiz_lead'

export interface LeadSubmissionPayload {
  leadType?: LeadType
  fullName?: string
  name?: string
  email?: string
  phone?: string
  residentCountry?: string
  country?: string
  jurisdiction?: string
  service?: string
  message?: string
  sourcePage?: string
  metadata?: Record<string, unknown>
}

export interface BootstrapResponse {
  settings: SiteSettings | null
  headerQuickInfos: Record<string, any>
  navigationJurisdictions: Jurisdiction[]
  navigationServices: any[]
  navigationFormationSubpages?: any[]
  redirects: { sourcePath: string; targetPath: string; statusCode: number }[]
}

export function useApi() {
  const config = useRuntimeConfig()
  const baseUrl = import.meta.server ? config.apiBase : config.public.apiBase

  async function fetchOrFallback<T>(path: string, fallback: T, unwrapData = true): Promise<T> {
    if (!baseUrl) {
      return fallback
    }
    try {
      const response = await $fetch<any>(`${baseUrl}${path}`, {
        timeout: 3000
      })
      if (unwrapData && response && typeof response === 'object' && 'data' in response) {
        return (response.data ?? fallback) as T
      }
      return (response ?? fallback) as T
    } catch {
      return fallback
    }
  }

  function getBootstrap(): Promise<BootstrapResponse> {
    return fetchOrFallback<BootstrapResponse>(
      '/bootstrap',
      {
        settings: SITE_SETTINGS,
        headerQuickInfos: {},
        navigationJurisdictions: JURISDICTIONS,
        navigationServices: SERVICES,
        navigationFormationSubpages: [],
        redirects: []
      },
      false
    )
  }

  async function getSettings(): Promise<SiteSettings> {
    const boot = await getBootstrap()
    return boot.settings ?? SITE_SETTINGS
  }

  function getPageBySlug<T = Record<string, any>>(slug: string, fallback: T = {} as T): Promise<T> {
    return fetchOrFallback<T>(`/pages/${slug}`, fallback)
  }

  function getFormationSubpages<T = any[]>(fallback: T = [] as unknown as T): Promise<T> {
    return fetchOrFallback<T>('/formation-subpages', fallback)
  }

  async function getFormationSubpage<T = Record<string, any>>(slug: string, fallback: T | null = null): Promise<T | null> {
    if (!baseUrl) {
      return fallback
    }
    try {
      const response = await $fetch<any>(`${baseUrl}/formation-subpages/${slug}`, {
        timeout: 3000
      })
      return (response?.data ?? null) as T | null
    } catch (err: any) {
      const status = err?.statusCode ?? err?.status ?? err?.response?.status
      if (status === 404) {
        return null
      }
      return fallback
    }
  }

  function getJurisdictions(): Promise<Jurisdiction[]> {
    return fetchOrFallback('/jurisdictions', JURISDICTIONS)
  }

  async function getJurisdictionBySlug(slug: string): Promise<Jurisdiction | undefined> {
    const match = JURISDICTIONS.find(j => j.slug === slug)
    if (!baseUrl) {
      return match
    }
    try {
      const response = await $fetch<any>(`${baseUrl}/jurisdictions/${slug}`, {
        timeout: 3000
      })
      return (response?.data ?? undefined) as Jurisdiction | undefined
    } catch (err: any) {
      const status = err?.statusCode ?? err?.status ?? err?.response?.status
      if (status === 404) {
        return undefined
      }
      return match
    }
  }

  function getAdvisoryServices<T = any[]>(): Promise<T> {
    return fetchOrFallback<T>('/advisory', SERVICES as unknown as T)
  }

  async function getAdvisoryBySlug<T = Record<string, any>>(slug: string, fallback: T | null = null): Promise<T | null> {
    if (!baseUrl) {
      return fallback
    }
    try {
      const response = await $fetch<any>(`${baseUrl}/advisory/${slug}`, {
        timeout: 3000
      })
      return (response?.data ?? null) as T | null
    } catch (err: any) {
      const status = err?.statusCode ?? err?.status ?? err?.response?.status
      if (status === 404) {
        return null
      }
      return fallback
    }
  }

  function getServices(): Promise<ServiceItem[]> {
    return fetchOrFallback('/advisory', SERVICES)
  }

  function getFaqs(params?: { category?: string; q?: string }): Promise<FaqItem[]> {
    const qs = new URLSearchParams()
    if (params?.category) qs.set('category', params.category)
    if (params?.q) qs.set('q', params.q)
    const query = qs.toString() ? `?${qs.toString()}` : ''
    return fetchOrFallback(`/faqs${query}`, FAQS)
  }

  function getTestimonials<T = { data: any[]; stats: any[] }>(fallback: T = { data: [], stats: [] } as unknown as T): Promise<T> {
    return fetchOrFallback<T>('/testimonials', fallback, false)
  }

  async function getBlogPosts(params?: { perPage?: number; category?: string; tag?: string; q?: string }): Promise<BlogPost[]> {
    if (!baseUrl) {
      return BLOG_POSTS
    }
    const qs = new URLSearchParams()
    qs.set('per_page', String(params?.perPage ?? 50))
    if (params?.category) qs.set('category', params.category)
    if (params?.tag) qs.set('tag', params.tag)
    if (params?.q) qs.set('q', params.q)

    try {
      const response = await $fetch<any>(`${baseUrl}/blog?${qs.toString()}`, {
        timeout: 3000
      })
      return (response?.data ?? []) as BlogPost[]
    } catch {
      return BLOG_POSTS
    }
  }

  async function getBlogPostDetail(slug: string): Promise<{ post: BlogPost | null; related: BlogPost[] }> {
    const fallbackPost = BLOG_POSTS.find(p => p.slug === slug) ?? null
    const fallbackRelated = BLOG_POSTS.filter(p => p.slug !== slug).slice(0, 3)

    if (!baseUrl) {
      return { post: fallbackPost, related: fallbackRelated }
    }

    try {
      const response = await $fetch<any>(`${baseUrl}/blog/${slug}`, {
        timeout: 3000
      })
      return {
        post: (response?.data ?? null) as BlogPost | null,
        related: (response?.related ?? []) as BlogPost[]
      }
    } catch (err: any) {
      const status = err?.statusCode ?? err?.status ?? err?.response?.status
      if (status === 404) {
        return { post: null, related: [] }
      }
      return { post: fallbackPost, related: fallbackRelated }
    }
  }

  async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const detail = await getBlogPostDetail(slug)
    return detail.post ?? undefined
  }

  async function submitLead(payload: LeadSubmissionPayload): Promise<{ ok: boolean; referenceCode?: string }> {
    if (!baseUrl) {
      throw new Error('API base URL is not configured.')
    }
    return await $fetch<{ ok: boolean; referenceCode?: string }>(`${baseUrl}/consultations`, {
      method: 'POST',
      body: payload,
      timeout: 8000
    })
  }

  function submitConsultation(payload: ConsultationPayload): Promise<{ ok: boolean; referenceCode?: string }> {
    return submitLead({ ...payload, leadType: 'consultation' })
  }

  return {
    getBootstrap,
    getSettings,
    getPageBySlug,
    getFormationSubpages,
    getFormationSubpage,
    getJurisdictions,
    getJurisdictionBySlug,
    getAdvisoryServices,
    getAdvisoryBySlug,
    getServices,
    getFaqs,
    getTestimonials,
    getBlogPosts,
    getBlogPostBySlug,
    getBlogPostDetail,
    submitLead,
    submitConsultation
  }
}
