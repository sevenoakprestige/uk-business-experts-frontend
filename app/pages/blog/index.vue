<script setup lang="ts">
import { BLOG_POSTS as FALLBACK_BLOG_POSTS } from '~/data/mockData'

const api = useApi()
const { data: postsData } = await useAsyncData('blog-posts', () => api.getBlogPosts(), {
  default: () => FALLBACK_BLOG_POSTS
})
const BLOG_POSTS = computed(() => postsData.value ?? FALLBACK_BLOG_POSTS)

const query = ref('')
const selectedCategory = ref('All')
const selectedTag = ref('All')

const categories = computed(() => [
  'All',
  ...new Set(BLOG_POSTS.value.map(p => p.category).filter((c): c is string => Boolean(c)))
])
const tags = computed(() => [
  'All',
  ...new Set(BLOG_POSTS.value.flatMap(p => p.tags ?? []).filter((t): t is string => Boolean(t)))
])

const filteredPosts = computed(() => {
  return BLOG_POSTS.value.filter((p) => {
    const postTags = p.tags ?? []
    const matchesCat = selectedCategory.value === 'All' || p.category === selectedCategory.value
    const matchesTag = selectedTag.value === 'All' || postTags.includes(selectedTag.value)
    const q = query.value.trim().toLowerCase()
    const matchesQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.excerpt ?? '').toLowerCase().includes(q) ||
      postTags.some(t => t.toLowerCase().includes(q))
    return matchesCat && matchesTag && matchesQ
  })
})

const runtimeConfig = useRuntimeConfig()
const siteBaseUrl = computed(() => String(runtimeConfig.public.siteUrl || 'https://ukbusinessexperts.com').replace(/\/+$/, ''))
const blogIndexOgImage = computed(() => {
  const firstImg = BLOG_POSTS.value[0]?.ogImage || BLOG_POSTS.value[0]?.featuredImage || '/img/photos/hero-london.jpg'
  return /^https?:\/\//i.test(firstImg) ? firstImg : `${siteBaseUrl.value}${firstImg.startsWith('/') ? '' : '/'}${firstImg}`
})

useSeoMeta({
  title: 'Insights & Guides | International Company Formation | UK Business Experts',
  description: 'Practical guides on UK limited companies, US LLCs, UAE Free Zones, non-resident banking, and UK corporate compliance.',
  ogTitle: 'Corporate Advisory Insights | UK Business Experts',
  ogDescription: 'Practical guides on UK limited companies, US LLCs, UAE Free Zones, non-resident banking, and UK corporate compliance.',
  ogImage: () => blogIndexOgImage.value,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogType: 'website',
  ogSiteName: 'UK Business Experts',
  ogUrl: () => `${siteBaseUrl.value}/blog`,
  twitterCard: 'summary_large_image',
  twitterImage: () => blogIndexOgImage.value
})
</script>

<template>
  <div>
    <CommonPageHeader
      title="Corporate Advisory Insights"
      subtitle="Practical comparisons, banking readiness briefings, and UK compliance guides for international founders."
    />

    <section class="section-spacious bg-surface">
      <div class="container-site space-y-8">
        <!-- Search & Category Filter Bar -->
        <div class="rounded-2xl bg-white border border-line p-5 sm:p-6 shadow-sm space-y-4">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div class="flex flex-wrap gap-2">
              <button
                v-for="cat in categories"
                :key="cat"
                type="button"
                class="px-4 py-2 rounded-lg text-xs font-semibold border transition-colors"
                :class="selectedCategory === cat ? 'bg-midnight text-white border-midnight' : 'bg-surface text-midnight border-line hover:border-ultramarine'"
                @click="selectedCategory = cat"
              >
                {{ cat }}
              </button>
            </div>

            <search>
              <label for="blog-search" class="sr-only">Search articles</label>
              <input
                id="blog-search"
                v-model="query"
                type="search"
                placeholder="Search briefings, topics, tags..."
                class="w-full lg:w-72 rounded-lg border border-line bg-surface/60 px-4 py-2 text-sm text-black focus:bg-white focus:border-ultramarine focus:outline-none"
              >
            </search>
          </div>

          <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-line/70">
            <span class="text-[11px] font-semibold uppercase tracking-wider text-black mr-1">Topics:</span>
            <button
              v-for="tag in tags"
              :key="tag"
              type="button"
              class="px-3 py-1 rounded-full text-xs font-medium border transition-colors"
              :class="selectedTag === tag ? 'bg-ultramarine text-white border-ultramarine' : 'bg-surface text-midnight border-line hover:border-ultramarine'"
              @click="selectedTag = tag"
            >
              {{ tag === 'All' ? 'All topics' : tag }}
            </button>
          </div>
        </div>

        <!-- Balanced 2-Column Editorial Grid -->
        <div v-if="filteredPosts.length" class="grid grid-cols-1 md:grid-cols-2 gap-7">
          <NuxtLink
            v-for="post in filteredPosts"
            :key="post.slug"
            :to="`/blog/${post.slug}`"
            class="group rounded-2xl border border-line bg-white overflow-hidden flex flex-col justify-between hover:border-ultramarine hover:shadow-card transition-all duration-200"
          >
            <div>
              <div class="overflow-hidden bg-midnight/5">
                <img
                  :src="post.featuredImage || '/img/photos/hero-london.jpg'"
                  :alt="post.imageAlt || post.title"
                  class="w-full h-56 object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                >
              </div>
              <div class="p-6 sm:p-7 space-y-3">
                <div class="flex items-center justify-between text-xs text-black">
                  <span class="font-semibold uppercase tracking-wider text-ultramarine">{{ post.category }}</span>
                  <span>{{ post.readingTime }}</span>
                </div>
                <h2 class="font-display text-xl sm:text-2xl font-normal text-midnight group-hover:text-ultramarine transition-colors leading-snug">
                  {{ post.title }}
                </h2>
                <p class="text-sm text-black leading-relaxed">{{ post.excerpt }}</p>

                <div class="flex flex-wrap gap-1.5 pt-1">
                  <span
                    v-for="tag in (post.tags ?? []).slice(0, 3)"
                    :key="tag"
                    class="rounded-md bg-surface border border-line px-2.5 py-0.5 text-[11px] font-medium text-midnight"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>

            <div class="px-6 sm:px-7 py-4 border-t border-line/70 flex items-center justify-between text-xs font-semibold">
              <span class="text-black font-normal">{{ formatUkDate(post.publishedAt) }}</span>
              <span class="text-ultramarine group-hover:translate-x-0.5 transition-transform">Read briefing →</span>
            </div>
          </NuxtLink>
        </div>

        <div v-else class="bg-white text-sm text-black py-12 text-center border border-dashed border-line rounded-2xl space-y-3">
          <p>No articles matched your current filter.</p>
          <button
            type="button"
            class="btn-outline !py-2 !px-4 !text-xs"
            @click="selectedCategory = 'All'; selectedTag = 'All'; query = ''"
          >
            Reset filters
          </button>
        </div>
      </div>
    </section>
  </div>
</template>
