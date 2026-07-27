import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { CartLine } from '@/types/cart'
import type { Product } from '@/types/product'

const STORAGE_KEY = 'aura-rose.cart'

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as CartLine[]) : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', () => {
  const lines = ref<CartLine[]>(loadCart())

  watch(
    lines,
    (value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true },
  )

  const itemCount = computed(() =>
    lines.value.reduce((sum, line) => sum + line.quantity, 0),
  )

  const subtotal = computed(() =>
    lines.value.reduce((sum, line) => {
      const discounted = line.product.price * (1 - line.product.discountPercentage / 100)
      return sum + discounted * line.quantity
    }, 0),
  )

  function addToCart(product: Product, quantity = 1) {
    const existing = lines.value.find((line) => line.product.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      lines.value.push({ product, quantity })
    }
  }

  function removeFromCart(productId: number) {
    lines.value = lines.value.filter((line) => line.product.id !== productId)
  }

  function setQuantity(productId: number, quantity: number) {
    const existing = lines.value.find((line) => line.product.id === productId)
    if (!existing) return
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    existing.quantity = quantity
  }

  function clearCart() {
    lines.value = []
  }

  return { lines, itemCount, subtotal, addToCart, removeFromCart, setQuantity, clearCart }
})
