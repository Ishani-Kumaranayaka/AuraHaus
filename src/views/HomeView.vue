<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useCatalogue } from '@/composables/useCatalogue'
import { useWishlistStore } from '@/stores/wishlist'
import { searchProducts } from '@/api/products'
import HeroBanner from '@/components/product/HeroBanner.vue'
import CategoryFilter from '@/components/product/CategoryFilter.vue'
import ProductRail from '@/components/product/ProductRail.vue'
import type { Product } from '@/types/product'

const route = useRoute()
const { products, isLoading, error, load } = useCatalogue()
const wishlist = useWishlistStore()

const activeCategory = ref<string | null>(null)
const searchResults = ref<Product[] | null>(null)
const isSearching = ref(false)

onMounted(load)

watch(
  () => route.query.category,
  (value) => {
    activeCategory.value = typeof value === 'string' ? value : null
  },
  { immediate: true },
)

watch(
  () => route.query.q,
  async (value) => {
    const q = typeof value === 'string' ? value.trim() : ''
    if (!q) {
      searchResults.value = null
      return
    }
    isSearching.value = true
    try {
      searchResults.value = await searchProducts(q)
    } finally {
      isSearching.value = false
    }
  },
  { immediate: true },
)

const isWishlistView = computed(() => route.query.view === 'wishlist')

const filtered = computed(() => {
  const base = searchResults.value ?? products.value
  if (isWishlistView.value) {
    return base.filter((p) => wishlist.isSaved(p.id))
  }
  if (!activeCategory.value) return base
  return base.filter((p) => p.category === activeCategory.value)
})

const trending = computed(() =>
  [...filtered.value].sort((a, b) => b.rating - a.rating).slice(0, 10),
)
const bestSelling = computed(() =>
  [...filtered.value].sort((a, b) => a.price - b.price).slice(0, 10),
)
</script>

<template>
  <div>
    <HeroBanner v-if="!searchResults && !isWishlistView" />

    <div class="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      <h1 v-if="searchResults" class="mb-4 font-display text-2xl font-semibold">
        Results for &ldquo;{{ route.query.q }}&rdquo;
      </h1>
      <h1 v-else-if="isWishlistView" class="mb-4 font-display text-2xl font-semibold">
        Your Wishlist
      </h1>
    </div>

    <div class="pt-2" id="trending">
      <CategoryFilter
        v-if="!searchResults && !isWishlistView"
        :active="activeCategory"
        @select="(c) => (activeCategory = c)"
      />
    </div>

    <div v-if="isLoading || isSearching" class="px-6 py-16 text-center text-ink/50">
      Loading beautiful things for you&hellip;
    </div>
    <div v-else-if="error" class="px-6 py-16 text-center text-rose-700">{{ error }}</div>
    <div v-else-if="filtered.length === 0" class="px-6 py-16 text-center text-ink/50">
      No products found. Try a different search or category.
    </div>
    <template v-else>
      <ProductRail
        v-if="!searchResults && !isWishlistView"
        title="Explore Our Top Rated &amp; Trending Products"
        :products="trending"
      />
      <ProductRail
        v-if="!searchResults && !isWishlistView"
        title="Explore Our Best Sellings"
        :products="bestSelling"
      />
      <ProductRail
        v-else
        :title="searchResults ? 'Search Results' : 'Saved for You'"
        :products="filtered"
      />
    </template>
  </div>
</template>
