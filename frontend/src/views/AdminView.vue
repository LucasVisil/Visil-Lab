<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '../lib/api'
import AppHeader from '../components/AppHeader.vue'
import type { AdminCourse, AdminModuleWithLessons } from '../types'

const courses = ref<AdminCourse[]>([])
const selectedCourseId = ref<number | null>(null)
const tree = ref<AdminModuleWithLessons[]>([])

const newCourse = ref({ title: '', description: '' })
const newModule = ref({ title: '', orderIndex: 0 })
const newLesson = ref({ moduleId: null as number | null, title: '', textContent: '', orderIndex: 0 })

const videoLessonId = ref<number | null>(null)
const videoUrl = ref('')
const videoSaving = ref(false)
const videoSaved = ref(false)

const imageLessonId = ref<number | null>(null)
const imageUrl = ref('')
const imageSaving = ref(false)
const imageSaved = ref(false)

const questionLessonId = ref<number | null>(null)
const questionForm = ref({ promptText: '', options: ['', ''], correctOption: 0 })

async function loadCourses() {
  const { data } = await api.get<AdminCourse[]>('/admin/courses')
  courses.value = data
}

async function loadTree() {
  if (!selectedCourseId.value) return
  const { data } = await api.get<AdminModuleWithLessons[]>(`/admin/courses/${selectedCourseId.value}/tree`)
  tree.value = data
}

onMounted(loadCourses)

async function selectCourse(id: number) {
  selectedCourseId.value = id
  videoLessonId.value = null
  imageLessonId.value = null
  questionLessonId.value = null
  await loadTree()
}

async function createCourse() {
  if (!newCourse.value.title.trim()) return
  await api.post('/admin/courses', newCourse.value)
  newCourse.value = { title: '', description: '' }
  await loadCourses()
}

async function createModule() {
  if (!newModule.value.title.trim() || !selectedCourseId.value) return
  await api.post('/admin/modules', { ...newModule.value, courseId: selectedCourseId.value })
  newModule.value = { title: '', orderIndex: 0 }
  await loadTree()
}

async function createLesson() {
  if (!newLesson.value.title.trim() || !newLesson.value.moduleId) return
  await api.post('/admin/lessons', {
    moduleId: newLesson.value.moduleId,
    title: newLesson.value.title,
    orderIndex: newLesson.value.orderIndex,
    textContent: JSON.stringify([{ type: 'text', content: newLesson.value.textContent }]),
  })
  newLesson.value = { moduleId: newLesson.value.moduleId, title: '', textContent: '', orderIndex: 0 }
  await loadTree()
}

function pickLessonForVideo(lessonId: number, currentUrl: string | null) {
  videoLessonId.value = lessonId
  videoUrl.value = currentUrl ?? ''
  videoSaved.value = false
}

async function saveVideo() {
  if (!videoLessonId.value || !videoUrl.value.trim()) return
  videoSaving.value = true
  try {
    await api.post(`/admin/lessons/${videoLessonId.value}/video`, { videoUrl: videoUrl.value })
    videoSaved.value = true
    await loadTree()
  } finally {
    videoSaving.value = false
  }
}

function pickLessonForImage(lessonId: number, currentUrl: string | null) {
  imageLessonId.value = lessonId
  imageUrl.value = currentUrl ?? ''
  imageSaved.value = false
}

async function saveImage() {
  if (!imageLessonId.value || !imageUrl.value.trim()) return
  imageSaving.value = true
  try {
    await api.post(`/admin/lessons/${imageLessonId.value}/image`, { imageUrl: imageUrl.value })
    imageSaved.value = true
    await loadTree()
  } finally {
    imageSaving.value = false
  }
}

function pickLessonForQuestion(lessonId: number) {
  questionLessonId.value = lessonId
  questionForm.value = { promptText: '', options: ['', ''], correctOption: 0 }
}

function addOption() {
  questionForm.value.options.push('')
}

