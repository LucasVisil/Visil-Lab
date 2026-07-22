<script setup lang="ts">
import { ref } from 'vue'
import { api } from '../../lib/api'
import type { AdminQuestion } from '../../types'

const props = defineProps<{ lessonId: number; questions: AdminQuestion[] }>()
const emit = defineEmits<{ (e: 'changed'): void }>()

interface Draft {
  promptText: string
  options: string[]
  correctOption: number
}

const editingId = ref<number | null>(null)
const draft = ref<Draft>({ promptText: '', options: ['', ''], correctOption: 0 })
const creating = ref(false)
const saving = ref(false)
const error = ref('')

const inputClass =
  'w-full rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan'

function parseOptions(question: AdminQuestion): string[] {
  try {
    const parsed = JSON.parse(question.optionsJson)
    return Array.isArray(parsed) ? parsed.map(String) : ['', '']
  } catch {
    return ['', '']
  }
}

function startCreate() {
  editingId.value = null
  creating.value = true
  error.value = ''
  draft.value = { promptText: '', options: ['', ''], correctOption: 0 }
}

function startEdit(question: AdminQuestion) {
  creating.value = false
  editingId.value = question.id
  error.value = ''
  draft.value = {
    promptText: question.promptText,
    options: parseOptions(question),
    correctOption: question.correctOption,
  }
}

function cancel() {
  creating.value = false
  editingId.value = null
  error.value = ''
}

function addOption() {
  draft.value.options.push('')
}

function removeOption(index: number) {
  if (draft.value.options.length <= 2) return
  draft.value.options.splice(index, 1)
  // A resposta certa acompanha o deslocamento das opções restantes.
  if (draft.value.correctOption === index) draft.value.correctOption = 0
  else if (draft.value.correctOption > index) draft.value.correctOption -= 1
}

async function save() {
  const options = draft.value.options.map((o) => o.trim()).filter(Boolean)
  if (!draft.value.promptText.trim()) {
    error.value = 'Escreva o enunciado da pergunta.'
    return
  }
  if (options.length < 2) {
    error.value = 'A pergunta precisa de pelo menos duas opções preenchidas.'
    return
  }
  if (draft.value.correctOption >= options.length) {
    error.value = 'Escolha qual das opções preenchidas é a correta.'
    return
  }

  saving.value = true
  error.value = ''
  try {
    const payload = {
      promptText: draft.value.promptText,
      options,
      correctOption: draft.value.correctOption,
    }
    if (editingId.value) await api.put(`/admin/questions/${editingId.value}`, payload)
    else await api.post('/admin/questions', { lessonId: props.lessonId, ...payload })
    cancel()
    emit('changed')
  } catch {
    error.value = 'Não foi possível salvar a pergunta.'
  } finally {
    saving.value = false
  }
}

async function remove(id: number) {
  await api.delete(`/admin/questions/${id}`)
  if (editingId.value === id) cancel()
  emit('changed')
}
</script>

<template>
  <div class="space-y-3">
    <div v-if="questions.length === 0" class="text-sm text-text-muted">Nenhuma pergunta nesta aula.</div>

    <div
      v-for="question in questions"
      :key="question.id"
      class="rounded-xl border border-border bg-surface-alt/40 p-3"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-sm text-text">{{ question.promptText }}</p>
          <ul class="mt-1 space-y-0.5">
            <li
              v-for="(option, i) in parseOptions(question)"
              :key="i"
              class="text-xs"
              :class="i === question.correctOption ? 'font-medium text-emerald-400' : 'text-text-muted'"
            >
              {{ i === question.correctOption ? '✓' : '·' }} {{ option }}
            </li>
          </ul>
        </div>
        <div class="flex shrink-0 gap-2">
          <button type="button" class="text-xs text-brand-cyan hover:underline" @click="startEdit(question)">
            editar
          </button>
          <button type="button" class="text-xs text-red-400 hover:underline" @click="remove(question.id)">
            remover
          </button>
        </div>
      </div>
    </div>

    <div v-if="creating || editingId" class="rounded-xl border border-brand-cyan/50 bg-surface-alt/60 p-3">
      <p class="mb-2 text-xs font-medium text-brand-cyan">
        {{ editingId ? 'Editando pergunta' : 'Nova pergunta' }}
      </p>

      <input v-model="draft.promptText" placeholder="Enunciado da pergunta" :class="[inputClass, 'mb-2']" />

      <p class="mb-1 text-xs text-text-muted">Marque a opção correta:</p>
      <div v-for="(_, i) in draft.options" :key="i" class="mb-2 flex items-center gap-2">
        <input
          type="radio"
          class="accent-brand-cyan"
          :aria-label="`Marcar opção ${i + 1} como correta`"
          :checked="draft.correctOption === i"
          @change="draft.correctOption = i"
        />
        <input v-model="draft.options[i]" :placeholder="`Opção ${i + 1}`" :class="inputClass" />
        <button
          type="button"
          class="shrink-0 text-xs text-red-400 hover:underline disabled:opacity-30"
          :disabled="draft.options.length <= 2"
          @click="removeOption(i)"
        >
          remover
        </button>
      </div>

      <button type="button" class="text-xs text-brand-cyan hover:underline" @click="addOption">
        + adicionar opção
      </button>

      <p v-if="error" class="mt-2 text-xs text-red-400">{{ error }}</p>

      <div class="mt-3 flex gap-2">
        <button
          type="button"
          :disabled="saving"
          class="rounded-lg bg-brand-blue px-4 py-1.5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
          @click="save"
        >
          {{ saving ? 'Salvando...' : 'Salvar pergunta' }}
        </button>
        <button type="button" class="px-2 text-sm text-text-muted hover:text-text" @click="cancel">Cancelar</button>
      </div>
    </div>

    <button v-else type="button" class="text-sm text-brand-cyan hover:underline" @click="startCreate">
      + adicionar pergunta
    </button>
  </div>
</template>
