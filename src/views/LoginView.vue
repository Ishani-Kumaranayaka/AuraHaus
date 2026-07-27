<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const username = ref('')
const password = ref('')

async function submit() {
  const ok = await auth.login({ username: username.value, password: password.value })
  if (ok) router.push('/')
}

function fillDemo() {
  username.value = 'emilys'
  password.value = 'emilyspass'
}
</script>

<template>
  <div class="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
    <div class="w-full rounded-2xl border border-rose-100 bg-white p-8 shadow-sm">
      <h1 class="text-center font-display text-2xl font-semibold text-ink">Login</h1>
      <p class="mt-1 text-center text-xs text-ink/50">Sign in to your Aura Rose account</p>

      <form class="mt-6 space-y-4" @submit.prevent="submit">
        <div>
          <label for="username" class="mb-1 block text-xs font-medium text-ink/60">Username</label>
          <input
            id="username"
            v-model="username"
            type="text"
            required
            placeholder="Enter your username"
            class="w-full rounded-lg border border-rose-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </div>
        <div>
          <label for="password" class="mb-1 block text-xs font-medium text-ink/60">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            placeholder="Enter your password"
            class="w-full rounded-lg border border-rose-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-rose-300"
          />
        </div>

        <p v-if="auth.error" class="text-sm text-rose-600">{{ auth.error }}</p>

        <div class="flex gap-3 pt-2">
          <button
            type="submit"
            :disabled="auth.isLoading"
            class="flex-1 rounded-full bg-rose-700 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-600 disabled:opacity-60"
          >
            {{ auth.isLoading ? 'Signing in...' : 'Login' }}
          </button>
          <RouterLink
            to="/"
            class="flex-1 rounded-full border border-rose-200 py-2.5 text-center text-sm font-medium text-ink/60 transition hover:bg-rose-50"
          >
            Close
          </RouterLink>
        </div>
      </form>

      <button class="mt-4 w-full text-center text-xs text-rose-600 hover:underline" @click="fillDemo">
        Use demo account (emilys / emilyspass)
      </button>
    </div>
  </div>
</template>
