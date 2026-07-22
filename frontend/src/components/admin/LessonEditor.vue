<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { api } from '../../lib/api'
import { resolveVideoSource } from '../../lib/video'
import BlockEditor from './BlockEditor.vue'
import QuestionsEditor from './QuestionsEditor.vue'
import type { AdminLesson, TheoryBlock } from '../../types'

const props = defineProps<{ lesson: AdminLesson }>()
const emit = defineEmits<{ (e: 'changed'): void; (e: 'deleted'): void }>()

type Tab = 'conteudo' | 'imagem' | 'video' | 'perguntas'
const tab = ref<Tab>('conteudo')

const title = ref('')
const orderIndex = ref(0)
const blocks = ref<TheoryBlock[]>([])
const videoUrl = ref('')
const imageUrl = ref('')

const savingLesson = ref(false)
const savingVideo = ref(false)
const savingImage = ref(false)
const uploading = ref(false)
const feedback = ref('')
const error = ref('')

const inputClass =
  'w-full rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan'

// Mesma resolução usada pelo player, para a pré-visualização não mentir.
const videoPreview = computed(() => resolveVideoSource(videoUrl.value))

// O conteúdo é gravado como JSON de blocos; aulas antigas em texto puro
// entram como um único parágrafo em vez de quebrar o editor.
function parseBlocks(raw: string): TheoryBlock[] {
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as TheoryBlock[]) : [{ type: 'text', content: raw }]
  } catch {
    return raw ? [{ type: 'text', content: raw }] : []
  }
}

watch(
  () => props.lesson,
  (lesson) => {
    title.value = lesson.title
    orderIndex.value = lesson.orderIndex
    blocks.value = parseBlocks(lesson.textContent)
    videoUrl.value = lesson.videoUrl ?? ''
    imageUrl.value = lesson.imageUrl ?? ''
    feedback.value = ''
    error.value = ''
  },
  { immediate: true, deep: false },
)

function flash(message: string) {
  feedback.value = message
  error.value = ''
  setTimeout(() => {
    if (feedback.value === message) feedback.value = ''
  }, 2500)
}

async function saveLesson() {
  if (!title.value.trim()) {
    error.value = 'O título da aula não pode ficar vazio.'
    return
  }
  savingLesson.value = true
  try {
    await api.put(`/admin/lessons/${props.lesson.id}`, {
      title: title.value,
      orderIndex: orderIndex.value,
      textContent: JSON.stringify(blocks.value),
    })
    flash('Aula salva.')
    emit('changed')
  } catch {
    error.value = 'Não foi possível salvar a aula.'
  } finally {
    savingLesson.value = false
  }
}

async function saveVideo(clear = false) {
  savingVideo.value = true
  try {
    await api.post(`/admin/lessons/${props.lesson.id}/video`, {
      videoUrl: clear ? null : videoUrl.value,
    })
    if (clear) videoUrl.value = ''
    flash(clear ? 'Vídeo removido.' : 'Vídeo salvo.')
    emit('changed')
  } catch {
    error.value = 'Não foi possível salvar o vídeo.'
  } finally {
    savingVideo.value = false
  }
}

async function saveImage(clear = false) {
  savingImage.value = true
  try {
    await api.post(`/admin/lessons/${props.lesson.id}/image`, {
      imageUrl: clear ? null : imageUrl.value,
    })
    if (clear) imageUrl.value = ''
    flash(clear ? 'Imagem removida.' : 'Imagem salva.')
    emit('changed')
  } catch {
    error.value = 'Não foi possível salvar a imagem.'
  } finally {
    savingImage.value = false
  }
}

async function uploadImage(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  uploading.value = true
  error.value = ''
  try {
    const form = new FormData()
    form.append('file', file)
    const { data } = await api.post<AdminLesson>(
      `/admin/lessons/${props.lesson.id}/image/upload`,
      form,
    )
    imageUrl.value = data.imageUrl ?? ''
    flash('Imagem enviada.')
    emit('changed')
  } catch (err: unknown) {
    const response = (err as { response?: { data?: { error?: string } } }).response
    error.value = response?.data?.error ?? 'Falha ao enviar a imagem.'
  } finally {
    uploading.value = false
    input.value = ''
  }
}

const confirmingDelete = ref(false)

async function removeLesson() {
  await api.delete(`/admin/lessons/${props.lesson.id}`)
  confirmingDelete.value = false
  emit('deleted')
}
</script>

