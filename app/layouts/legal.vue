<template>
  <div class="min-h-screen flex flex-col bg-surface text-black">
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
