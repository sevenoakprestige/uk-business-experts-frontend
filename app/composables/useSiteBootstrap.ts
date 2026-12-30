import { JURISDICTIONS as FALLBACK_JURISDICTIONS, SERVICES as FALLBACK_SERVICES, SITE_SETTINGS as FALLBACK_SITE_SETTINGS } from '~/data/mockData'

export async function useSiteBootstrap() {
  const api = useApi()

  const { data, refresh } = await useAsyncData(
    'site-bootstrap',
    () => api.getBootstrap(),
    {
      default: () => ({
        settings: FALLBACK_SITE_SETTINGS,
        headerQuickInfos: {},
        navigationJurisdictions: FALLBACK_JURISDICTIONS,
        navigationServices: FALLBACK_SERVICES,
        navigationFormationSubpages: [],
        redirects: []
      })
    }
  )

  const settings = computed(() => data.value?.settings ?? FALLBACK_SITE_SETTINGS)
  const jurisdictions = computed(() =>
    data.value?.navigationJurisdictions?.length ? data.value.navigationJurisdictions : FALLBACK_JURISDICTIONS
  )
  const services = computed(() =>
    data.value?.navigationServices?.length ? data.value.navigationServices : FALLBACK_SERVICES
  )
  const formationSubpages = computed(() => data.value?.navigationFormationSubpages ?? [])
  const headerQuickInfos = computed<Record<string, any>>(() => data.value?.headerQuickInfos ?? {})
  const redirects = computed(() => data.value?.redirects ?? [])

  return {
    settings,
    jurisdictions,
    services,
    formationSubpages,
    headerQuickInfos,
    redirects,
    refresh
  }
}
