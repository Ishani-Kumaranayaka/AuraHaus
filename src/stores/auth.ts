import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { login as loginRequest } from '@/api/auth'
import type { AuthUser, LoginCredentials } from '@/types/auth'

const STORAGE_KEY = 'aura-rose.auth'

function loadUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(loadUser())
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const isAuthenticated = computed(() => user.value !== null)

  async function login(credentials: LoginCredentials) {
    isLoading.value = true
    error.value = null
    try {
      const result = await loginRequest(credentials)
      user.value = result
      localStorage.setItem(STORAGE_KEY, JSON.stringify(result))
      return true
    } catch (err) {
      error.value = 'Invalid username or password. Please try again.'
      return false
    } finally {
      isLoading.value = false
    }
  }

  function logout() {
    user.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  return { user, isLoading, error, isAuthenticated, login, logout }
})