<template>
  <div class="rounded-xl border border-brand-cyan/40 bg-surface p-4">
    <div class="mb-3 flex flex-wrap gap-1 border-b border-border pb-2">
      <button
        v-for="option in (['conteudo', 'imagem', 'video', 'perguntas'] as Tab[])"
        :key="option"
        type="button"
        class="rounded-lg px-3 py-1.5 text-sm transition-colors"
        :class="tab === option ? 'bg-brand-blue/15 font-medium text-brand-cyan' : 'text-text-muted hover:bg-surface-alt'"
        @click="tab = option"
      >
        {{
          option === 'conteudo'
            ? 'Conteúdo'
            : option === 'imagem'
              ? 'Imagem'
              : option === 'video'
                ? 'Vídeo'
                : `Perguntas (${lesson.questions.length})`
        }}
      </button>

      <button
        type="button"
        class="ml-auto rounded-lg px-3 py-1.5 text-sm text-red-400 transition-colors hover:bg-red-500/10"
        @click="confirmingDelete = true"
      >
        Excluir aula
      </button>
    </div>

    <div v-if="confirmingDelete" class="mb-3 rounded-lg bg-red-500/10 px-3 py-2">
      <p class="mb-2 text-xs text-red-400">
        Excluir “{{ lesson.title }}” apaga o conteúdo e as {{ lesson.questions.length }} pergunta(s) desta aula.
      </p>
      <div class="flex gap-2">
        <button
          type="button"
          class="rounded-lg bg-red-500/90 px-3 py-1 text-xs font-medium text-white hover:opacity-90"
          @click="removeLesson"
        >
          Excluir
        </button>
        <button
          type="button"
          class="px-2 text-xs text-text-muted hover:text-text"
          @click="confirmingDelete = false"
        >
          Cancelar
        </button>
      </div>
    </div>

    <!-- Conteúdo -->
    <div v-if="tab === 'conteudo'" class="space-y-3">
      <div class="flex flex-col gap-2 sm:flex-row">
        <input v-model="title" placeholder="Título da aula" :class="inputClass" />
        <input
          v-model.number="orderIndex"
          type="number"
          aria-label="Ordem da aula"
          class="w-24 shrink-0 rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan"
        />
      </div>

      <BlockEditor v-model="blocks" />

      <button
        type="button"
        :disabled="savingLesson"
        class="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
        @click="saveLesson"
      >
        {{ savingLesson ? 'Salvando...' : 'Salvar aula' }}
      </button>
    </div>

    <!-- Imagem -->
    <div v-else-if="tab === 'imagem'" class="space-y-3">
      <div>
        <label class="mb-1 block text-xs text-text-muted">Enviar do computador (PNG, JPG, WEBP, GIF ou SVG, até 5 MB)</label>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
          :disabled="uploading"
          class="block w-full text-sm text-text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-brand-blue file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:opacity-90"
          @change="uploadImage"
        />
        <p v-if="uploading" class="mt-1 text-xs text-brand-cyan">Enviando...</p>
      </div>

      <div class="border-t border-border pt-3">
        <label class="mb-1 block text-xs text-text-muted">Ou usar um caminho/URL</label>
        <div class="flex flex-col gap-2 sm:flex-row">
          <input v-model="imageUrl" placeholder="/images/lessons/f1-m01.svg ou https://..." :class="inputClass" />
          <button
            type="button"
            :disabled="savingImage"
            class="shrink-0 rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
            @click="saveImage(false)"
          >
            Salvar
          </button>
          <button
            type="button"
            :disabled="savingImage || !imageUrl"
            class="shrink-0 rounded-lg border border-border px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 disabled:opacity-40"
            @click="saveImage(true)"
          >
            Remover
          </button>
        </div>
      </div>

      <div v-if="imageUrl" class="max-w-xs overflow-hidden rounded-lg border border-border">
        <img :src="imageUrl" alt="Pré-visualização da imagem da aula" class="h-auto w-full object-cover" />
      </div>
    </div>

    <!-- Vídeo -->
    <div v-else-if="tab === 'video'" class="space-y-3">
      <label class="block text-xs text-text-muted">
        Link do YouTube (youtube.com/watch, youtu.be ou Shorts) ou URL de um arquivo MP4
      </label>
      <div class="flex flex-col gap-2 sm:flex-row">
        <input v-model="videoUrl" placeholder="https://..." :class="inputClass" />
        <button
          type="button"
          :disabled="savingVideo"
          class="shrink-0 rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
          @click="saveVideo(false)"
        >
          Salvar
        </button>
        <button
          type="button"
          :disabled="savingVideo || !videoUrl"
          class="shrink-0 rounded-lg border border-border px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 disabled:opacity-40"
          @click="saveVideo(true)"
        >
          Remover
        </button>
      </div>
      <div v-if="videoPreview" class="space-y-1">
        <p class="text-xs text-text-muted">
          {{ videoPreview.kind === 'youtube' ? 'Reconhecido como vídeo do YouTube.' : 'Tratado como arquivo de vídeo direto.' }}
        </p>
        <div class="aspect-video max-w-md overflow-hidden rounded-lg bg-black">
          <iframe
            v-if="videoPreview.kind === 'youtube'"
            :src="videoPreview.src"
            title="Pré-visualização do vídeo"
            class="h-full w-full border-0"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          />
          <video v-else :src="videoPreview.src" controls class="h-full w-full" />
        </div>
      </div>
    </div>

    <!-- Perguntas -->
    <QuestionsEditor
      v-else
      :lesson-id="lesson.id"
      :questions="lesson.questions"
      @changed="emit('changed')"
    />

    <p v-if="feedback" class="mt-3 text-sm text-emerald-400">{{ feedback }}</p>
    <p v-if="error" class="mt-3 text-sm text-red-400">{{ error }}</p>
  </div>
</template>
