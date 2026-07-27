<script setup lang="ts">
import ProductCard from './ProductCard.vue'
import type { Product } from '@/types/product'

defineProps<{
  title: string
  products: Product[]
  viewMoreTo?: string
}>()
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6">
    <div class="mb-4 flex items-end justify-between">
      <h2 class="font-display text-xl font-semibold text-ink sm:text-2xl">{{ title }}</h2>
      <RouterLink
        v-if="viewMoreTo"
        :to="viewMoreTo"
        class="text-sm font-medium text-rose-700 hover:underline"
      >
        View more
      </RouterLink>
    </div>

    <div class="rail flex gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-5">
      <ProductCard v-for="product in products" :key="product.id" :product="product" />
    </div>
  </section>
</template>
