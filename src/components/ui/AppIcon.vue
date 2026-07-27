<script setup lang="ts">
export type IconName =
  | 'search'
  | 'heart'
  | 'heart-filled'
  | 'cart'
  | 'user'
  | 'star'
  | 'star-filled'
  | 'chevron-left'
  | 'chevron-right'
  | 'menu'
  | 'close'
  | 'trash'
  | 'plus'
  | 'minus'
  | 'truck'
  | 'shield'
  | 'leaf'

withDefaults(
  defineProps<{
    name: IconName
    size?: number
  }>(),
  { size: 20 },
)
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    class="shrink-0"
  >
    <path
      v-if="name === 'search'"
      d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm10 2-4.35-4.35"
    />
    <path
      v-else-if="name === 'heart'"
      d="M12 20.5s-7.5-4.8-9.6-9.4C.9 7.7 2.4 4 6 3.3c2.1-.4 4 .6 6 3 2-2.4 3.9-3.4 6-3 3.6.7 5.1 4.4 3.6 7.8-2.1 4.6-9.6 9.4-9.6 9.4Z"
    />
    <path
      v-else-if="name === 'heart-filled'"
      d="M12 20.5s-7.5-4.8-9.6-9.4C.9 7.7 2.4 4 6 3.3c2.1-.4 4 .6 6 3 2-2.4 3.9-3.4 6-3 3.6.7 5.1 4.4 3.6 7.8-2.1 4.6-9.6 9.4-9.6 9.4Z"
      fill="currentColor"
    />
    <path
      v-if="name === 'cart'"
      d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"
    />
    <circle v-if="name === 'cart'" cx="9" cy="21" r="1.4" fill="currentColor" stroke="none" />
    <circle v-if="name === 'cart'" cx="17" cy="21" r="1.4" fill="currentColor" stroke="none" />
    <path
      v-if="name === 'user'"
      d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm-7.5 9c1-4 4-6 7.5-6s6.5 2 7.5 6"
    />
    <path
      v-if="name === 'star'"
      d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"
    />
    <path
      v-if="name === 'star-filled'"
      d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"
      fill="currentColor"
    />
    <path v-if="name === 'chevron-left'" d="M15 18l-6-6 6-6" />
    <path v-if="name === 'chevron-right'" d="M9 18l6-6-6-6" />
    <path v-if="name === 'menu'" d="M4 7h16M4 12h16M4 17h16" />
    <path v-if="name === 'close'" d="M6 6l12 12M18 6 6 18" />
    <path
      v-if="name === 'trash'"
      d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-9 0 1 12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-12"
    />
    <path v-if="name === 'plus'" d="M12 5v14M5 12h14" />
    <path v-if="name === 'minus'" d="M5 12h14" />
    <path
      v-if="name === 'truck'"
      d="M3 6h11v9H3zM14 10h4l3 3v2h-7zM6.5 19a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Zm12 0a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4Z"
    />
    <path
      v-if="name === 'shield'"
      d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z"
    />
    <path
      v-if="name === 'leaf'"
      d="M20 4C10 4 4 10 4 18v2h2c8 0 14-6 14-14V4Z M6 20c2-5 6-9 12-12"
    />
  </svg>
</template>
