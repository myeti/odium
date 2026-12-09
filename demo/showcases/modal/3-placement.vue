<script lang="ts">
export const meta = {
  title: 'Placement',
  description:
    'Near the top by default, so a growing body doesn’t move the header; center for short messages, as Confirm and AlertDialog do.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Modal } from '@odium-ui/vue'

const top = ref(false)
const center = ref(false)
</script>

<template>
  <div class="stack row">
    <Button soft @click="top = true">Top</Button>
    <Button soft @click="center = true">Center</Button>
  </div>
  <Modal v-model:open="top" title="Near the top">
    <p>The default placement.</p>
  </Modal>
  <Modal v-model:open="center" placement="center" title="Vertically centered">
    <p>For a short message.</p>
  </Modal>
</template>
