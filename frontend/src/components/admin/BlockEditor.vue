<script setup lang="ts">
import type { TheoryBlock } from '../../types'

const blocks = defineModel<TheoryBlock[]>({ required: true })

const inputClass =
  'w-full rounded-lg border border-border bg-surface-alt px-3 py-2 text-sm text-text outline-none focus:border-brand-cyan'

function addBlock(type: TheoryBlock['type']) {
  if (type === 'text') blocks.value = [...blocks.value, { type: 'text', content: '' }]
  else if (type === 'card') blocks.value = [...blocks.value, { type: 'card', title: '', content: '' }]
  else blocks.value = [...blocks.value, { type: 'steps', title: '', steps: [''] }]
}

function removeBlock(index: number) {
  blocks.value = blocks.value.filter((_, i) => i !== index)
}

function move(index: number, delta: number) {
  const target = index + delta
  if (target < 0 || target >= blocks.value.length) return
  const copy = [...blocks.value]
  const [item] = copy.splice(index, 1)
  copy.splice(target, 0, item)
  blocks.value = copy
}

function addStep(block: TheoryBlock) {
  if (block.type === 'steps') block.steps.push('')
}

function removeStep(block: TheoryBlock, stepIndex: number) {
  if (block.type === 'steps') block.steps.splice(stepIndex, 1)
}
</script>

<template>
  <div class="space-y-3">
    <p v-if="blocks.length === 0" class="text-sm text-text-muted">
      Nenhum bloco de conteúdo. Adicione um abaixo.
    </p>

    <div v-for="(block, i) in blocks" :key="i" class="rounded-xl border border-border bg-surface-alt/40 p-3">
      <div class="mb-2 flex items-center gap-2">
        <span class="rounded bg-brand-blue/15 px-2 py-0.5 text-xs font-medium text-brand-cyan">
          {{ block.type === 'text' ? 'Parágrafo' : block.type === 'card' ? 'Destaque' : 'Passo a passo' }}
        </span>
        <div class="ml-auto flex items-center gap-1">
          <button
            type="button"
            aria-label="Mover bloco para cima"
            :disabled="i === 0"
            class="rounded px-1.5 py-0.5 text-xs text-text-muted hover:bg-surface hover:text-text disabled:opacity-30"
            @click="move(i, -1)"
          >
            ↑
          </button>
          <button
            type="button"
            aria-label="Mover bloco para baixo"
            :disabled="i === blocks.length - 1"
            class="rounded px-1.5 py-0.5 text-xs text-text-muted hover:bg-surface hover:text-text disabled:opacity-30"
            @click="move(i, 1)"
          >
            ↓
          </button>
          <button
            type="button"
            class="rounded px-1.5 py-0.5 text-xs text-red-400 hover:bg-surface hover:underline"
            @click="removeBlock(i)"
          >
            remover
          </button>
        </div>
      </div>

      <template v-if="block.type === 'text'">
        <textarea v-model="block.content" rows="4" placeholder="Texto do parágrafo" :class="inputClass" />
      </template>

      <template v-else-if="block.type === 'card'">
        <input v-model="block.title" placeholder="Título do destaque" :class="[inputClass, 'mb-2']" />
        <textarea v-model="block.content" rows="3" placeholder="Conteúdo do destaque" :class="inputClass" />
      </template>

      <template v-else>
        <input v-model="block.title" placeholder="Título (opcional)" :class="[inputClass, 'mb-2']" />
        <div v-for="(_, stepIndex) in block.steps" :key="stepIndex" class="mb-2 flex items-center gap-2">
          <span class="w-5 shrink-0 text-xs text-text-muted">{{ stepIndex + 1 }}.</span>
          <input v-model="block.steps[stepIndex]" :placeholder="`Passo ${stepIndex + 1}`" :class="inputClass" />
          <button
            type="button"
            class="shrink-0 text-xs text-red-400 hover:underline"
            @click="removeStep(block, stepIndex)"
          >
            remover
          </button>
        </div>
        <button type="button" class="text-xs text-brand-cyan hover:underline" @click="addStep(block)">
          + adicionar passo
        </button>
      </template>
    </div>

    <div class="flex flex-wrap gap-2 border-t border-border pt-3">
      <span class="text-xs text-text-muted">Adicionar bloco:</span>
      <button type="button" class="text-xs text-brand-cyan hover:underline" @click="addBlock('text')">parágrafo</button>
      <button type="button" class="text-xs text-brand-cyan hover:underline" @click="addBlock('card')">destaque</button>
      <button type="button" class="text-xs text-brand-cyan hover:underline" @click="addBlock('steps')">passo a passo</button>
    </div>
  </div>
</template>
