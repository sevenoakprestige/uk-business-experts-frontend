<template>
  <section id="commodity" class="relative overflow-hidden section-spacious bg-canvas-depth">
    <CommonPortalLineArt variant="light" position="right" />
    <div class="relative container-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      <div class="lg:col-span-7 space-y-6">
        <div>
          <h2 class="font-display text-3xl sm:text-4xl font-normal text-midnight">
            Trade with clarity. <em class="italic text-ultramarine">Classify your goods correctly.</em>
          </h2>
          <p class="mt-3 text-base text-black leading-relaxed">
            We identify the appropriate UK Trade Tariff commodity code for your products — the code that determines the customs duty, import VAT and trade measures that apply.
          </p>
        </div>

        <ol class="space-y-3.5 text-sm text-black">
          <li class="flex items-start gap-3.5">
            <span class="w-7 h-7 rounded-full bg-surface border border-line text-midnight font-sans text-xs font-extrabold flex items-center justify-center shrink-0">1</span>
            <span class="pt-0.5">Product composition, function and technical specifications.</span>
          </li>
          <li class="flex items-start gap-3.5">
            <span class="w-7 h-7 rounded-full bg-surface border border-line text-midnight font-sans text-xs font-extrabold flex items-center justify-center shrink-0">2</span>
            <span class="pt-0.5">Relevant tariff headings and the classification rationale.</span>
          </li>
          <li class="flex items-start gap-3.5">
            <span class="w-7 h-7 rounded-full bg-surface border border-line text-midnight font-sans text-xs font-extrabold flex items-center justify-center shrink-0">3</span>
            <span class="pt-0.5">A written code recommendation and next steps.</span>
          </li>
        </ol>

        <p class="text-xs sm:text-sm text-black">
          For binding certainty, an HMRC Advance Tariff Ruling can be requested. A commodity code classifies goods; a SIC code classifies business activity.
          <a href="https://www.trade-tariff.service.gov.uk/" target="_blank" rel="noopener noreferrer" class="text-midnight font-semibold underline underline-offset-2 hover:text-ultramarine ml-1">
            Official UK Trade Tariff ↗
          </a>
        </p>
      </div>

      <!-- Right: HS Code Example Card (Midnight + Ultramarine highlight, matching screenshot) -->
      <div class="lg:col-span-5">
        <div class="hero-midnight rounded-2xl border border-white/10 p-7 sm:p-8 shadow-elevated space-y-5">
          <p class="text-xs font-semibold uppercase tracking-widest text-champagne">Example: cotton T-shirt, men's</p>

          <div class="flex flex-wrap gap-2.5 font-display text-2xl sm:text-3xl font-normal tracking-wider tabular-nums">
            <span class="rounded-md bg-ultramarine px-3.5 py-2 text-white">6109</span>
            <span class="rounded-md bg-midnight-light border border-white/15 px-3.5 py-2 text-white">10</span>
            <span class="rounded-md bg-midnight-light border border-white/15 px-3.5 py-2 text-white">00</span>
            <span class="rounded-md bg-midnight-light border border-white/15 px-3.5 py-2 text-white">10</span>
          </div>

          <dl class="space-y-2 text-sm pt-1">
            <div class="grid grid-cols-[110px_1fr] gap-3">
              <dt class="text-white font-semibold">Chapter 61</dt>
              <dd class="text-white">Clothing, knitted or crocheted</dd>
            </div>
            <div class="grid grid-cols-[110px_1fr] gap-3">
              <dt class="text-white font-semibold">Heading 6109</dt>
              <dd class="text-white">T-shirts, singlets and vests</dd>
            </div>
            <div class="grid grid-cols-[110px_1fr] gap-3">
              <dt class="text-white font-semibold">6109 10</dt>
              <dd class="text-white">Of cotton</dd>
            </div>
          </dl>

          <div class="pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
            <div>
              <small class="block text-xs text-white mb-0.5">Classification from</small>
              <div class="flex items-baseline gap-1.5">
                <strong class="font-display text-3xl font-normal text-white">£149</strong>
                <span class="text-xs text-white">per product</span>
              </div>
            </div>
            <NuxtLink to="/commodity-code-classification" class="btn-primary !py-2.5 !px-5 !text-sm">
              Request a review
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
