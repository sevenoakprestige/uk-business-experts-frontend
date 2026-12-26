<script setup lang="ts">
import { useApi } from '~/composables/useApi'

const route = useRoute()
const api = useApi()
const { settings: SITE_SETTINGS } = await useSiteBootstrap()
const slug = String(route.params.slug || '')

const { data: detailData } = await useAsyncData(`blog-${slug}`, () => api.getBlogPostDetail(slug))

if (!detailData.value?.post) {
  throw createError({ statusCode: 404, statusMessage: 'Article not found' })
}

const p = computed(() => detailData.value!.post!)
const relatedPosts = computed(() => detailData.value?.related ?? [])
const bodyContainerRef = ref<HTMLElement | null>(null)

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function sanitizeBlogHtml(html: string): string {
  // Defence-in-depth strip of unsafe tags, event handlers, and javascript: URIs
  return html
    .replace(/<\s*(script|style|iframe|object|embed|form|svg|math)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|style|iframe|object|embed|form|input|meta|link|base)[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(["'])\s*(?:javascript|vbscript|data:text\/html)[^"']*\2/gi, '$1="#"')
}

function wrapBareTables(html: string): string {
  if (!/<table\b/i.test(html)) return html
  return html.replace(/(<div\b[^>]*class=["'][^"']*\bblog-table-wrap\b[^"']*["'][^>]*>\s*)?(<table\b[\s\S]*?<\/table>)/gi, (match, existingWrap, tableHtml) => {
    if (existingWrap) return match
    return `<div class="blog-table-wrap">${tableHtml}</div>`
  })
}

const renderedBodyHtml = computed(() => {
  const raw = p.value.bodyHtml?.trim()
  if (raw) {
    return wrapBareTables(sanitizeBlogHtml(raw))
  }
  const blocks = p.value.body ?? []
  const joined = blocks
    .map((item) => {
      const trimmed = (item ?? '').trim()
      if (!trimmed) return ''
      return /<\s*[a-z][a-z0-9]*(\s[^>]*)?>/i.test(trimmed)
        ? trimmed
        : `<p>${escapeHtml(trimmed)}</p>`
    })
    .filter(Boolean)
    .join('\n')
  return wrapBareTables(sanitizeBlogHtml(joined))
})

function applyNativeSanitizerIfAvailable(): void {
  const el = bodyContainerRef.value
  if (!el || typeof Element === 'undefined') return
  const html = renderedBodyHtml.value
  if ('setHTML' in Element.prototype && typeof (el as any).setHTML === 'function') {
    ;(el as any).setHTML(html, {
      sanitizer: {
        elements: [
          'p', 'br', 'h2', 'h3', 'h4', 'strong', 'b', 'em', 'i', 'u', 's', 'del',
          'ul', 'ol', 'li', 'blockquote', 'hr', 'a', 'img', 'figure', 'figcaption', 'span', 'div',
          'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption'
        ],
        attributes: ['href', 'target', 'rel', 'src', 'alt', 'title', 'loading', 'class', 'style', 'scope', 'colspan', 'rowspan']
      }
    })
  }
}

const shareUrl = ref(`https://ukbusinessexperts.com/blog/${p.value.slug}`)
const copied = ref(false)

onMounted(() => {
  shareUrl.value = window.location.href
  applyNativeSanitizerIfAvailable()
})

watch(renderedBodyHtml, () => {
  nextTick(applyNativeSanitizerIfAvailable)
})

async function copyShareLink() {
  try {
    await navigator.clipboard.writeText(shareUrl.value)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2500)
  } catch {
    // Fallback if clipboard API is unavailable
  }
}

const runtimeConfig = useRuntimeConfig()
const siteBaseUrl = computed(() => String(runtimeConfig.public.siteUrl || 'https://ukbusinessexperts.com').replace(/\/+$/, ''))

function normalizeImageUrl(img?: string | null): string {
  const path = img || '/img/photos/hero-london.jpg'
  if (/^https?:\/\//i.test(path)) {
    return path
  }
  return `${siteBaseUrl.value}${path.startsWith('/') ? '' : '/'}${path}`
}

const linkedInShareUrl = computed(
  () => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl.value)}`
)
const xShareUrl = computed(
  () => `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl.value)}&text=${encodeURIComponent(p.value.h1)}`
)
const whatsappShareUrl = computed(
  () => `https://wa.me/?text=${encodeURIComponent(`${p.value.h1} — ${shareUrl.value}`)}`
)
const emailShareUrl = computed(
  () => `mailto:?subject=${encodeURIComponent(p.value.h1)}&body=${encodeURIComponent(`Read this article from UK Business Experts:\n${shareUrl.value}`)}`
)

