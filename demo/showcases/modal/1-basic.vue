<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A native dialog for a task: a title, header actions, a body and a footer with the actions. The page behind is inert, Escape or a click on the backdrop closes it, and the focus returns to the button. data-autofocus picks the first focused field.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { RefreshCw } from '@lucide/vue'
import { Button, Field, Modal, StringInput } from '@odium-ui/vue'

const open = ref(false)
const name = ref('Revenue')
</script>

<template>
  <div class="stack row">
    <Button main plain @click="open = true">Rename report</Button>
  </div>
  <Modal v-model:open="open" title="Rename report" subtitle="Visible to everyone in the workspace">
    <template #header>
      <Button small soft aria-label="Reset the name" :icon-left="RefreshCw" @click="name = 'Revenue'" />
    </template>
    <Field label="Name">
      <StringInput v-model="name" name="name" data-autofocus />
    </Field>
    <template #footer>
      <Button soft @click="open = false">Cancel</Button>
      <Button main plain @click="open = false">Save</Button>
    </template>
  </Modal>
</template>
