<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="min-h-screen bg-midnight text-white flex items-center justify-center p-6">
    <div class="max-w-lg text-center space-y-5">
      
      <h1 class="font-display text-4xl font-normal text-white">Page not found</h1>
      <p class="text-base text-white">
        The page you are looking for may have moved or is no longer available.
      </p>
      <div class="pt-2 flex flex-wrap justify-center gap-3">
        <button type="button" class="btn-primary" @click="handleError">
          Back to Homepage
        </button>
        <NuxtLink to="/contact" class="btn-champagne">
          Contact Advisory Team
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
