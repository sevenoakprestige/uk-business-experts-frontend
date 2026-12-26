<script setup lang="ts">
const { settings: SITE_SETTINGS } = await useSiteBootstrap()
</script>

<template>
  <!-- Midnight + Champagne Contact CTA Band with crisp white action cards (ukbusiness1 .cta pattern, zero red) -->
  <section class="hero-midnight py-14 lg:py-16 border-t border-white/10">
    <CommonPortalLineArt variant="dark" position="right" />
    <div class="relative container-site flex flex-col lg:flex-row lg:items-center justify-between gap-8">
      <div class="max-w-lg space-y-2">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-white leading-tight">
          Speak to an adviser <em class="italic text-champagne">today</em>
        </h2>
        <p class="text-base text-white">
          Free, no-obligation advice on the right country, package, and next steps.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full lg:w-auto shrink-0">
        <!-- Call Us -->
        <a
          :href="SITE_SETTINGS.telephoneHref"
          class="flex items-center gap-3.5 rounded-xl bg-white text-midnight px-5 py-3.5 shadow-card hover:-translate-y-0.5 hover:shadow-elevated transition-all"
        >
          <span class="w-9 h-9 rounded-lg bg-ultramarine-soft text-ultramarine flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" />
            </svg>
          </span>
          <span class="flex flex-col leading-tight">
            <small class="text-[11px] font-medium text-black">Call us</small>
            <strong class="font-sans text-sm font-bold text-midnight whitespace-nowrap">{{ SITE_SETTINGS.telephone }}</strong>
          </span>
        </a>

        <!-- WhatsApp -->
        <a
          :href="SITE_SETTINGS.whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center gap-3.5 rounded-xl bg-white text-midnight px-5 py-3.5 shadow-card hover:-translate-y-0.5 hover:shadow-elevated transition-all"
        >
          <span class="w-9 h-9 rounded-lg bg-[#E6F9EE] text-whatsapp flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </span>
          <span class="flex flex-col leading-tight">
            <small class="text-[11px] font-medium text-black">WhatsApp</small>
            <strong class="font-sans text-sm font-bold text-midnight whitespace-nowrap">{{ SITE_SETTINGS.whatsapp }}</strong>
          </span>
        </a>

        <!-- Book Online -->
        <NuxtLink
          to="/contact"
          class="flex items-center gap-3.5 rounded-xl bg-ultramarine text-white px-5 py-3.5 shadow-card hover:-translate-y-0.5 hover:bg-ultramarine-dark transition-all"
        >
          <span class="w-9 h-9 rounded-lg bg-white/15 text-white flex items-center justify-center shrink-0">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3.5 6.5l8.5 6.5 8.5-6.5" />
            </svg>
          </span>
          <span class="flex flex-col leading-tight">
            <small class="text-xs font-semibold text-white">Free consultation</small>
            <strong class="font-sans text-sm font-bold text-white whitespace-nowrap">Book online →</strong>
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
