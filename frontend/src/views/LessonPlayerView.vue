<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { api } from '../lib/api'
import AppHeader from '../components/AppHeader.vue'
import NavigationDrawer from '../components/NavigationDrawer.vue'
import TheoryBlock from '../components/TheoryBlock.vue'
import { resolveVideoSource } from '../lib/video'
import { useAuthStore } from '../stores/auth'
import { useProgressStore } from '../stores/progress'
import type { AnswerResult, CourseDetail, LessonDetail, TheoryBlock as TheoryBlockT } from '../types'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const progress = useProgressStore()

const courseId = computed(() => Number(route.params.courseId))
const lessonId = computed(() => Number(route.params.lessonId))

const course = ref<CourseDetail | null>(null)
const lesson = ref<LessonDetail | null>(null)
const drawerOpen = ref(false)
const loading = ref(true)
const selectedAnswers = ref<Record<number, number>>({})
const results = ref<AnswerResult[] | null>(null)
const submitting = ref(false)

const blocks = computed<TheoryBlockT[]>(() => {
  if (!lesson.value) return []
  try {
    return JSON.parse(lesson.value.textContent)
  } catch {
    return [{ type: 'text', content: lesson.value.textContent }]
  }
})

const video = computed(() => resolveVideoSource(lesson.value?.videoUrl))

const isCompleted = computed(() => lesson.value?.completed || results.value?.every((r) => r.correct))
const canSubmit = computed(() => {
  if (!lesson.value) return false
  return lesson.value.questions.every((q) => selectedAnswers.value[q.id] !== undefined)
})

async function loadCourse() {
  const { data } = await api.get<CourseDetail>(`/courses/${courseId.value}`)
  course.value = auth.token ? data : progress.applyLocalProgress(data)
}

async function loadLesson() {
  loading.value = true
  selectedAnswers.value = {}
  results.value = null
  try {
    const { data } = await api.get<LessonDetail>(`/lessons/${lessonId.value}`)
    lesson.value = auth.token ? data : { ...data, completed: progress.isCompleted(data.id) }
  } finally {
    loading.value = false
  }
}

watch(
  courseId,
  () => {
    loadCourse()
  },
  { immediate: true },
)

watch(
  lessonId,
  () => {
    loadLesson()
  },
  { immediate: true },
)

async function handleSubmit() {
  if (!lesson.value) return
  submitting.value = true
  try {
    const answers = Object.entries(selectedAnswers.value).map(([questionId, selectedOption]) => ({
      questionId: Number(questionId),
      selectedOption,
    }))
    const { data } = await api.post(`/lessons/${lesson.value.id}/complete`, { answers })
    results.value = data.results
    if (data.completed) {
      lesson.value.completed = true
      if (!auth.token) progress.markCompleted(lesson.value.id)
      await loadCourse()
    }
  } finally {
    submitting.value = false
  }
}

function goPrev() {
  if (lesson.value?.prevLessonId) {
    router.push({ name: 'lesson', params: { courseId: courseId.value, lessonId: lesson.value.prevLessonId } })
  }
}

function goNext() {
  if (lesson.value?.nextLessonId && isCompleted.value) {
    router.push({ name: 'lesson', params: { courseId: courseId.value, lessonId: lesson.value.nextLessonId } })
  }
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-background">
    <AppHeader :show-menu-button="true" @toggle-drawer="drawerOpen = true" />
    <NavigationDrawer :open="drawerOpen" :course="course" :current-lesson-id="lessonId" @close="drawerOpen = false" />

    <main class="mx-auto w-full max-w-2xl flex-1 px-4 pb-28 pt-6 sm:px-6 sm:pt-10">
      <p v-if="loading" class="text-center text-text-muted">Carregando...</p>

      <template v-else-if="lesson">
        <h1 class="mb-5 text-xl font-semibold text-text sm:text-2xl">{{ lesson.title }}</h1>

        <div v-if="video" class="mb-6 aspect-video overflow-hidden rounded-xl bg-black">
          <iframe
            v-if="video.kind === 'youtube'"
            :src="video.src"
            :title="lesson.title"
            class="h-full w-full border-0"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          />
          <video v-else :src="video.src" controls class="h-full w-full" />
        </div>

        <div v-else-if="lesson.imageUrl" class="mb-6 overflow-hidden rounded-xl border border-border">
          <img :src="lesson.imageUrl" :alt="lesson.title" class="h-auto w-full object-cover" />
        </div>

        <TheoryBlock :blocks="blocks" />

        <section v-if="lesson.questions.length" class="mt-8 space-y-5 border-t border-border pt-6">
          <h2 class="text-base font-semibold text-text">Exercícios de fixação</h2>

          <div v-for="question in lesson.questions" :key="question.id" class="rounded-xl border border-border bg-surface p-4">
            <p class="mb-3 font-medium text-text">{{ question.promptText }}</p>
            <div class="space-y-2">
              <label
                v-for="(option, i) in question.options"
                :key="i"
                class="flex cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2 text-sm transition-colors"
                :class="[
                  selectedAnswers[question.id] === i
                    ? 'border-brand-cyan bg-brand-blue/10 text-text'
                    : 'border-border text-text hover:bg-surface-alt',
                ]"
              >
                <input
                  type="radio"
                  :name="`question-${question.id}`"
                  class="accent-brand-cyan"
                  :checked="selectedAnswers[question.id] === i"
                  @change="selectedAnswers[question.id] = i"
                />
                {{ option }}
              </label>
            </div>
            <p
              v-if="results"
              class="mt-2 text-sm font-medium"
              :class="results.find((r) => r.questionId === question.id)?.correct ? 'text-emerald-400' : 'text-red-400'"
            >
              {{ results.find((r) => r.questionId === question.id)?.correct ? 'Resposta correta!' : 'Resposta incorreta, tente novamente.' }}
            </p>
          </div>

          <button
            type="button"
            :disabled="!canSubmit || submitting || isCompleted"
            class="rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-2.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            @click="handleSubmit"
          >
            {{ isCompleted ? 'Concluído' : submitting ? 'Enviando...' : 'Enviar Resposta' }}
          </button>
        </section>

        <section v-else class="mt-8 border-t border-border pt-6">
          <button
            type="button"
            :disabled="submitting || isCompleted"
            class="rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan px-5 py-2.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            @click="handleSubmit"
          >
            {{ isCompleted ? 'Concluído' : submitting ? 'Confirmando...' : 'Confirmar leitura' }}
          </button>
        </section>
      </template>
    </main>

    <nav
      v-if="lesson"
      class="fixed inset-x-0 bottom-0 z-20 flex justify-center border-t border-border bg-surface/95 backdrop-blur"
    >
      <div class="flex w-full max-w-2xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          type="button"
          :disabled="!lesson.prevLessonId"
          class="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-text transition-colors hover:bg-surface-alt disabled:opacity-40"
          @click="goPrev"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 18l-6-6 6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          Anterior
        </button>

        <button
          type="button"
          :disabled="!lesson.nextLessonId || !isCompleted"
          class="flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:from-surface-alt disabled:to-surface-alt disabled:text-text-muted disabled:opacity-100"
        @click="goNext"
        >
          Próximo
          <svg
            v-if="!isCompleted && lesson.nextLessonId"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V7a4 4 0 118 0v4" />
          </svg>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 18l6-6-6-6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    </nav>
  </div>
</template>
