import { apiClient } from './client'
import type { AuthUser, LoginCredentials } from '@/types/auth'

export async function login(credentials: LoginCredentials): Promise<AuthUser> {
  const response = await apiClient.post<AuthUser>('/auth/login', {
    username: credentials.username,
    password: credentials.password,
    expiresInMins: 60,
  })
  return response.data
}