const ogImageUrl = computed(() => normalizeImageUrl(p.value.ogImage || p.value.featuredImage))
const canonicalUrl = computed(() => `${siteBaseUrl.value}/blog/${p.value.slug}`)
const articleJsonLd = computed(() => JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: p.value.h1,
  description: p.value.seoDescription,
  image: ogImageUrl.value,
  author: { '@type': 'Organization', name: p.value.authorName },
  datePublished: p.value.publishedAt
}))

useSeoMeta({
  title: () => p.value.seoTitle || p.value.title,
  description: () => p.value.seoDescription || p.value.excerpt,
  ogTitle: () => p.value.seoTitle || p.value.title,
  ogDescription: () => p.value.seoDescription || p.value.excerpt,
  ogImage: () => ogImageUrl.value,
  ogImageAlt: () => p.value.imageAlt || p.value.title,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogUrl: () => canonicalUrl.value,
  ogSiteName: 'UK Business Experts',
  ogType: 'article',
  articlePublishedTime: () => p.value.publishedAt,
  articleAuthor: () => [p.value.authorName],
  twitterCard: 'summary_large_image',
  twitterTitle: () => p.value.seoTitle || p.value.title,
  twitterDescription: () => p.value.seoDescription || p.value.excerpt,
  twitterImage: () => ogImageUrl.value,
  twitterImageAlt: () => p.value.imageAlt || p.value.title
})

useHead({
  link: [{ rel: 'canonical', href: canonicalUrl }],
  script: [{
    type: 'application/ld+json',
    innerHTML: articleJsonLd
  }]
})
</script>

