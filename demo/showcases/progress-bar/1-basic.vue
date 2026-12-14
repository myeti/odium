<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A label, and the value as a percentage with show-value. The fill animates to the new value. Here it turns success when the upload is complete.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, ProgressBar } from '@odium-ui/vue'

const upload = ref(35)
// demo
const step = (delta: number) => (upload.value = Math.min(100, Math.max(0, upload.value + delta)))
// /demo
</script>

<template>
  <ProgressBar :value="upload" label="Uploading report.pdf" show-value :success="upload === 100" />
  <!-- demo -->
  <div class="stack row">
    <Button small soft aria-label="Decrease by 10" @click="step(-10)">−10</Button>
    <Button small soft aria-label="Increase by 10" @click="step(10)">+10</Button>
  </div>
  <!-- /demo -->
</template>
