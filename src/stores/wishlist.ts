import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'aura-rose.wishlist'

function loadWishlist(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as number[]) : []
  } catch {
    return []
  }
}

export const useWishlistStore = defineStore('wishlist', () => {
  const productIds = ref<number[]>(loadWishlist())

  watch(
    productIds,
    (value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true },
  )

  const count = computed(() => productIds.value.length)

  function isSaved(id: number) {
    return productIds.value.includes(id)
  }

  function toggle(id: number) {
    if (isSaved(id)) {
      productIds.value = productIds.value.filter((existing) => existing !== id)
    } else {
      productIds.value.push(id)
    }
  }

  return { productIds, count, isSaved, toggle }
})
