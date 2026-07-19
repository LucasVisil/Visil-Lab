<script setup lang="ts">
import type { TheoryBlock } from '../types'

defineProps<{ blocks: TheoryBlock[] }>()
</script>

<template>
  <div class="space-y-4">
    <template v-for="(block, i) in blocks" :key="i">
      <p v-if="block.type === 'text'" class="leading-relaxed text-text">
        {{ block.content }}
      </p>

      <div v-else-if="block.type === 'card'" class="rounded-xl border border-border bg-surface-alt p-4 sm:p-5">
        <h3 class="mb-2 font-semibold text-brand-cyan">{{ block.title }}</h3>
        <p class="leading-relaxed text-text">{{ block.content }}</p>
      </div>

      <div v-else-if="block.type === 'steps'" class="rounded-xl border border-border bg-surface-alt p-4 sm:p-5">
        <h3 v-if="block.title" class="mb-3 font-semibold text-brand-cyan">{{ block.title }}</h3>
        <ol class="space-y-2.5">
          <li v-for="(step, si) in block.steps" :key="si" class="flex gap-3">
            <span
              class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-blue text-xs font-semibold text-white"
            >
              {{ si + 1 }}
            </span>
            <span class="pt-0.5 text-text">{{ step }}</span>
          </li>
        </ol>
      </div>
    </template>
  </div>
</template>
