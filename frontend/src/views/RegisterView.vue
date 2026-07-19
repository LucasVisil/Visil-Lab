<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import logo from '../assets/logo.png'

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const auth = useAuthStore()
const router = useRouter()

async function handleSubmit() {
  error.value = ''
  loading.value = true
  try {
    await auth.register(name.value, email.value, password.value)
    router.push({ name: 'courses' })
  } catch (e: any) {
    error.value = e.response?.data?.error ?? 'Não foi possível criar a conta. Tente novamente.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-background px-4 py-10">
    <div class="w-full max-w-sm">
      <div class="mb-8 flex flex-col items-center gap-3">
        <img :src="logo" alt="Visil" class="h-16 w-16" />
        <h1 class="text-lg font-semibold text-text">Visil Cursos</h1>
      </div>

      <form class="space-y-4 rounded-2xl border border-border bg-surface p-6 shadow-xl" @submit.prevent="handleSubmit">
        <h2 class="text-center text-base font-semibold text-text">Criar sua conta</h2>

        <div>
          <label for="name" class="mb-1.5 block text-sm text-text-muted">Nome</label>
          <input
            id="name"
            v-model="name"
            type="text"
            required
            autocomplete="name"
            class="w-full rounded-lg border border-border bg-surface-alt px-3 py-2.5 text-text outline-none focus:border-brand-cyan"
          />
        </div>

        <div>
          <label for="email" class="mb-1.5 block text-sm text-text-muted">E-mail</label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            autocomplete="email"
            class="w-full rounded-lg border border-border bg-surface-alt px-3 py-2.5 text-text outline-none focus:border-brand-cyan"
          />
        </div>

        <div>
          <label for="password" class="mb-1.5 block text-sm text-text-muted">Senha</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            minlength="6"
            autocomplete="new-password"
            class="w-full rounded-lg border border-border bg-surface-alt px-3 py-2.5 text-text outline-none focus:border-brand-cyan"
          />
        </div>

        <p v-if="error" class="text-sm text-red-400">{{ error }}</p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan py-2.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {{ loading ? 'Criando...' : 'Criar conta' }}
        </button>

        <p class="text-center text-sm text-text-muted">
          Já tem conta?
          <router-link to="/login" class="font-medium text-brand-cyan hover:underline">Entrar</router-link>
        </p>
      </form>
    </div>
  </div>
</template>
