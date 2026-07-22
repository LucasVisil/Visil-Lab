import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { CourseDetail, LessonStatus } from '../types'

const STORAGE_KEY = 'visil_progress'

function read(): number[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'number') : []
  } catch {
    return []
  }
}

/**
 * Progresso de quem navega sem conta. A API devolve todas as aulas como
 * 'unlocked' para visitantes, e é aqui que a regra de desbloqueio sequencial
 * é reaplicada a partir do que este navegador já concluiu.
 */
export const useProgressStore = defineStore('progress', () => {
  const completedIds = ref<number[]>(read())

  function isCompleted(lessonId: number) {
    return completedIds.value.includes(lessonId)
  }

  function markCompleted(lessonId: number) {
    if (isCompleted(lessonId)) return
    completedIds.value = [...completedIds.value, lessonId]
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds.value))
  }

  function applyLocalProgress(course: CourseDetail): CourseDetail {
    const ordered = course.modules.flatMap((m) => m.lessons)

    let unlockedReached = false
    const statusById = new Map<number, LessonStatus>()
    for (const lesson of ordered) {
      if (isCompleted(lesson.id)) {
        statusById.set(lesson.id, 'completed')
      } else if (!unlockedReached) {
        statusById.set(lesson.id, 'unlocked')
        unlockedReached = true
      } else {
        statusById.set(lesson.id, 'locked')
      }
    }

    const doneCount = ordered.filter((lesson) => isCompleted(lesson.id)).length

    return {
      ...course,
      progressPercent: ordered.length === 0 ? 0 : Math.round((doneCount / ordered.length) * 100),
      modules: course.modules.map((module) => ({
        ...module,
        lessons: module.lessons.map((lesson) => ({
          ...lesson,
          status: statusById.get(lesson.id) ?? 'locked',
        })),
      })),
    }
  }

  function reset() {
    completedIds.value = []
    localStorage.removeItem(STORAGE_KEY)
  }

  return { completedIds, isCompleted, markCompleted, applyLocalProgress, reset }
})
