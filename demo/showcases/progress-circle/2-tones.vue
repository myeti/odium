<script lang="ts">
export const meta = {
  title: 'Tones',
  description: 'The accent by default; success, warn or danger when the value means it.',
}
</script>

<script setup lang="ts">
import { ProgressCircle } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row large">
    <ProgressCircle :value="40" size="large" aria-label="Sync" />
    <ProgressCircle :value="100" success size="large" aria-label="Setup" />
    <ProgressCircle :value="78" warn size="large" aria-label="CPU" />
    <ProgressCircle :value="94" danger size="large" aria-label="Memory" />
  </div>
</template>
