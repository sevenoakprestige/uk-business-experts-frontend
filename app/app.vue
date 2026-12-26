<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const { settings } = await useSiteBootstrap()
const siteUrl = (config.public.siteUrl || 'https://ukbusinessexperts.com').replace(/\/$/, '')

useHead(() => ({
  link: [
    { rel: 'canonical', href: `${siteUrl}${route.path === '/' ? '/' : route.path}` }
  ],
  meta: settings.value.gscVerificationMeta
    ? [{ name: 'google-site-verification', content: settings.value.gscVerificationMeta }]
    : []
}))
</script>

<template>
  <NuxtLayout>
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </NuxtLayout>
</template>
