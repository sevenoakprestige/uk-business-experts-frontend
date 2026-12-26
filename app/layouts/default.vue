<template>
  <div class="min-h-screen flex flex-col bg-canvas text-black">
    <a
      href="#main"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-midnight focus:px-4 focus:py-2 focus:text-white"
    >
      Skip to content
    </a>

    <CommonTopBar />
    <CommonSiteHeader />

    <main id="main" class="flex-1">
      <slot />
    </main>

    <CommonSiteFooter />
    <CommonFloatingContact />
    <CommonCookieBanner />
  </div>
</template>
