<script setup lang="ts">
import { BLOG_POSTS as FALLBACK_BLOG_POSTS } from '~/data/mockData'

const api = useApi()
const { data: blogPostsData } = await useAsyncData('home-blog-posts', () => api.getBlogPosts(), {
  default: () => FALLBACK_BLOG_POSTS
})
const BLOG_POSTS = computed(() => blogPostsData.value ?? FALLBACK_BLOG_POSTS)

const trackRef = ref<HTMLElement | null>(null)
const canPrev = ref(false)
const canNext = ref(true)

function updateScrollState() {
  const el = trackRef.value
  if (!el) return
  canPrev.value = el.scrollLeft > 8
  canNext.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 8
}

function scrollCarousel(direction: 'prev' | 'next') {
  const el = trackRef.value
  if (!el) return
  const step = Math.max(el.clientWidth * 0.75, 320)
  el.scrollBy({
    left: direction === 'next' ? step : -step,
    behavior: 'smooth'
  })
}

onMounted(() => {
  updateScrollState()
  window.addEventListener('resize', updateScrollState)
  onUnmounted(() => window.removeEventListener('resize', updateScrollState))
})
</script>

<template>
  <section v-if="BLOG_POSTS.length" class="section-spacious bg-surface border-t border-line">
    <div class="container-site">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div class="max-w-2xl">
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Corporate Advisory Insights
          </h2>
          <p class="mt-2.5 text-base text-black leading-relaxed">
            Practical briefings on UK formation, non-resident banking, statutory deadlines, and UK trade tariffs.
          </p>
        </div>

        <div class="flex items-center gap-3 self-start md:self-auto">
          <div class="inline-flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous articles"
              :disabled="!canPrev"
              class="w-10 h-10 rounded-full border border-line bg-white text-midnight flex items-center justify-center hover:border-ultramarine hover:text-ultramarine transition-colors disabled:opacity-40 disabled:pointer-events-none"
              @click="scrollCarousel('prev')"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next articles"
              :disabled="!canNext"
              class="w-10 h-10 rounded-full border border-line bg-white text-midnight flex items-center justify-center hover:border-ultramarine hover:text-ultramarine transition-colors disabled:opacity-40 disabled:pointer-events-none"
              @click="scrollCarousel('next')"
            >
              →
            </button>
          </div>
          <NuxtLink
            to="/blog"
            class="btn-outline !py-2.5 !px-4 !text-xs whitespace-nowrap"
          >
            View all insights →
          </NuxtLink>
        </div>
      </div>

      <div
        ref="trackRef"
        class="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        @scroll.passive="updateScrollState"
      >
        <NuxtLink
          v-for="post in BLOG_POSTS"
          :key="post.slug"
          :to="`/blog/${post.slug}`"
          class="group shrink-0 w-[85%] sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] snap-start rounded-2xl border border-line bg-white overflow-hidden flex flex-col justify-between hover:border-ultramarine hover:shadow-card transition-all duration-200"
        >
          <div>
            <div class="overflow-hidden bg-midnight/5">
              <img
                :src="post.featuredImage || '/img/photos/hero-london.jpg'"
                :alt="post.imageAlt || post.title"
                class="w-full h-48 object-cover group-hover:scale-[1.03] transition-transform duration-300"
                loading="lazy"
              >
            </div>
            <div class="p-6 space-y-2.5">
              <div class="flex items-center justify-between text-xs text-black">
                <span class="font-semibold uppercase tracking-wider text-ultramarine">{{ post.category }}</span>
                <span>{{ post.readingTime }}</span>
              </div>
              <h3 class="font-display text-lg font-normal text-midnight group-hover:text-ultramarine transition-colors leading-snug line-clamp-2">
                {{ post.title }}
              </h3>
              <p class="text-sm text-black leading-relaxed line-clamp-2">
                {{ post.excerpt }}
              </p>
            </div>
          </div>

          <div class="px-6 py-4 border-t border-line/70 flex items-center justify-between text-xs font-semibold">
            <span class="text-black font-normal">{{ formatUkDate(post.publishedAt) }}</span>
            <span class="text-ultramarine group-hover:translate-x-0.5 transition-transform">Read briefing →</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