async function createQuestion() {
  if (!questionLessonId.value || !questionForm.value.promptText.trim()) return
  const options = questionForm.value.options.map((o) => o.trim()).filter(Boolean)
  if (options.length < 2) return
  await api.post('/admin/questions', {
    lessonId: questionLessonId.value,
    promptText: questionForm.value.promptText,
    options,
    correctOption: questionForm.value.correctOption,
  })
  questionForm.value = { promptText: '', options: ['', ''], correctOption: 0 }
  await loadTree()
}

async function deleteQuestion(id: number) {
  await api.delete(`/admin/questions/${id}`)
  await loadTree()
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <AppHeader />

    <main class="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6">
      <h1 class="text-xl font-semibold text-text sm:text-2xl">Painel Administrativo</h1>

      <!-- Courses -->
      <section class="rounded-2xl border border-border bg-surface p-5">
        <h2 class="mb-4 font-semibold text-text">Cursos</h2>

        <div class="mb-4 flex flex-wrap gap-2">
          <button
            v-for="c in courses"
            :key="c.id"
            type="button"
            class="rounded-lg border px-3 py-1.5 text-sm transition-colors"
            :class="
              selectedCourseId === c.id
                ? 'border-brand-cyan bg-brand-blue/10 text-text'
                : 'border-border text-text-muted hover:bg-surface-alt'
            "
            @click="selectCourse(c.id)"
          >
            {{ c.title }}
          </button>
        </div>

        <form class="flex flex-col gap-2 sm:flex-row" @submit.prevent="createCourse">
          <input
            v-model="newCourse.title"
            placeholder="Título do novo curso"
            class="flex-1 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
          />
          <input
            v-model="newCourse.description"
            placeholder="Descrição"
            class="flex-1 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
          />
          <button type="submit" class="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90">
            Criar curso
          </button>
        </form>
      </section>

      <template v-if="selectedCourseId">
        <!-- Modules & Lessons -->
        <section class="rounded-2xl border border-border bg-surface p-5">
          <h2 class="mb-4 font-semibold text-text">Módulos e Aulas</h2>

          <div class="mb-5 space-y-3">
            <div v-for="module in tree" :key="module.id" class="rounded-xl border border-border p-3">
              <p class="mb-2 text-sm font-medium text-text">{{ module.title }}</p>
              <ul class="space-y-1 pl-3 text-sm text-text-muted">
                <li v-for="lesson in module.lessons" :key="lesson.id" class="flex flex-wrap items-center gap-2">
                  <span class="text-text">{{ lesson.title }}</span>
                  <span v-if="lesson.videoUrl" class="text-xs text-brand-cyan">vídeo associado</span>
                  <span v-if="lesson.imageUrl" class="text-xs text-brand-cyan">imagem associada</span>
                  <span class="text-xs">· {{ lesson.questions.length }} pergunta(s)</span>
                  <button type="button" class="text-xs text-brand-cyan hover:underline" @click="pickLessonForVideo(lesson.id, lesson.videoUrl)">
                    associar vídeo
                  </button>
                  <button type="button" class="text-xs text-brand-cyan hover:underline" @click="pickLessonForImage(lesson.id, lesson.imageUrl)">
                    alterar imagem
                  </button>
                  <button type="button" class="text-xs text-brand-cyan hover:underline" @click="pickLessonForQuestion(lesson.id)">
                    add pergunta
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <form class="mb-3 flex flex-col gap-2 sm:flex-row" @submit.prevent="createModule">
            <input
              v-model="newModule.title"
              placeholder="Título do módulo"
              class="flex-1 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
            />
            <input
              v-model.number="newModule.orderIndex"
              type="number"
              placeholder="Ordem"
              class="w-24 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
            />
            <button type="submit" class="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90">
              Criar módulo
            </button>
          </form>

          <form class="flex flex-col gap-2" @submit.prevent="createLesson">
            <div class="flex flex-col gap-2 sm:flex-row">
              <select
                v-model.number="newLesson.moduleId"
                class="rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
              >
                <option :value="null" disabled>Selecione o módulo</option>
                <option v-for="module in tree" :key="module.id" :value="module.id">{{ module.title }}</option>
              </select>
              <input
                v-model="newLesson.title"
                placeholder="Título da aula"
                class="flex-1 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
              />
              <input
                v-model.number="newLesson.orderIndex"
                type="number"
                placeholder="Ordem"
                class="w-24 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
              />
            </div>
            <textarea
              v-model="newLesson.textContent"
              rows="3"
              placeholder="Conteúdo teórico (texto)"
              class="rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
            />
            <button type="submit" class="self-start rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90">
              Criar aula
            </button>
          </form>
        </section>

        <!-- Media association -->
        <section v-if="videoLessonId" class="rounded-2xl border border-border bg-surface p-5">
          <h2 class="mb-4 font-semibold text-text">Associar vídeo</h2>
          <div class="flex flex-col gap-2 sm:flex-row">
            <input
              v-model="videoUrl"
              placeholder="URL do vídeo (MP4 hospedado externamente)"
              class="flex-1 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
            />
            <button
              type="button"
              :disabled="videoSaving"
              class="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
              @click="saveVideo"
            >
              {{ videoSaving ? 'Salvando...' : 'Salvar' }}
            </button>
          </div>
          <p v-if="videoSaved" class="mt-2 text-sm text-emerald-400">Vídeo associado com sucesso.</p>
        </section>

        <!-- Image association -->
        <section v-if="imageLessonId" class="rounded-2xl border border-border bg-surface p-5">
          <h2 class="mb-4 font-semibold text-text">Alterar imagem da aula</h2>
          <div class="flex flex-col gap-2 sm:flex-row">
            <input
              v-model="imageUrl"
              placeholder="URL da imagem (ex.: /images/lessons/f1-m01.svg ou https://...)"
              class="flex-1 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
            />
            <button
              type="button"
              :disabled="imageSaving"
              class="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
              @click="saveImage"
            >
              {{ imageSaving ? 'Salvando...' : 'Salvar' }}
            </button>
          </div>
          <div v-if="imageUrl.trim()" class="mt-3 max-w-xs overflow-hidden rounded-lg border border-border">
            <img :src="imageUrl" alt="Pré-visualização" class="h-auto w-full object-cover" />
          </div>
          <p v-if="imageSaved" class="mt-2 text-sm text-emerald-400">Imagem associada com sucesso.</p>
        </section>

        <!-- Questions -->
        <section v-if="questionLessonId" class="rounded-2xl border border-border bg-surface p-5">
          <h2 class="mb-4 font-semibold text-text">Nova pergunta</h2>

          <div class="space-y-3">
            <input
              v-model="questionForm.promptText"
              placeholder="Enunciado da pergunta"
              class="w-full rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
            />
            <div v-for="(_, i) in questionForm.options" :key="i" class="flex items-center gap-2">
              <input type="radio" :checked="questionForm.correctOption === i" @change="questionForm.correctOption = i" />
              <input
                v-model="questionForm.options[i]"
                :placeholder="`Opção ${i + 1}`"
                class="flex-1 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
              />
            </div>
            <button type="button" class="text-sm text-brand-cyan hover:underline" @click="addOption">+ adicionar opção</button>
            <div>
              <button type="button" class="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90" @click="createQuestion">
                Salvar pergunta
              </button>
            </div>
          </div>

          <div class="mt-5 space-y-2 border-t border-border pt-4">
            <div
              v-for="q in tree.flatMap((m) => m.lessons).find((l) => l.id === questionLessonId)?.questions ?? []"
              :key="q.id"
              class="flex items-center justify-between text-sm text-text"
            >
              <span>{{ q.promptText }}</span>
              <button type="button" class="text-xs text-red-400 hover:underline" @click="deleteQuestion(q.id)">remover</button>
            </div>
          </div>
        </section>
      </template>
    </main>
  </div>
</template>
