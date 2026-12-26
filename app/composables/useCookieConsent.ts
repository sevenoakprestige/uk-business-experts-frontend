export interface CookiePreferences {
  essential: true
  analytics: boolean
  decided: boolean
}

export function useCookieConsent() {
  const preferences = useState<CookiePreferences>('ukbe-cookie-consent', () => ({
    essential: true,
    analytics: false,
    decided: false
  }))

  const showBanner = computed(() => !preferences.value.decided)
  const isMinimized = useState<boolean>('ukbe-cookie-minimized', () => false)

  const gaLoaded = useState<boolean>('ukbe-ga4-loaded', () => false)

  function loadGa4IfConsented() {
    if (import.meta.server || !preferences.value.analytics || gaLoaded.value) return
    const config = useRuntimeConfig()
    const { data: bootstrap } = useNuxtData<{ settings?: { gaMeasurementId?: string } }>('site-bootstrap')
    const measurementId = bootstrap.value?.settings?.gaMeasurementId || config.public.gaMeasurementId
    if (!measurementId) return

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
    document.head.appendChild(script)

    const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void }
    w.dataLayer = w.dataLayer || []
    w.gtag = (...args: unknown[]) => {
      w.dataLayer.push(args)
    }
    w.gtag('js', new Date())
    w.gtag('config', measurementId, { anonymize_ip: true })
    gaLoaded.value = true
  }

  function loadSavedConsent() {
    if (import.meta.server) return
    try {
      const raw = localStorage.getItem('ukbe_cookie_consent_v1')
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<CookiePreferences>
        preferences.value = {
          essential: true,
          analytics: Boolean(parsed.analytics),
          decided: Boolean(parsed.decided)
        }
        loadGa4IfConsented()
      }
    } catch {
      // Ignore malformed storage
    }
  }

  function saveConsent(analytics: boolean) {
    preferences.value = {
      essential: true,
      analytics,
      decided: true
    }
    isMinimized.value = false
    if (import.meta.client) {
      try {
        localStorage.setItem('ukbe_cookie_consent_v1', JSON.stringify(preferences.value))
      } catch {
        // Ignore storage quota errors
      }
      loadGa4IfConsented()
    }
  }

  function acceptAll() {
    saveConsent(true)
  }

  function acceptEssentialOnly() {
    saveConsent(false)
  }

  function reopenBanner() {
    preferences.value.decided = false
    isMinimized.value = false
  }

  function minimizeBanner() {
    isMinimized.value = true
  }

  function restoreBanner() {
    isMinimized.value = false
  }

  return {
    preferences,
    showBanner,
    isMinimized,
    loadSavedConsent,
    saveConsent,
    acceptAll,
    acceptEssentialOnly,
    reopenBanner,
    minimizeBanner,
    restoreBanner
  }
}
