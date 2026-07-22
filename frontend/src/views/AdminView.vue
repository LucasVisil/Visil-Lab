<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { api } from '../lib/api'
import AppHeader from '../components/AppHeader.vue'
import LessonEditor from '../components/admin/LessonEditor.vue'
import type { AdminCourse, AdminModuleWithLessons } from '../types'

const courses = ref<AdminCourse[]>([])
const selectedCourseId = ref<number | null>(null)
const tree = ref<AdminModuleWithLessons[]>([])
const loadingTree = ref(false)

const expandedLessonId = ref<number | null>(null)
const confirming = ref<string | null>(null)

const editingCourseId = ref<number | null>(null)
const courseDraft = ref({ title: '', description: '', coverUrl: '', objectives: '' })

const editingModuleId = ref<number | null>(null)
const moduleDraft = ref({ title: '', orderIndex: 0 })

const newCourse = ref({ title: '', description: '' })
const newModule = ref({ title: '', orderIndex: 0 })
const newLesson = ref<Record<number, { title: string; orderIndex: number }>>({})

const inputClass =
  'w-full rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan'

const selectedCourse = computed(() => courses.value.find((c) => c.id === selectedCourseId.value) ?? null)

async function loadCourses() {
  const { data } = await api.get<AdminCourse[]>('/admin/courses')
  courses.value = data
}

async function loadTree() {
  if (!selectedCourseId.value) {
    tree.value = []
    return
  }
  loadingTree.value = true
  try {
    const { data } = await api.get<AdminModuleWithLessons[]>(`/admin/courses/${selectedCourseId.value}/tree`)
    tree.value = data
  } finally {
    loadingTree.value = false
  }
}

onMounted(loadCourses)

async function selectCourse(id: number) {
  selectedCourseId.value = selectedCourseId.value === id ? null : id
  expandedLessonId.value = null
  editingModuleId.value = null
  await loadTree()
}

/* ---------------- Cursos ---------------- */

function startEditCourse(course: AdminCourse) {
  editingCourseId.value = course.id
  let objectives: string[] = []
  try {
    const parsed = JSON.parse(course.objectives ?? '[]')
    if (Array.isArray(parsed)) objectives = parsed.map(String)
  } catch {
    objectives = []
  }
  courseDraft.value = {
    title: course.title,
    description: course.description,
    coverUrl: course.coverUrl ?? '',
    objectives: objectives.join('\n'),
  }
}

async function saveCourse() {
  if (!editingCourseId.value || !courseDraft.value.title.trim()) return
  await api.put(`/admin/courses/${editingCourseId.value}`, {
    title: courseDraft.value.title,
    description: courseDraft.value.description,
    coverUrl: courseDraft.value.coverUrl,
    objectives: courseDraft.value.objectives
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean),
  })
  editingCourseId.value = null
  await loadCourses()
}

async function createCourse() {
  if (!newCourse.value.title.trim()) return
  await api.post('/admin/courses', newCourse.value)
  newCourse.value = { title: '', description: '' }
  await loadCourses()
}

async function deleteCourse(id: number) {
  await api.delete(`/admin/courses/${id}`)
  confirming.value = null
  if (selectedCourseId.value === id) {
    selectedCourseId.value = null
    tree.value = []
  }
  await loadCourses()
}

/* ---------------- Módulos ---------------- */

function startEditModule(module: AdminModuleWithLessons) {
  editingModuleId.value = module.id
  moduleDraft.value = { title: module.title, orderIndex: module.orderIndex }
}

async function saveModule() {
  if (!editingModuleId.value || !moduleDraft.value.title.trim()) return
  await api.put(`/admin/modules/${editingModuleId.value}`, moduleDraft.value)
  editingModuleId.value = null
  await loadTree()
}

async function createModule() {
  if (!newModule.value.title.trim() || !selectedCourseId.value) return
  await api.post('/admin/modules', { ...newModule.value, courseId: selectedCourseId.value })
  newModule.value = { title: '', orderIndex: tree.value.length }
  await loadTree()
}

async function deleteModule(id: number) {
  await api.delete(`/admin/modules/${id}`)
  confirming.value = null
  await loadTree()
}

/* ---------------- Aulas ---------------- */

function draftFor(moduleId: number) {
  if (!newLesson.value[moduleId]) newLesson.value[moduleId] = { title: '', orderIndex: 0 }
  return newLesson.value[moduleId]
}

