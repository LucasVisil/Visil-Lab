<script setup lang="ts">
import { useAuthStore } from '../stores/auth'
import { useThemeStore } from '../stores/theme'
import logo from '../assets/logo.png'
import { useRouter } from 'vue-router'

defineProps<{ showMenuButton?: boolean }>()
const emit = defineEmits<{ (e: 'toggle-drawer'): void }>()

const auth = useAuthStore()
const theme = useThemeStore()
const router = useRouter()

function handleLogout() {
  auth.logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <header
    class="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-surface/90 px-3 backdrop-blur sm:h-16 sm:px-6"
  >
    <button
      v-if="showMenuButton"
      type="button"
      aria-label="Abrir menu de navegação"
      class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-text transition-colors hover:bg-surface-alt"
      @click="emit('toggle-drawer')"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 6h18M3 12h18M3 18h18" stroke-linecap="round" />
      </svg>
    </button>

    <router-link to="/" class="flex min-w-0 items-center gap-2">
      <img :src="logo" alt="Visil" class="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
      <span class="truncate text-sm font-semibold tracking-wide text-text sm:text-base">Visil Cursos</span>
    </router-link>

    <div class="ml-auto flex items-center gap-1.5 sm:gap-3">
      <router-link
        v-if="auth.user?.role === 'admin'"
        to="/admin"
        class="hidden rounded-lg px-3 py-1.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-alt hover:text-text sm:inline-block"
      >
        Painel Admin
      </router-link>

      <button
        type="button"
        aria-label="Alternar tema claro/escuro"
        class="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-alt hover:text-text"
        @click="theme.toggle()"
      >
        <svg v-if="theme.isDark" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="4" />
          <path
            stroke-linecap="round"
            d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
          />
        </svg>
        <svg v-else width="19" height="19" viewBox="0 0 24 24" fill="currentColor">
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      </button>

      <button
        v-if="auth.token"
        type="button"
        aria-label="Sair"
        class="flex h-9 w-9 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-surface-alt hover:text-text"
        @click="handleLogout"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"
          />
        </svg>
      </button>

      <router-link
        v-else
        to="/login"
        class="rounded-lg px-3 py-1.5 text-sm font-medium text-text-muted transition-colors hover:bg-surface-alt hover:text-text"
      >
        Entrar
      </router-link>
    </div>
  </header>
</template>
