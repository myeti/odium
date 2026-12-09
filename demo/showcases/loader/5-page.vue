<script lang="ts">
export const meta = {
  title: 'Page',
  description: 'page: a fixed overlay over the whole viewport, while the app starts or switches workspace.',
}
</script>

<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import { Button, Loader } from '@odium-ui/vue'

const loading = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined
onUnmounted(() => clearTimeout(timer))

const show = () => {
  loading.value = true
  timer = setTimeout(() => (loading.value = false), 2000)
}
</script>

<template>
  <div class="stack row">
    <Button soft @click="show">Show for 2 seconds</Button>
  </div>
  <Loader v-if="loading" page size="large" label="Preparing your workspace…" />
</template>
