<script setup lang="ts">
import AppIcon from '@/components/ui/AppIcon.vue'
</script>

<template>
  <section class="relative overflow-hidden bg-gradient-to-br from-mint-200 via-mint-100 to-cream">
    <div class="mx-auto grid max-w-7xl items-center gap-6 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
      <div class="animate-fade-up">
        <p class="mb-3 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-rose-700">
          <AppIcon name="leaf" :size="14" /> Organic Cosmetics
        </p>
        <h1 class="font-display text-4xl font-semibold leading-tight text-ink sm:text-5xl">
          Aloe Vera Natural
          <span class="text-rose-700">Cosmetics</span>
        </h1>
        <p class="mt-4 max-w-md text-sm text-ink/70 sm:text-base">
          Clean, cruelty-free formulas made with real botanicals &mdash; skincare, makeup and
          fragrance that love your skin back.
        </p>
        <a
          href="#trending"
          class="mt-6 inline-block rounded-full bg-rose-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-rose-600"
        >
          Shop Now
        </a>
      </div>
      <div class="hidden justify-self-end md:block">
        <div class="h-64 w-64 rounded-full bg-white/50 backdrop-blur-sm lg:h-80 lg:w-80"></div>
      </div>
    </div>
  </section>
</template>
