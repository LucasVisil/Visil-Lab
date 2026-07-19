<script setup lang="ts">
import type { CourseDetail } from '../types'

const props = defineProps<{
  open: boolean
  course: CourseDetail | null
  currentLessonId?: number
}>()
const emit = defineEmits<{ (e: 'close'): void }>()

function iconFor(status: string) {
  if (status === 'completed') return 'check'
  if (status === 'locked') return 'lock'
  return 'dot'
}
</script>

<template>
  <Transition name="fade">
    <div v-if="open" class="fixed inset-0 z-40 bg-black/50" @click="emit('close')" />
  </Transition>

  <Transition name="slide">
    <aside
      v-if="open"
      class="fixed inset-y-0 left-0 z-50 flex w-[85vw] max-w-[320px] flex-col border-r border-border bg-surface shadow-2xl"
    >
      <div class="flex items-center justify-between border-b border-border px-4 py-4">
        <h2 class="truncate text-sm font-semibold text-text">{{ course?.title ?? 'Curso' }}</h2>
        <button
          type="button"
          aria-label="Fechar menu"
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-text-muted hover:bg-surface-alt"
          @click="emit('close')"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round" />
          </svg>
        </button>
      </div>

      <div v-if="course" class="px-4 py-3">
        <div class="mb-1 flex items-center justify-between text-xs text-text-muted">
          <span>Progresso</span>
          <span>{{ course.progressPercent }}%</span>
        </div>
        <div class="h-1.5 w-full overflow-hidden rounded-full bg-surface-alt">
          <div
            class="h-full rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan transition-all duration-500"
            :style="{ width: course.progressPercent + '%' }"
          />
        </div>
      </div>

      <nav class="flex-1 overflow-y-auto px-2 pb-6">
        <div v-for="module in course?.modules" :key="module.id" class="mb-2">
          <p class="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-text-muted">
            {{ module.title }}
          </p>
          <ul>
            <li v-for="lesson in module.lessons" :key="lesson.id">
              <component
                :is="lesson.status === 'locked' ? 'span' : 'router-link'"
                :to="lesson.status !== 'locked' ? { name: 'lesson', params: { courseId: course!.id, lessonId: lesson.id } } : undefined"
                class="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors"
                :class="[
                  lesson.id === currentLessonId ? 'bg-brand-blue/10 text-brand-cyan font-medium' : 'text-text',
                  lesson.status === 'locked' ? 'cursor-not-allowed text-text-muted opacity-60' : 'hover:bg-surface-alt cursor-pointer',
                ]"
                @click="lesson.status !== 'locked' && emit('close')"
              >
                <svg
                  v-if="iconFor(lesson.status) === 'check'"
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
                <svg
                  v-else-if="iconFor(lesson.status) === 'lock'"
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
                <span v-else class="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-silver" />
                <span class="truncate">{{ lesson.title }}</span>
              </component>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.25s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}
</style>
