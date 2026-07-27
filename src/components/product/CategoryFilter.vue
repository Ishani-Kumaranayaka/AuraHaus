<script setup lang="ts">
import { STORE_CATEGORIES, labelForCategory } from '@/api/products'

defineProps<{ active: string | null }>()
const emit = defineEmits<{ select: [category: string | null] }>()
</script>

<template>
  <div class="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 sm:px-6" role="group" aria-label="Filter by category">
    <button
      class="rounded-full border px-4 py-1.5 text-sm font-medium transition"
      :class="active === null
        ? 'border-rose-700 bg-rose-700 text-white'
        : 'border-rose-200 bg-white text-ink/70 hover:border-rose-300'"
      @click="emit('select', null)"
    >
      All
    </button>
    <button
      v-for="category in STORE_CATEGORIES"
      :key="category"
      class="rounded-full border px-4 py-1.5 text-sm font-medium transition"
      :class="active === category
        ? 'border-rose-700 bg-rose-700 text-white'
        : 'border-rose-200 bg-white text-ink/70 hover:border-rose-300'"
      @click="emit('select', category)"
    >
      {{ labelForCategory(category) }}
    </button>
  </div>
</template>
