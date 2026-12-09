<script lang="ts">
export const meta = {
  title: 'Long content',
  description: 'Only the body scrolls: the header and the footer stay in view. The page behind doesn’t scroll.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Download, Maximize2 } from '@lucide/vue'
import { Button, Modal } from '@odium-ui/vue'

const open = ref(false)
</script>

<template>
  <div class="stack row">
    <Button soft @click="open = true">Changelog</Button>
  </div>
  <Modal v-model:open="open" size="wide" title="Changelog" subtitle="Release notes">
    <template #header>
      <Button small soft aria-label="Download" :icon-left="Download" />
      <Button small soft aria-label="Full screen" :icon-left="Maximize2" />
    </template>
    <p v-for="i in 30" :key="i">
      Version 1.{{ 30 - i }} — Improved dashboards, faster charts, and many small fixes across panels, forms and tables.
    </p>
    <template #footer>
      <Button main plain @click="open = false">Done</Button>
    </template>
  </Modal>
</template>
