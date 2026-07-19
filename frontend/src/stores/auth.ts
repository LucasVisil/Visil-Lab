import { defineStore } from 'pinia'
import { ref } from 'vue'
import { api } from '../lib/api'
import type { User } from '../types'

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('visil_token'))
  const user = ref<User | null>(JSON.parse(localStorage.getItem('visil_user') ?? 'null'))

  function persist(newToken: string, newUser: User) {
    token.value = newToken
    user.value = newUser
    localStorage.setItem('visil_token', newToken)
    localStorage.setItem('visil_user', JSON.stringify(newUser))
  }

  async function login(email: string, password: string) {
    const { data } = await api.post('/auth/login', { email, password })
    persist(data.token, data.user)
  }

  async function register(name: string, email: string, password: string) {
    const { data } = await api.post('/auth/register', { name, email, password })
    persist(data.token, data.user)
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('visil_token')
    localStorage.removeItem('visil_user')
  }

  return { token, user, login, register, logout }
})
