<template>
  <!-- Full-bleed photo band + white floating card (ukbusiness1 band pattern) -->
  <section id="london-address" class="relative bg-midnight text-white py-20 lg:py-24 overflow-hidden">
    <img
      src="/img/photos/london-city.jpg"
      alt=""
      aria-hidden="true"
      loading="lazy"
      class="absolute inset-0 w-full h-full object-cover opacity-55"
    >
    <div class="absolute inset-0 bg-gradient-to-r from-midnight-deep/85 via-midnight/55 to-midnight/25" />

    <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      <div class="lg:col-span-7 space-y-5">
        <h2 class="font-display text-3xl sm:text-4xl font-normal text-white">
          A <em class="italic text-champagne">London address</em> for your company
        </h2>
        <p class="text-base sm:text-lg text-white leading-relaxed max-w-2xl">
          Use our City Road office as your registered office and director service address. Your home address stays off the public register, and official post from Companies House and HMRC is scanned and emailed to you.
        </p>
        <ul class="space-y-2.5 text-sm text-white pt-1">
          <li class="flex items-center gap-2.5"><span class="text-champagne font-bold">✓</span> Included for 12 months in Launch, Executive and Concierge</li>
          <li class="flex items-center gap-2.5"><span class="text-champagne font-bold">✓</span> International forwarding of physical post on request</li>
          <li class="flex items-center gap-2.5"><span class="text-champagne font-bold">✓</span> Confirmation statements and register updates handled</li>
        </ul>
      </div>

      <div class="lg:col-span-5">
        <div class="rounded-2xl bg-white text-black p-7 sm:p-8 shadow-elevated border-t-4 border-champagne space-y-5">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="font-display text-xl sm:text-2xl font-normal text-midnight leading-snug">
                124 City Road<br>London EC1V 2NX<br>United Kingdom
              </p>
              <p class="mt-2 text-sm text-black">Near Old Street, in London's Tech City</p>
            </div>
            <span
              class="w-14 h-14 rounded-2xl bg-ultramarine-soft border border-ultramarine/20 flex items-center justify-center shrink-0 shadow-sm"
              aria-hidden="true"
            >
              <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 21.5s-7-6.1-7-11.5a7 7 0 1114 0c0 5.4-7 11.5-7 11.5z"
                  fill="#1D39F5"
                  fill-opacity="0.14"
                  stroke="#1D39F5"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                />
                <circle cx="12" cy="10" r="2.6" fill="#D4AF7A" stroke="#0A2240" stroke-width="1.6" />
              </svg>
            </span>
          </div>
          <NuxtLink to="/company-formation/london-office-address" class="btn-primary w-full">
            Explore London address service →
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
