<script lang="ts">
export const meta = {
  title: 'Sizes',
  description:
    'Small, medium (default) or large, with the percentage in the middle; the arc animates. It has no visible label: always name it with aria-label.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, ProgressCircle } from '@odium-ui/vue'

const value = ref(40)
// demo
const step = (delta: number) => (value.value = Math.min(100, Math.max(0, value.value + delta)))
// /demo
</script>

<template>
  <div class="stack row large">
    <ProgressCircle :value="value" size="small" aria-label="Sync" />
    <ProgressCircle :value="value" aria-label="Sync" />
    <ProgressCircle :value="value" size="large" aria-label="Sync" />
  </div>
  <!-- demo -->
  <div class="stack row">
    <Button small soft aria-label="Decrease by 10" @click="step(-10)">−10</Button>
    <Button small soft aria-label="Increase by 10" @click="step(10)">+10</Button>
  </div>
  <!-- /demo -->
</template>
