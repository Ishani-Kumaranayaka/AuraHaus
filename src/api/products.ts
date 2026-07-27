import { apiClient } from './client'
import type { Product, ProductListResponse } from '@/types/product'

/** Categories that make up the Aura Rose catalogue. */
export const STORE_CATEGORIES = ['beauty', 'fragrances', 'skin-care'] as const
export type StoreCategory = (typeof STORE_CATEGORIES)[number]

const CATEGORY_LABELS: Record<StoreCategory, string> = {
  beauty: 'Makeup',
  fragrances: 'Fragrance',
  'skin-care': 'Skin Care',
}

export function labelForCategory(slug: string): string {
  return CATEGORY_LABELS[slug as StoreCategory] ?? slug
}

/**
 * Fetches products across all Aura Rose categories and merges them into a
 * single catalogue, since DummyJSON only exposes one category per request.
 */
export async function fetchCatalogue(): Promise<Product[]> {
  const requests = STORE_CATEGORIES.map((category) =>
    apiClient.get<ProductListResponse>(`/products/category/${category}`, {
      params: { limit: 30 },
    }),
  )
  const responses = await Promise.all(requests)
  return responses.flatMap((response) => response.data.products)
}

export async function fetchProductById(id: number): Promise<Product> {
  const response = await apiClient.get<Product>(`/products/${id}`)
  return response.data
}

export async function searchProducts(query: string): Promise<Product[]> {
  const response = await apiClient.get<ProductListResponse>('/products/search', {
    params: { q: query, limit: 40 },
  })
  return response.data.products.filter((product) =>
    STORE_CATEGORIES.includes(product.category as StoreCategory),
  )
}
