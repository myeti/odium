<script lang="ts">
export const meta = {
  title: 'Families',
  description:
    'Three faces with a job each: Geist for text, Space Grotesk for titles and key figures, Geist Mono for code and instrument labels. Odium loads no font file: the app loads them, or system fallbacks apply.',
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
        <!-- A token sample. -->
        <p
          class="text strong"
          :style="{
            fontFamily: 'var(--od-font-display)',
            fontSize: 'var(--od-font-size-xl)',
            letterSpacing: 'var(--od-letter-spacing-tight)',
          }"
        >
          Revenue €184,210 — 0123456789
        </p>
        <p class="text muted small">{{ values['font-display'] }}</p>
      </div>
    </DescriptionItem>
    <DescriptionItem>
      <template #label>
        <code>font-mono</code>
      </template>
      <div class="stack small">
        <!-- A token sample: an instrument label, then code. -->
        <p
          class="text muted xsmall"
          :style="{
            fontFamily: 'var(--od-font-mono)',
            letterSpacing: 'var(--od-letter-spacing-label)',
            textTransform: 'uppercase',
          }"
        >
          Active customers
        </p>
        <p class="text" :style="{ fontFamily: 'var(--od-font-mono)' }">const total = orders.reduce(sum, 0)</p>
        <p class="text muted small">{{ values['font-mono'] }}</p>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
