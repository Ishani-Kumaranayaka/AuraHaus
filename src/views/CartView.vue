<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import AppIcon from '@/components/ui/AppIcon.vue'

const cart = useCartStore()
const { lines, subtotal } = storeToRefs(cart)

const shipping = computed(() => (subtotal.value > 50 || subtotal.value === 0 ? 0 : 4.99))
const total = computed(() => subtotal.value + shipping.value)

function lineTotal(price: number, discountPercentage: number, quantity: number) {
  return price * (1 - discountPercentage / 100) * quantity
}
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
    <h1 class="font-display text-2xl font-semibold sm:text-3xl">Your Cart</h1>

    <div v-if="lines.length === 0" class="mt-10 rounded-2xl border border-rose-100 bg-white py-16 text-center">
      <p class="text-ink/60">Your cart is empty.</p>
      <RouterLink to="/" class="mt-3 inline-block rounded-full bg-rose-700 px-6 py-2 text-sm font-semibold text-white hover:bg-rose-600">
        Continue Shopping
      </RouterLink>
    </div>

    <div v-else class="mt-6 grid gap-8 lg:grid-cols-3">
      <div class="space-y-4 lg:col-span-2">
        <div
          v-for="line in lines"
          :key="line.product.id"
          class="flex gap-4 rounded-2xl border border-rose-100 bg-white p-4"
        >
          <RouterLink :to="`/product/${line.product.id}`" class="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-rose-50">
            <img :src="line.product.thumbnail" :alt="line.product.title" class="h-full w-full object-cover" />
          </RouterLink>

          <div class="flex flex-1 flex-col">
            <div class="flex items-start justify-between gap-2">
              <RouterLink :to="`/product/${line.product.id}`" class="text-sm font-medium text-ink hover:text-rose-700">
                {{ line.product.title }}
              </RouterLink>
              <button
                class="grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink/40 hover:bg-rose-50 hover:text-rose-700"
                aria-label="Remove item"
                @click="cart.removeFromCart(line.product.id)"
              >
                <AppIcon name="trash" :size="15" />
              </button>
            </div>

            <div class="mt-auto flex items-center justify-between pt-2">
              <div class="flex items-center rounded-full border border-rose-200">
                <button
                  class="grid h-8 w-8 place-items-center text-rose-700"
                  @click="cart.setQuantity(line.product.id, line.quantity - 1)"
                >
                  <AppIcon name="minus" :size="14" />
                </button>
                <span class="w-7 text-center text-sm font-semibold">{{ line.quantity }}</span>
                <button
                  class="grid h-8 w-8 place-items-center text-rose-700"
                  @click="cart.setQuantity(line.product.id, line.quantity + 1)"
                >
                  <AppIcon name="plus" :size="14" />
                </button>
              </div>
              <span class="font-semibold text-rose-700">
                ${{ lineTotal(line.product.price, line.product.discountPercentage, line.quantity).toFixed(2) }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <aside class="h-fit rounded-2xl border border-rose-100 bg-white p-5">
        <h2 class="font-display text-lg font-semibold">Order Summary</h2>
        <dl class="mt-4 space-y-2 text-sm">
          <div class="flex justify-between text-ink/70">
            <dt>Subtotal</dt>
            <dd>${{ subtotal.toFixed(2) }}</dd>
          </div>
          <div class="flex justify-between text-ink/70">
            <dt>Shipping</dt>
            <dd>{{ shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}` }}</dd>
          </div>
          <div class="flex justify-between border-t border-rose-100 pt-2 text-base font-semibold text-ink">
            <dt>Total</dt>
            <dd>${{ total.toFixed(2) }}</dd>
          </div>
        </dl>
        <button class="mt-5 w-full rounded-full bg-rose-700 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600">
          Proceed to Checkout
        </button>
        <button
          class="mt-2 w-full rounded-full border border-rose-200 py-2.5 text-sm font-medium text-ink/60 transition hover:bg-rose-50"
          @click="cart.clearCart"
        >
          Clear Cart
        </button>
      </aside>
    </div>
  </div>
</template>
