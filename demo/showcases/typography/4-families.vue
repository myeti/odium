<script lang="ts">
export const meta = {
  title: 'Families',
  description:
    'Three faces with a job each: Geist for text, Space Grotesk for titles and key figures, Geist Mono for code and instrument labels. Odium UI loads no font file: the app loads them, or system fallbacks apply. On any text: the .display, .mono and .label modifiers.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const values = useTokens(['font-base', 'font-display', 'font-mono'])
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem>
      <template #label>
        <code>font-base</code>
      </template>
      <div class="stack small">
        <p class="text">The quick brown fox jumps over the lazy dog — 0123456789</p>
        <p class="text muted small">{{ values['font-base'] }}</p>
      </div>
    </DescriptionItem>
    <DescriptionItem>
      <template #label>
        <code>font-display</code>
      </template>
      <div class="stack small">
        <p class="text display xlarge strong">Revenue €184,210 — 0123456789</p>
        <p class="text muted small">{{ values['font-display'] }}</p>
      </div>
    </DescriptionItem>
    <DescriptionItem>
      <template #label>
        <code>font-mono</code>
      </template>
      <div class="stack small">
        <!-- An instrument label, then code. -->
        <p class="text label">Active customers</p>
        <p class="text mono">const total = orders.reduce(sum, 0)</p>
        <p class="text muted small">{{ values['font-mono'] }}</p>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
