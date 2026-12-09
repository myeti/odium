<script lang="ts">
export const meta = {
  title: 'Sizes',
  description:
    'default (40rem), wide (64rem) for tables and previews, full for the whole viewport. Below tablet width, every modal is a bottom sheet.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Modal } from '@odium-ui/vue'

const sizes = ['default', 'wide', 'full'] as const
const size = ref<(typeof sizes)[number]>('default')
const open = ref(false)

const show = (value: (typeof sizes)[number]) => {
  size.value = value
  open.value = true
}
</script>

<template>
  <div class="stack row">
    <Button v-for="s in sizes" :key="s" soft @click="show(s)">{{ s.charAt(0).toUpperCase() + s.slice(1) }}</Button>
  </div>
  <Modal v-model:open="open" :size="size" title="Report settings" :subtitle="`Size: ${size}`">
    <p>The dialog sits in the top layer, above everything, with the page behind it inert.</p>
    <template #footer>
      <Button soft @click="open = false">Close</Button>
    </template>
  </Modal>
</template>