async function createLesson(module: AdminModuleWithLessons) {
  const draft = draftFor(module.id)
  if (!draft.title.trim()) return
  await api.post('/admin/lessons', {
    moduleId: module.id,
    title: draft.title,
    orderIndex: draft.orderIndex || module.lessons.length,
    textContent: JSON.stringify([]),
  })
  newLesson.value[module.id] = { title: '', orderIndex: 0 }
  await loadTree()
}

function toggleLesson(id: number) {
  expandedLessonId.value = expandedLessonId.value === id ? null : id
}

async function onLessonDeleted() {
  expandedLessonId.value = null
  await loadTree()
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <main class="mx-auto max-w-4xl space-y-6 px-4 py-8 sm:px-6">
      <h1 class="text-xl font-semibold text-text sm:text-2xl">Painel Administrativo</h1>

      <!-- Cursos -->
      <section class="rounded-2xl border border-border bg-surface p-5">
        <h2 class="mb-4 font-semibold text-text">Cursos</h2>

        <div class="mb-4 space-y-2">
          <div v-for="course in courses" :key="course.id" class="rounded-xl border border-border">
            <div
              class="flex flex-wrap items-center gap-2 px-3 py-2.5"
              :class="selectedCourseId === course.id ? 'bg-brand-blue/10' : ''"
            >
              <button
                type="button"
                class="min-w-0 flex-1 text-left text-sm font-medium text-text hover:text-brand-cyan"
                @click="selectCourse(course.id)"
              >
                {{ selectedCourseId === course.id ? '▾' : '▸' }} {{ course.title }}
              </button>
              <button type="button" class="text-xs text-brand-cyan hover:underline" @click="startEditCourse(course)">
                editar
              </button>
              <button
                type="button"
                class="text-xs text-red-400 hover:underline"
                @click="confirming = `course:${course.id}`"
              >
                excluir
              </button>
            </div>

            <div v-if="confirming === `course:${course.id}`" class="border-t border-border px-3 py-2.5">
              <p class="mb-2 text-xs text-red-400">
                Excluir “{{ course.title }}” apaga todos os módulos, aulas, perguntas e o progresso dos alunos. Não tem
                como desfazer.
              </p>
              <div class="flex gap-2">
                <button
                  type="button"
                  class="rounded-lg bg-red-500/90 px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
                  @click="deleteCourse(course.id)"
                >
                  Excluir definitivamente
                </button>
                <button type="button" class="px-2 text-xs text-text-muted hover:text-text" @click="confirming = null">
                  Cancelar
                </button>
              </div>
            </div>

            <div v-if="editingCourseId === course.id" class="space-y-2 border-t border-border px-3 py-3">
              <input v-model="courseDraft.title" placeholder="Título" :class="inputClass" />
              <textarea v-model="courseDraft.description" rows="2" placeholder="Descrição" :class="inputClass" />
              <input v-model="courseDraft.coverUrl" placeholder="Capa (/images/covers/...)" :class="inputClass" />
              <textarea
                v-model="courseDraft.objectives"
                rows="4"
                placeholder="O que você vai aprender — um item por linha"
                :class="inputClass"
              />
              <div class="flex gap-2">
                <button
                  type="button"
                  class="rounded-lg bg-brand-blue px-4 py-1.5 text-sm font-medium text-white hover:opacity-90"
                  @click="saveCourse"
                >
                  Salvar curso
                </button>
                <button
                  type="button"
                  class="px-2 text-sm text-text-muted hover:text-text"
                  @click="editingCourseId = null"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>

        <form class="flex flex-col gap-2 border-t border-border pt-4 sm:flex-row" @submit.prevent="createCourse">
          <input v-model="newCourse.title" placeholder="Título do novo curso" :class="inputClass" />
          <input v-model="newCourse.description" placeholder="Descrição" :class="inputClass" />
          <button
            type="submit"
            class="shrink-0 rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            Criar curso
          </button>
        </form>
      </section>

      <!-- Módulos e aulas -->
      <section v-if="selectedCourse" class="rounded-2xl border border-border bg-surface p-5">
        <h2 class="mb-4 font-semibold text-text">Módulos e aulas — {{ selectedCourse.title }}</h2>

        <p v-if="loadingTree" class="text-sm text-text-muted">Carregando...</p>
        <p v-else-if="tree.length === 0" class="text-sm text-text-muted">
          Este curso ainda não tem módulos. Crie o primeiro abaixo.
        </p>

        <div class="space-y-4">
          <div v-for="module in tree" :key="module.id" class="rounded-xl border border-border p-3">
            <div class="mb-2 flex flex-wrap items-center gap-2">
              <span class="min-w-0 flex-1 text-sm font-medium text-text">
                {{ module.orderIndex }}. {{ module.title }}
              </span>
              <button type="button" class="text-xs text-brand-cyan hover:underline" @click="startEditModule(module)">
                editar
              </button>
              <button
                type="button"
                class="text-xs text-red-400 hover:underline"
                @click="confirming = `module:${module.id}`"
              >
                excluir
              </button>
            </div>

            <div v-if="confirming === `module:${module.id}`" class="mb-2 rounded-lg bg-red-500/10 px-3 py-2">
              <p class="mb-2 text-xs text-red-400">
                Excluir este módulo apaga suas {{ module.lessons.length }} aula(s) e as perguntas delas.
              </p>
              <div class="flex gap-2">
                <button
                  type="button"
                  class="rounded-lg bg-red-500/90 px-3 py-1 text-xs font-medium text-white hover:opacity-90"
                  @click="deleteModule(module.id)"
                >
                  Excluir
                </button>
                <button type="button" class="px-2 text-xs text-text-muted hover:text-text" @click="confirming = null">
                  Cancelar
                </button>
              </div>
            </div>

            <div v-if="editingModuleId === module.id" class="mb-3 flex flex-col gap-2 sm:flex-row">
              <input v-model="moduleDraft.title" placeholder="Título do módulo" :class="inputClass" />
              <input
                v-model.number="moduleDraft.orderIndex"
                type="number"
                aria-label="Ordem do módulo"
                class="w-24 shrink-0 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
              />
              <button
                type="button"
                class="shrink-0 rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90"
                @click="saveModule"
              >
                Salvar
              </button>
              <button
                type="button"
                class="px-2 text-sm text-text-muted hover:text-text"
                @click="editingModuleId = null"
              >
                Cancelar
              </button>
            </div>

            <ul class="space-y-2">
              <li v-for="lesson in module.lessons" :key="lesson.id">
                <button
                  type="button"
                  class="flex w-full flex-wrap items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm transition-colors hover:bg-surface-alt"
                  :class="expandedLessonId === lesson.id ? 'bg-surface-alt' : ''"
                  @click="toggleLesson(lesson.id)"
                >
                  <span class="text-text-muted">{{ expandedLessonId === lesson.id ? '▾' : '▸' }}</span>
                  <span class="min-w-0 flex-1 text-text">{{ lesson.orderIndex }}. {{ lesson.title }}</span>
                  <span v-if="lesson.imageUrl" class="text-xs text-brand-cyan">imagem</span>
                  <span v-if="lesson.videoUrl" class="text-xs text-brand-cyan">vídeo</span>
                  <span class="text-xs text-text-muted">{{ lesson.questions.length }} pergunta(s)</span>
                </button>

                <div v-if="expandedLessonId === lesson.id" class="mt-2">
                  <LessonEditor :lesson="lesson" @changed="loadTree" @deleted="onLessonDeleted" />
                </div>
              </li>
            </ul>

            <form
              class="mt-3 flex flex-col gap-2 border-t border-border pt-3 sm:flex-row"
              @submit.prevent="createLesson(module)"
            >
              <input v-model="draftFor(module.id).title" placeholder="Título da nova aula" :class="inputClass" />
              <input
                v-model.number="draftFor(module.id).orderIndex"
                type="number"
                aria-label="Ordem da nova aula"
                class="w-24 shrink-0 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
              />
              <button
                type="submit"
                class="shrink-0 rounded-lg border border-brand-cyan/50 px-4 py-2 text-sm font-medium text-brand-cyan hover:bg-brand-blue/10"
              >
                Adicionar aula
              </button>
            </form>
          </div>
        </div>

        <form class="mt-4 flex flex-col gap-2 border-t border-border pt-4 sm:flex-row" @submit.prevent="createModule">
          <input v-model="newModule.title" placeholder="Título do novo módulo" :class="inputClass" />
          <input
            v-model.number="newModule.orderIndex"
            type="number"
            aria-label="Ordem do novo módulo"
            class="w-24 shrink-0 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
          />
          <button
            type="submit"
            class="shrink-0 rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90"
          >
            Criar módulo
          </button>
        </form>
      </section>
    </main>
  </div>
</template>
