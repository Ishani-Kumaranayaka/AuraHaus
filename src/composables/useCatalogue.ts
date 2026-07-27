import { ref } from 'vue'
import { fetchCatalogue } from '@/api/products'
import type { Product } from '@/types/product'

// Module-level cache so every component that asks for the catalogue shares
// one fetch instead of re-requesting the same three category endpoints.
const products = ref<Product[]>([])
const isLoading = ref(false)
const error = ref<string | null>(null)
let hasFetched = false

export function useCatalogue() {
  async function load(force = false) {
    if (hasFetched && !force) return
    isLoading.value = true
    error.value = null
    try {
      products.value = await fetchCatalogue()
      hasFetched = true
    } catch (err) {
      error.value = 'We could not load products right now. Please try again shortly.'
    } finally {
      isLoading.value = false
    }
  }

  return { products, isLoading, error, load }
}
