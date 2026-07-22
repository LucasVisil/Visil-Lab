<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '../lib/api'
import AppHeader from '../components/AppHeader.vue'
import { useAuthStore } from '../stores/auth'
import type { CourseSummary } from '../types'

const auth = useAuthStore()
const courses = ref<CourseSummary[]>([])
const loading = ref(true)

onMounted(async () => {
  const { data } = await api.get<CourseSummary[]>('/courses')
  courses.value = data
  loading.value = false
})
</script>

<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <main class="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <h1 class="mb-6 text-xl font-semibold text-text sm:text-2xl">
        {{ auth.token ? 'Meus cursos' : 'Cursos disponíveis' }}
      </h1>

      <p v-if="loading" class="text-text-muted">Carregando...</p>
      <p v-else-if="courses.length === 0" class="text-text-muted">Nenhum curso disponível ainda.</p>

      <div v-else class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <router-link
          v-for="course in courses"
          :key="course.id"
          :to="{ name: 'course', params: { id: course.id } }"
          class="group overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg"
        >
          <div class="flex h-28 items-center justify-center bg-gradient-to-br from-brand-blue to-brand-cyan">
            <img v-if="course.coverUrl" :src="course.coverUrl" alt="" class="h-full w-full object-cover" />
          </div>
          <div class="p-4">
            <h2 class="mb-1 font-semibold text-text group-hover:text-brand-cyan">{{ course.title }}</h2>
            <p class="mb-2 line-clamp-2 text-sm text-text-muted">{{ course.description }}</p>
            <p class="text-xs text-text-muted">{{ course.moduleCount }} módulos · {{ course.lessonCount }} aulas</p>
          </div>
        </router-link>
      </div>
    </main>
  </div>
</template>
