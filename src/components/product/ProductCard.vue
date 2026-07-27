<script setup lang="ts">
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import AppIcon from '@/components/ui/AppIcon.vue'
import StarRating from '@/components/ui/StarRating.vue'
import type { Product } from '@/types/product'

const props = defineProps<{ product: Product }>()

const cart = useCartStore()
const wishlist = useWishlistStore()

const discountedPrice = computed(
  () => props.product.price * (1 - props.product.discountPercentage / 100),
)
const hasDiscount = computed(() => props.product.discountPercentage >= 1)

function addToCart(event: Event) {
  event.preventDefault()
  event.stopPropagation()
  cart.addToCart(props.product, 1)
}

function toggleWishlist(event: Event) {
  event.preventDefault()
  event.stopPropagation()
  wishlist.toggle(props.product.id)
}
</script>

<template>
  <RouterLink
    :to="`/product/${product.id}`"
    class="group flex w-44 shrink-0 flex-col overflow-hidden rounded-2xl border border-rose-100 bg-white transition hover:-translate-y-1 hover:shadow-lg sm:w-full"
  >
    <div class="relative aspect-square overflow-hidden bg-rose-50">
      <img
        :src="product.thumbnail"
        :alt="product.title"
        loading="lazy"
        class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      />
      <button
        class="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-rose-700 shadow-sm transition hover:bg-white"
        :aria-label="wishlist.isSaved(product.id) ? 'Remove from wishlist' : 'Save to wishlist'"
        @click="toggleWishlist"
      >
        <AppIcon :name="wishlist.isSaved(product.id) ? 'heart-filled' : 'heart'" :size="14" />
      </button>
      <span
        v-if="hasDiscount"
        class="absolute left-2 top-2 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-semibold text-white"
      >
        -{{ Math.round(product.discountPercentage) }}%
      </span>
    </div>

    <div class="flex flex-1 flex-col gap-1 p-3">
      <p class="line-clamp-2 text-sm font-medium leading-snug text-ink">{{ product.title }}</p>
      <StarRating :rating="product.rating" :size="12" />
      <div class="mt-1 flex items-baseline gap-1.5">
        <span class="text-sm font-semibold text-rose-700">${{ discountedPrice.toFixed(2) }}</span>
        <span v-if="hasDiscount" class="text-xs text-ink/40 line-through">
          ${{ product.price.toFixed(2) }}
        </span>
      </div>
      <button
        class="mt-2 rounded-full bg-rose-700 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-600"
        @click="addToCart"
      >
        Add Cart
      </button>
    </div>
  </RouterLink>
</template>
