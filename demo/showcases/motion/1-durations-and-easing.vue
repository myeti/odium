<script lang="ts">
export const meta = {
  title: 'Durations and easing',
  description:
    'Short and functional: fast for hover and color changes, base for opening and sliding, one easing for both. Under reduced motion, every duration becomes 0.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const tokens = [
  { name: 'duration-fast', use: 'Hover, focus, color' },
  { name: 'duration-base', use: 'Opening, closing, sliding' },
  { name: 'easing-standard', use: 'Every transition' },
]
const values = useTokens(tokens.map((token) => token.name))
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="token in tokens" :key="token.name">
      <template #label>
        <code>{{ token.name }}</code>
      </template>
      <div class="stack row">
        <span>{{ token.use }}</span>
        <span class="text muted small">{{ values[token.name] }}</span>
      </div>
    </DescriptionItem>
  </DescriptionList>
  <!-- demo -->
  <p class="text muted small">
    The durations are <code>0ms</code> under <code>prefers-reduced-motion: reduce</code>: components using them need no
    media query of their own.
  </p>
  <!-- /demo -->
</template>