<template>
  <article v-if="p">
    <!-- Midnight Article Hero -->
    <section class="relative overflow-hidden bg-midnight text-white py-14 lg:py-20 border-b border-white/10">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(29,57,245,0.18),transparent_55%)]"
      />
      <div class="relative container-site space-y-5">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-white">
          <NuxtLink to="/blog" class="hover:text-white transition-colors">Insights &amp; Blog</NuxtLink>
          <span aria-hidden="true">/</span>
          <span class="text-champagne font-semibold">{{ p.category }}</span>
        </nav>

        <div class="w-full space-y-4">
          <div class="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-champagne">
            <span>{{ p.category }}</span>
            <span aria-hidden="true">·</span>
            <span class="text-white">{{ formatUkDate(p.publishedAt) }}</span>
            <span aria-hidden="true">·</span>
            <span class="text-white">{{ p.readingTime }}</span>
          </div>
          <h1 class="font-display text-3xl sm:text-5xl font-normal text-white leading-tight">
            {{ p.h1 }}
          </h1>
          <p v-if="p.excerpt" class="text-base sm:text-lg text-white leading-relaxed">
            {{ p.excerpt }}
          </p>
          <p class="text-xs text-white pt-1">
            By <strong class="text-white">{{ p.authorName }}</strong> · London, United Kingdom
          </p>
        </div>
      </div>
    </section>

    <!-- 2-Column Editorial Reading Layout -->
    <section class="pt-6 pb-16 lg:pt-8 lg:pb-24 bg-white">
      <div class="container-site space-y-8">
        <figure v-if="p.featuredImage" class="w-full pb-8 border-b border-line">
          <div class="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
            <img
              :src="p.featuredImage"
              :alt="p.imageAlt || p.title"
              class="w-full object-cover max-h-[520px]"
            >
            <figcaption
              v-if="p.featuredImageCaption || p.featuredImageSourceUrl"
              class="flex flex-wrap items-center justify-center gap-2 border-t border-line bg-white px-4 py-2.5 text-xs text-black/75"
            >
              <span v-if="p.featuredImageCaption">{{ p.featuredImageCaption }}</span>
              <a
                v-if="p.featuredImageSourceUrl"
                :href="p.featuredImageSourceUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="font-semibold text-ultramarine underline underline-offset-2 hover:text-midnight"
              >
                Source ↗
              </a>
            </figcaption>
          </div>
        </figure>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div class="lg:col-span-8 space-y-6">
            <div class="space-y-3 border-b border-line pb-6">
              <h2 class="font-display text-2xl sm:text-3xl font-normal text-midnight leading-snug">
                {{ p.h2 || p.title }}
              </h2>
              <p v-if="p.excerpt" class="text-base sm:text-lg text-black/80 leading-relaxed">
                {{ p.excerpt }}
              </p>
            </div>

          <div
            ref="bodyContainerRef"
            class="blog-article-body text-base sm:text-[17px] text-black leading-[1.8]"
            v-html="renderedBodyHtml"
          />

          <div v-if="(p.tags ?? []).length" class="flex flex-wrap gap-2 pt-4 border-t border-line">
            <span
              v-for="tag in (p.tags ?? [])"
              :key="tag"
              class="rounded-full bg-surface border border-line px-3.5 py-1 text-xs font-medium text-midnight"
            >
              {{ tag }}
            </span>
          </div>

          <!-- Share this article -->
          <div class="rounded-2xl bg-surface border border-line p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p class="text-xs font-bold uppercase tracking-wider text-ultramarine">Share this article</p>
              <p class="text-xs text-black mt-0.5">Send this guide to a co-founder or adviser.</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-midnight hover:border-ultramarine hover:text-ultramarine transition-colors"
                @click="copyShareLink"
              >
                <span>{{ copied ? '✓ Link copied' : 'Copy link' }}</span>
              </button>
              <a
                :href="linkedInShareUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-midnight hover:border-ultramarine hover:text-ultramarine transition-colors"
              >
                LinkedIn
              </a>
              <a
                :href="xShareUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-midnight hover:border-ultramarine hover:text-ultramarine transition-colors"
              >
                X
              </a>
              <a
                :href="whatsappShareUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-midnight hover:border-ultramarine hover:text-ultramarine transition-colors"
              >
                WhatsApp
              </a>
              <a
                :href="emailShareUrl"
                class="inline-flex items-center rounded-lg border border-line bg-white px-3 py-2 text-xs font-semibold text-midnight hover:border-ultramarine hover:text-ultramarine transition-colors"
              >
                Email
              </a>
            </div>
          </div>

          <div class="pt-4 flex flex-wrap items-center justify-between gap-4">
            <NuxtLink to="/blog" class="btn-outline !py-2.5 !px-5 !text-sm">← Back to all insights</NuxtLink>
            <NuxtLink to="/contact" class="btn-primary !py-2.5 !px-5 !text-sm">Speak with an adviser →</NuxtLink>
          </div>
        </div>

        <!-- Sticky Advisory Sidebar -->
        <aside class="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <div class="rounded-2xl bg-midnight text-white p-6 space-y-4">
            <p class="text-xs font-semibold uppercase tracking-wider text-champagne">Written Scope First</p>
            <h3 class="font-display text-xl font-normal text-white leading-snug">
              Need tailored advice on your structure?
            </h3>
            <p class="text-xs text-white leading-relaxed">
              Share your residency, target market, and banking profile with our London advisers for a clear written quote.
            </p>
            <div class="space-y-2.5 pt-1">
              <NuxtLink to="/contact" class="btn-champagne w-full !py-2.5 !text-xs">
                Book free consultation →
              </NuxtLink>
              <a
                :href="SITE_SETTINGS.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center w-full py-2 px-4 rounded-md border border-white/20 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                WhatsApp {{ SITE_SETTINGS.whatsapp }}
              </a>
            </div>
          </div>

          <div class="rounded-2xl bg-surface border border-line p-6 space-y-3">
            <p class="text-xs font-bold uppercase tracking-wider text-ultramarine">Explore Related Services</p>
            <ul class="space-y-2 text-sm">
              <li><NuxtLink to="/company-formation" class="block py-1 text-midnight hover:text-ultramarine font-medium transition-colors">UK Company Formation →</NuxtLink></li>
              <li><NuxtLink to="/jurisdictions" class="block py-1 text-midnight hover:text-ultramarine font-medium transition-colors">10 Global Jurisdictions →</NuxtLink></li>
              <li><NuxtLink to="/bank-account-assistance" class="block py-1 text-midnight hover:text-ultramarine font-medium transition-colors">Business Banking Prep →</NuxtLink></li>
              <li><NuxtLink to="/tax-accounting-compliance" class="block py-1 text-midnight hover:text-ultramarine font-medium transition-colors">UK Accounting &amp; Tax →</NuxtLink></li>
            </ul>
          </div>
        </aside>
        </div>
      </div>
    </section>

    <!-- Related Articles -->
    <section v-if="relatedPosts.length" class="section-spacious bg-surface border-t border-line">
      <div class="container-site">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h3 class="font-display text-2xl sm:text-3xl font-normal text-midnight">Related Briefings</h3>
          <NuxtLink to="/blog" class="text-sm font-semibold text-ultramarine hover:text-midnight transition-colors">
            View all insights →
          </NuxtLink>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <NuxtLink
            v-for="rel in relatedPosts"
            :key="rel.slug"
            :to="`/blog/${rel.slug}`"
            class="group rounded-2xl bg-white border border-line overflow-hidden flex flex-col justify-between hover:border-ultramarine hover:shadow-card transition-all"
          >
            <div>
              <img :src="rel.featuredImage || '/img/photos/hero-london.jpg'" :alt="rel.imageAlt || rel.title" class="w-full h-40 object-cover" loading="lazy">
              <div class="p-5 space-y-2">
                <div class="flex items-center justify-between text-[11px] text-black">
                  <span class="font-semibold uppercase tracking-wider text-ultramarine">{{ rel.category }}</span>
                  <span>{{ rel.readingTime }}</span>
                </div>
                <h4 class="font-sans text-base font-bold text-midnight group-hover:text-ultramarine transition-colors leading-snug">
                  {{ rel.title }}
                </h4>
                <p class="text-xs text-black line-clamp-2">{{ rel.excerpt }}</p>
              </div>
            </div>
            <div class="px-5 pb-4 flex items-center justify-between text-xs font-semibold">
              <span class="text-black font-normal">{{ formatUkDate(rel.publishedAt) }}</span>
              <span class="text-ultramarine">Read article →</span>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.blog-article-body :deep(h2) {
  font-family: var(--font-display, inherit);
  font-size: 1.65rem;
  font-weight: 400;
  color: #0b162c;
  line-height: 1.3;
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.blog-article-body :deep(h3) {
  font-family: var(--font-display, inherit);
  font-size: 1.35rem;
  font-weight: 400;
  color: #0b162c;
  line-height: 1.35;
  margin-top: 1.6rem;
  margin-bottom: 0.6rem;
}

.blog-article-body :deep(h4) {
  font-size: 1.1rem;
  font-weight: 600;
  color: #0b162c;
  margin-top: 1.35rem;
  margin-bottom: 0.5rem;
}

.blog-article-body :deep(p) {
  margin-bottom: 1.25rem;
}

.blog-article-body :deep(ul) {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin: 1.25rem 0;
}

.blog-article-body :deep(ol) {
  list-style-type: decimal;
  padding-left: 1.5rem;
  margin: 1.25rem 0;
}

.blog-article-body :deep(li) {
  margin-bottom: 0.45rem;
}

.blog-article-body :deep(blockquote) {
  border-left: 4px solid #1d39f5;
  background-color: #f8fafc;
  padding: 0.9rem 1.25rem;
  border-radius: 0 0.75rem 0.75rem 0;
  font-style: italic;
  color: #0b162c;
  margin: 1.5rem 0;
}

.blog-article-body :deep(a) {
  color: #1d39f5;
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.blog-article-body :deep(figure) {
  margin: 1.75rem 0;
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  background-color: #f8fafc;
  box-shadow: 0 4px 16px -4px rgba(11, 22, 44, 0.08);
}

.blog-article-body :deep(figure img),
.blog-article-body :deep(img) {
  display: block;
  width: 100%;
  max-height: 480px;
  object-fit: cover;
}

.blog-article-body :deep(figcaption) {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.65rem 1rem;
  font-size: 0.8rem;
  color: rgba(0, 0, 0, 0.7);
  text-align: center;
  background-color: #ffffff;
  border-top: 1px solid #e2e8f0;
}

.blog-article-body :deep(figcaption a.blog-img-source) {
  color: #1d39f5;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.blog-article-body :deep(.blog-font-sans) {
  font-family: 'Geist', system-ui, -apple-system, 'Segoe UI', sans-serif;
}

.blog-article-body :deep(.blog-font-display) {
  font-family: 'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
}

.blog-article-body :deep(.blog-font-mono) {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

.blog-article-body :deep(.blog-size-sm) {
  font-size: 0.875rem;
}

.blog-article-body :deep(.blog-size-base) {
  font-size: 1.0625rem;
}

.blog-article-body :deep(.blog-size-lg) {
  font-size: 1.1875rem;
}

.blog-article-body :deep(.blog-size-xl) {
  font-size: 1.375rem;
}

.blog-article-body :deep(.blog-size-2xl) {
  font-size: 1.625rem;
}

.blog-article-body :deep(hr) {
  margin: 2rem 0;
  border: 0;
  border-top: 1px solid #e2e8f0;
}

.blog-article-body :deep(.blog-table-wrap) {
  overflow-x: auto;
  max-width: 100%;
  -webkit-overflow-scrolling: touch;
  border: 1px solid #dbe4f0;
  border-radius: 0.75rem;
  margin: 1.5rem 0;
  background-color: #ffffff;
}

.blog-article-body :deep(.blog-table-wrap table),
.blog-article-body :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9375rem;
  line-height: 1.5;
  text-align: left;
}

.blog-article-body :deep(thead tr) {
  background-color: #0b162c;
  color: #ffffff;
}

.blog-article-body :deep(thead th) {
  padding: 0.75rem 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
}

.blog-article-body :deep(tbody tr) {
  border-bottom: 1px solid #e2e8f0;
  transition: background-color 0.15s ease;
}

.blog-article-body :deep(tbody tr:last-child) {
  border-bottom: 0;
}

.blog-article-body :deep(tbody tr:hover) {
  background-color: #f8fafc;
}

.blog-article-body :deep(th),
.blog-article-body :deep(td) {
  padding: 0.75rem 1rem;
  vertical-align: top;
}

.blog-article-body :deep(tbody td:first-child) {
  font-weight: 600;
  color: #0b162c;
}

.blog-article-body :deep(caption) {
  padding: 0.65rem 1rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: #475569;
  text-align: left;
  border-bottom: 1px solid #e2e8f0;
  background-color: #f8fafc;
}
</style>
