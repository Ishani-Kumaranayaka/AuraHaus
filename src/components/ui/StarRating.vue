<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'

const props = withDefaults(
  defineProps<{
    rating: number
    size?: number
  }>(),
  { size: 14 },
)

const stars = computed(() => Array.from({ length: 5 }, (_, i) => i < Math.round(props.rating)))
</script>

<template>
  <div class="flex items-center gap-0.5 text-gold" :aria-label="`Rated ${rating} out of 5`">
    <AppIcon
      v-for="(filled, index) in stars"
      :key="index"
      :name="filled ? 'star-filled' : 'star'"
      :size="size"
    />
  </div>
</template>
