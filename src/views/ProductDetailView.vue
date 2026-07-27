<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { fetchProductById } from '@/api/products'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import AppIcon from '@/components/ui/AppIcon.vue'
import StarRating from '@/components/ui/StarRating.vue'
import type { Product } from '@/types/product'

const props = defineProps<{ id: string }>()
const router = useRouter()
const cart = useCartStore()
const wishlist = useWishlistStore()

const product = ref<Product | null>(null)
const activeImage = ref(0)
const quantity = ref(1)
const isLoading = ref(true)
const error = ref<string | null>(null)
const justAdded = ref(false)

async function load(id: string) {
  isLoading.value = true
  error.value = null
  activeImage.value = 0
  quantity.value = 1
  try {
    product.value = await fetchProductById(Number(id))
  } catch {
    error.value = 'This product could not be found.'
  } finally {
    isLoading.value = false
  }
}

watch(() => props.id, load, { immediate: true })

const discountedPrice = computed(() =>
  product.value ? product.value.price * (1 - product.value.discountPercentage / 100) : 0,
)

function addToCart() {
  if (!product.value) return
  cart.addToCart(product.value, quantity.value)
  justAdded.value = true
  setTimeout(() => (justAdded.value = false), 1800)
}

function goToCart() {
  addToCart()
  router.push('/cart')
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <div v-if="isLoading" class="py-24 text-center text-ink/50">Loading product&hellip;</div>
    <div v-else-if="error || !product" class="py-24 text-center text-rose-700">
      {{ error ?? 'Product not found.' }}
    </div>

    <div v-else class="grid gap-8 md:grid-cols-2">
      <!-- gallery -->
      <div>
        <div class="aspect-square overflow-hidden rounded-2xl bg-rose-50">
          <img
            :src="product.images[activeImage] ?? product.thumbnail"
            :alt="product.title"
            class="h-full w-full object-cover"
          />
        </div>
        <div v-if="product.images.length > 1" class="mt-3 flex gap-2 overflow-x-auto">
          <button
            v-for="(image, index) in product.images"
            :key="image"
            class="h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition"
            :class="index === activeImage ? 'border-rose-600' : 'border-transparent opacity-70'"
            @click="activeImage = index"
          >
            <img :src="image" :alt="`${product.title} view ${index + 1}`" class="h-full w-full object-cover" />
          </button>
        </div>
      </div>

      <!-- details -->
      <div>
        <p class="text-xs font-semibold uppercase tracking-wide text-rose-600">
          {{ product.brand ?? product.category }}
        </p>
        <h1 class="mt-1 font-display text-3xl font-semibold text-ink">{{ product.title }}</h1>

        <div class="mt-2 flex items-center gap-2">
          <StarRating :rating="product.rating" />
          <span class="text-sm text-ink/50">{{ product.rating.toFixed(1) }} &middot; {{ product.reviews.length }} reviews</span>
        </div>

        <div class="mt-4 flex items-baseline gap-3">
          <span class="text-2xl font-semibold text-rose-700">${{ discountedPrice.toFixed(2) }}</span>
          <span v-if="product.discountPercentage >= 1" class="text-base text-ink/40 line-through">
            ${{ product.price.toFixed(2) }}
          </span>
          <span v-if="product.discountPercentage >= 1" class="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-700">
            Save {{ Math.round(product.discountPercentage) }}%
          </span>
        </div>

        <p class="mt-4 text-sm leading-relaxed text-ink/70">{{ product.description }}</p>

        <p class="mt-3 text-sm" :class="product.stock > 0 ? 'text-emerald-600' : 'text-rose-600'">
          {{ product.stock > 0 ? `In stock — ${product.stock} left` : 'Out of stock' }}
        </p>

        <div class="mt-5 flex items-center gap-3">
          <div class="flex items-center rounded-full border border-rose-200">
            <button class="grid h-9 w-9 place-items-center text-rose-700" @click="quantity = Math.max(1, quantity - 1)">
              <AppIcon name="minus" :size="16" />
            </button>
            <span class="w-8 text-center text-sm font-semibold">{{ quantity }}</span>
            <button class="grid h-9 w-9 place-items-center text-rose-700" @click="quantity++">
              <AppIcon name="plus" :size="16" />
            </button>
          </div>

          <button
            class="flex-1 rounded-full bg-rose-700 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600 disabled:opacity-50"
            :disabled="product.stock === 0"
            @click="addToCart"
          >
            {{ justAdded ? 'Added ✓' : 'Add to Cart' }}
          </button>

          <button
            class="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-rose-200 text-rose-700"
            :aria-label="wishlist.isSaved(product.id) ? 'Remove from wishlist' : 'Save to wishlist'"
            @click="wishlist.toggle(product.id)"
          >
            <AppIcon :name="wishlist.isSaved(product.id) ? 'heart-filled' : 'heart'" :size="18" />
          </button>
        </div>

        <button
          class="mt-3 w-full rounded-full border border-rose-700 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
          :disabled="product.stock === 0"
          @click="goToCart"
        >
          Buy Now
        </button>

        <div class="mt-6 grid grid-cols-1 gap-3 border-t border-rose-100 pt-5 text-xs text-ink/60 sm:grid-cols-3">
          <div class="flex items-center gap-2"><AppIcon name="truck" :size="16" class="text-rose-600" /> {{ product.shippingInformation }}</div>
          <div class="flex items-center gap-2"><AppIcon name="shield" :size="16" class="text-rose-600" /> {{ product.warrantyInformation }}</div>
          <div class="flex items-center gap-2"><AppIcon name="leaf" :size="16" class="text-rose-600" /> {{ product.returnPolicy }}</div>
        </div>
      </div>
    </div>

    <!-- reviews -->
    <div v-if="product && product.reviews.length" class="mt-12 border-t border-rose-100 pt-8">
      <h2 class="font-display text-xl font-semibold">Customer Reviews</h2>
      <div class="mt-4 grid gap-4 sm:grid-cols-2">
        <div
          v-for="review in product.reviews.slice(0, 4)"
          :key="review.date + review.reviewerEmail"
          class="rounded-xl border border-rose-100 bg-white p-4"
        >
          <StarRating :rating="review.rating" :size="12" />
          <p class="mt-2 text-sm text-ink/70">{{ review.comment }}</p>
          <p class="mt-2 text-xs font-medium text-ink/40">{{ review.reviewerName }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
