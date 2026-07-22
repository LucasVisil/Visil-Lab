<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '../lib/api'
import AppHeader from '../components/AppHeader.vue'
import { useAuthStore } from '../stores/auth'
import { useProgressStore } from '../stores/progress'
import type { CourseDetail } from '../types'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const progress = useProgressStore()

const course = ref<CourseDetail | null>(null)
const loading = ref(true)

const courseId = computed(() => Number(route.params.id))

async function load() {
  loading.value = true
  const { data } = await api.get<CourseDetail>(`/courses/${courseId.value}`)
  course.value = auth.token ? data : progress.applyLocalProgress(data)
  loading.value = false
}

onMounted(load)

const nextLessonId = computed(() => {
  if (!course.value) return null
  for (const module of course.value.modules) {
    for (const lesson of module.lessons) {
      if (lesson.status !== 'completed') return lesson.id
    }
  }
  return course.value.modules.at(-1)?.lessons.at(-1)?.id ?? null
})

function goToLesson(lessonId: number) {
  router.push({ name: 'lesson', params: { courseId: courseId.value, lessonId } })
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <main v-if="course" class="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      <header class="mb-6">
        <h1 class="text-xl font-semibold text-text sm:text-3xl">{{ course.title }}</h1>
        <p class="mt-2 max-w-2xl text-sm text-text-muted sm:text-base">{{ course.description }}</p>
      </header>

      <div class="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div class="order-2 space-y-8 lg:order-1">
          <section v-if="course.objectives.length">
            <h2 class="mb-3 text-base font-semibold text-text sm:text-lg">O que você vai aprender</h2>
            <ul class="space-y-2">
              <li v-for="(obj, i) in course.objectives" :key="i" class="flex gap-2.5 text-sm text-text sm:text-base">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="mt-0.5 shrink-0 text-brand-cyan">
                  <path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>{{ obj }}</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 class="mb-3 text-base font-semibold text-text sm:text-lg">Conteúdo do curso</h2>
            <div class="space-y-3">
              <div v-for="module in course.modules" :key="module.id" class="rounded-xl border border-border bg-surface">
                <div class="flex items-center justify-between px-4 py-3">
                  <h3 class="font-medium text-text">{{ module.title }}</h3>
                  <span class="text-xs text-text-muted">{{ module.lessons.length }} aulas</span>
                </div>
                <ul class="divide-y divide-border border-t border-border">
                  <li v-for="lesson in module.lessons" :key="lesson.id">
                    <component
                      :is="lesson.status === 'locked' ? 'div' : 'button'"
                      type="button"
                      class="flex w-full items-center justify-between px-4 py-3 text-left text-sm transition-colors"
                      :class="lesson.status === 'locked' ? 'text-text-muted' : 'text-text hover:bg-surface-alt cursor-pointer'"
                      @click="lesson.status !== 'locked' && goToLesson(lesson.id)"
                    >
                      <span class="flex items-center gap-2.5">
                        <svg
                          v-if="lesson.status === 'completed'"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.5"
                          class="shrink-0 text-brand-cyan"
                        >
                          <path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                        {{ lesson.title }}
                      </span>
                      <svg
                        v-if="lesson.status === 'locked'"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        class="shrink-0"
                      >
                        <rect x="5" y="11" width="14" height="9" rx="2" />
                        <path d="M8 11V7a4 4 0 118 0v4" />
                      </svg>
                    </component>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <aside class="order-1 h-fit rounded-2xl border border-border bg-surface p-5 shadow-lg lg:sticky lg:top-20 lg:order-2">
          <div class="mb-4 flex aspect-video items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-blue to-brand-cyan">
            <img v-if="course.coverUrl" :src="course.coverUrl" alt="" class="h-full w-full object-cover" />
          </div>

          <div class="mb-1 flex items-center justify-between text-xs text-text-muted">
            <span>Progresso</span>
            <span>{{ course.progressPercent }}%</span>
          </div>
          <div class="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
            <div
              class="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan transition-all duration-500"
              :style="{ width: course.progressPercent + '%' }"
            />
          </div>

          <button
            type="button"
            :disabled="!nextLessonId"
            class="w-full rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan py-2.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            @click="nextLessonId && goToLesson(nextLessonId)"
          >
            {{ course.progressPercent > 0 ? 'Retomar curso' : 'Iniciar curso' }}
          </button>
        </aside>
      </div>
    </main>

    <p v-else-if="loading" class="p-8 text-center text-text-muted">Carregando...</p>
  </div>
</template>
