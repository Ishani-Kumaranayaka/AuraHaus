<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useCartStore } from '@/stores/cart'
import { useWishlistStore } from '@/stores/wishlist'
import { useAuthStore } from '@/stores/auth'
import AppIcon from '@/components/ui/AppIcon.vue'

const router = useRouter()
const cart = useCartStore()
const wishlist = useWishlistStore()
const auth = useAuthStore()
const { itemCount } = storeToRefs(cart)
const { count: wishlistCount } = storeToRefs(wishlist)
const { isAuthenticated, user } = storeToRefs(auth)

const query = ref('')
const mobileMenuOpen = ref(false)

function submitSearch() {
  const trimmed = query.value.trim()
  router.push({ path: '/', query: trimmed ? { q: trimmed } : {} })
  mobileMenuOpen.value = false
}

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Makeup', to: '/?category=beauty' },
  { label: 'Fragrance', to: '/?category=fragrances' },
  { label: 'Skin Care', to: '/?category=skin-care' },
]
</script>

<template>
  <header class="sticky top-0 z-40 shadow-sm">
    <!-- thin announcement strip -->
    <div class="hidden bg-rose-950 py-1.5 text-center text-xs tracking-wide text-rose-100 md:block">
      Free shipping across Sri Lanka on orders over LKR 5,000
    </div>

    <!-- main bar -->
    <div class="bg-rose-800 text-rose-50">
      <div class="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
        <button
          class="mr-1 grid place-items-center rounded-full p-1.5 text-rose-50 md:hidden"
          aria-label="Toggle menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <AppIcon :name="mobileMenuOpen ? 'close' : 'menu'" :size="22" />
        </button>

        <RouterLink to="/" class="flex shrink-0 items-center gap-2">
          <AppIcon name="leaf" :size="22" class="text-rose-200" />
          <span class="font-display text-xl font-semibold tracking-wide sm:text-2xl">Aura Rose</span>
        </RouterLink>

        <form
          class="relative mx-2 hidden max-w-xl flex-1 items-center md:flex"
          @submit.prevent="submitSearch"
        >
          <input
            v-model="query"
            type="search"
            placeholder="Search for lipstick, serum, perfume..."
            class="w-full rounded-full border-0 bg-white/95 py-2 pl-4 pr-10 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
          <button
            type="submit"
            class="absolute right-1.5 grid h-7 w-7 place-items-center rounded-full bg-rose-600 text-white transition hover:bg-rose-500"
            aria-label="Search"
          >
            <AppIcon name="search" :size="16" />
          </button>
        </form>

        <div class="ml-auto flex items-center gap-1 sm:gap-2">
          <RouterLink
            to="/?view=wishlist"
            class="relative grid h-9 w-9 place-items-center rounded-full transition hover:bg-rose-700"
            aria-label="Wishlist"
          >
            <AppIcon name="heart" :size="20" />
            <span
              v-if="wishlistCount > 0"
              class="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-semibold text-rose-950"
            >
              {{ wishlistCount }}
            </span>
          </RouterLink>

          <RouterLink
            to="/cart"
            class="relative grid h-9 w-9 place-items-center rounded-full transition hover:bg-rose-700"
            aria-label="Cart"
          >
            <AppIcon name="cart" :size="20" />
            <span
              v-if="itemCount > 0"
              class="absolute -right-0.5 -top-0.5 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-semibold text-rose-950"
            >
              {{ itemCount }}
            </span>
          </RouterLink>

          <RouterLink
            :to="isAuthenticated ? '/' : '/login'"
            class="grid h-9 w-9 place-items-center rounded-full transition hover:bg-rose-700"
            :aria-label="isAuthenticated ? user?.username : 'Login'"
          >
            <img
              v-if="isAuthenticated && user?.image"
              :src="user.image"
              :alt="user.username"
              class="h-7 w-7 rounded-full object-cover ring-2 ring-rose-200"
            />
            <AppIcon v-else name="user" :size="20" />
          </RouterLink>
        </div>
      </div>

      <!-- mobile search -->
      <form class="px-4 pb-3 md:hidden" @submit.prevent="submitSearch">
        <div class="relative">
          <input
            v-model="query"
            type="search"
            placeholder="Search products..."
            class="w-full rounded-full border-0 bg-white/95 py-2 pl-4 pr-10 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
          <button
            type="submit"
            class="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-rose-600 text-white"
            aria-label="Search"
          >
            <AppIcon name="search" :size="16" />
          </button>
        </div>
      </form>
    </div>

    <!-- category links -->
    <nav class="hidden border-b border-rose-100 bg-white md:block">
      <ul class="mx-auto flex max-w-7xl gap-6 px-6 text-sm font-medium text-ink/70">
        <li v-for="link in navLinks" :key="link.label">
          <RouterLink :to="link.to" class="inline-block py-3 transition hover:text-rose-700">
            {{ link.label }}
          </RouterLink>
        </li>
      </ul>
    </nav>

    <!-- mobile menu -->
    <Transition name="fade">
      <nav v-if="mobileMenuOpen" class="border-b border-rose-100 bg-white md:hidden">
        <ul class="flex flex-col px-4 py-2 text-sm font-medium text-ink/80">
          <li v-for="link in navLinks" :key="link.label">
            <RouterLink :to="link.to" class="block py-2.5" @click="mobileMenuOpen = false">
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>
