export interface PageSeo {
  slug?: string
  title: string
  description: string
  h1: string
  h2: string
  canonicalUrl?: string
  ogImage?: string
  jsonLdType?: string
}

export interface PackageItem {
  id: string
  name: string
  badge?: string
  price: string
  billingCycle: 'one-off' | 'annual' | 'monthly'
  description: string
  features: (string | { text?: string; bold?: boolean; included?: boolean })[]
  stripePaymentLink: string
  isPopular?: boolean
}

export interface Jurisdiction {
  slug: string
  name: string
  officialName: string
  region: 'Europe' | 'North America' | 'Middle East' | 'Asia-Pacific'
  flagCode: string
  photoUrl: string
  startingPrice: string
  currency: string
  timeline: string
  summary: string
  heroSubtitle: string
  isCoreEight: boolean
  highlights: string[]
  formationDetails: {
    entityType: string
    taxSummary: string
    residencyRule: string
    remoteSetup: string
  }
  requirements: string[]
  documents: string[]
  processSteps: {
    step: string
    title: string
    description: string
    duration: string
  }[]
  packages: PackageItem[]
  faqs: FaqItem[]
  comparison?: {
    heading: string
    subtitle?: string
    columns: string[]
    rows: string[][]
  }
  guarantee?: {
    title: string
    summary: string
  }
  feeNotes?: string[]
  specialCallout?: {
    eyebrow: string
    heading: string
    description: string
    steps: { num: string; title: string; detail: string }[]
    note?: string
  }
  bankingSupport?: {
    eyebrow: string
    heading: string
    description: string
    providers: { name: string; note?: string }[]
    disclaimer: string
  }
  postFormationTimeline?: {
    eyebrow: string
    heading: string
    subtitle: string
    milestones: { time: string; title: string; detail: string }[]
    callout?: {
      highlight: string
      text: string
      ctaLabel?: string
      ctaTo?: string
    }
  }
  taxAndRules?: {
    eyebrow: string
    heading: string
    subtitle: string
    facts: { metric: string; label: string; detail: string }[]
    footerNote?: string
  }
  heroCard?: {
    eyebrow: string
    title: string
    subtitle: string
    rows: { label: string; value: string }[]
    steps?: { label: string; badge: string; live?: boolean }[]
    note?: string
  }
  seo: {
    title: string
    description: string
    h1: string
    h2: string
  }
}

export interface ServiceItem {
  slug: string
  title: string
  shortDesc: string
  icon: string
  to: string
  badge?: string
  highlights?: string[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  category: string
}

export interface BlogPost {
  slug: string
  title: string
  h1: string
  h2: string
  excerpt: string
  body: string[]
  bodyHtml?: string
  category: string
  tags: string[]
  featuredImage: string
  featuredImageCaption?: string
  featuredImageSourceUrl?: string
  ogImage?: string
  imageAlt: string
  authorName: string
  publishedAt: string
  readingTime: string
  seoTitle: string
  seoDescription: string
}

export interface ConsultationPayload {
  fullName: string
  email: string
  phone: string
  jurisdiction: string
  service: string
  message: string
  sourcePage: string
}

export interface SiteSettings {
  companyName: string
  legalName: string
  companyNumber: string
  companiesHouseUrl: string
  email: string
  whatsapp: string
  whatsappNumber: string
  whatsappUrl: string
  telephone: string
  telephoneDisplay: string
  telephoneHref: string
  address: string
  hours: string
}
