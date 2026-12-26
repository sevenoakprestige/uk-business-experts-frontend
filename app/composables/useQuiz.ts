export type QuizCustomers =
  | 'uk'
  | 'eu'
  | 'na'
  | 'me'
  | 'apac'
  | 'global'

export type QuizPriority = 'speed' | 'cost' | 'credibility'
export type QuizEuResident = 'yes' | 'no'

export interface QuizRecommendation {
  slug: string
  name: string
  flagCode: string
  startingPrice: string
  timeline: string
  reason: string
}

export function useQuiz() {
  const { data: bootstrapData } = useNuxtData<any>('site-bootstrap')
  const customers = ref<QuizCustomers | null>('apac')
  const priority = ref<QuizPriority | null>('cost')
  const euResident = ref<QuizEuResident | null>('yes')

  const isComplete = computed(() =>
    Boolean(customers.value && priority.value && euResident.value)
  )

  const shortlist = computed<QuizRecommendation[]>(() => {
    if (!isComplete.value) return []

    const picks: QuizRecommendation[] = []

    if (customers.value === 'uk' || (customers.value === 'global' && priority.value === 'cost')) {
      picks.push({
        slug: 'united-kingdom',
        name: 'United Kingdom',
        flagCode: 'gb',
        startingPrice: 'from £199',
        timeline: '24–48 hours',
        reason: 'Low starting cost, no resident director requirement, and strong international credibility.'
      })
    }

    if (customers.value === 'na' || (customers.value === 'global' && priority.value === 'credibility')) {
      picks.push({
        slug: 'united-states',
        name: 'United States',
        flagCode: 'us',
        startingPrice: 'from $329',
        timeline: '3–7 working days',
        reason: 'Ideal for US market access, Stripe/Mercury ecosystem, and Delaware or Wyoming LLC structures.'
      })
    }

    if (customers.value === 'me') {
      picks.push({
        slug: 'united-arab-emirates',
        name: 'United Arab Emirates',
        flagCode: 'ae',
        startingPrice: 'from £2,495',
        timeline: '5–10 working days',
        reason: 'Free Zone or Mainland setup with 0% personal income tax and optional UAE residency.'
      })
    }

    if (customers.value === 'apac') {
      picks.push({
        slug: 'hong-kong',
        name: 'Hong Kong',
        flagCode: 'hk',
        startingPrice: '£1,295',
        timeline: '1–2 working days',
        reason: 'Registers within the hour. A gateway for Asian trade.'
      })
      picks.push({
        slug: 'singapore',
        name: 'Singapore',
        flagCode: 'sg',
        startingPrice: 'from £1,895',
        timeline: '1–3 working days',
        reason: 'A highly regarded base for Asia-Pacific expansion.'
      })
    }

    if (customers.value === 'eu') {
      if (euResident.value === 'yes') {
        picks.push({
          slug: 'ireland',
          name: 'Ireland',
          flagCode: 'ie',
          startingPrice: 'from £1,495',
          timeline: '5–7 working days',
          reason: 'English-speaking EU common law jurisdiction with a 12.5% trading corporation tax rate.'
        })
      }
      picks.push({
        slug: 'estonia',
        name: 'Estonia',
        flagCode: 'ee',
        startingPrice: 'from £495',
        timeline: '1–3 working days',
        reason: 'Digital-first EU company via e-Residency with 0% tax on retained and reinvested profits.'
      })
      if (priority.value === 'credibility') {
        picks.push({
          slug: 'germany',
          name: 'Germany',
          flagCode: 'de',
          startingPrice: 'from £1,195',
          timeline: '4–6 weeks',
          reason: 'High-trust DACH GmbH/UG structure for enterprise European contracts.'
        })
      }
    }

    // Ensure at least 2 sensible options when global + speed
    if (picks.length < 2 && !picks.some(p => p.slug === 'united-kingdom')) {
      picks.push({
        slug: 'united-kingdom',
        name: 'United Kingdom',
        flagCode: 'gb',
        startingPrice: 'from £199',
        timeline: '24–48 hours',
        reason: 'Fastest all-round remote setup with transparent Companies House registration.'
      })
    }
    if (picks.length < 2 && !picks.some(p => p.slug === 'hong-kong')) {
      picks.push({
        slug: 'hong-kong',
        name: 'Hong Kong',
        flagCode: 'hk',
        startingPrice: 'from £1,295',
        timeline: '1–2 working days',
        reason: 'Rapid online incorporation with 100% foreign ownership.'
      })
    }

    const liveList: any[] | undefined = bootstrapData.value?.navigationJurisdictions
    const hydrated = Array.isArray(liveList)
      ? picks
          .map((pick) => {
            const match = liveList.find(j => j.slug === pick.slug)
            if (!match) return null
            return {
              ...pick,
              name: match.name || pick.name,
              flagCode: match.flagCode || pick.flagCode,
              startingPrice: match.startingPrice || pick.startingPrice,
              timeline: match.timeline || pick.timeline
            }
          })
          .filter((p): p is QuizRecommendation => p !== null)
      : picks

    return hydrated.slice(0, 3)
  })

  function reset() {
    customers.value = null
    priority.value = null
    euResident.value = null
  }

  return {
    customers,
    priority,
    euResident,
    isComplete,
    shortlist,
    reset
  }
}
