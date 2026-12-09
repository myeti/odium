<script lang="ts">
export const meta = {
  title: 'Danger',
  description:
    'For a destructive action: a red Confirm button labelled with the action, and the initial focus on Cancel, so Enter never deletes by accident.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Trash2 } from '@lucide/vue'
import { Button, useConfirm } from '@odium-ui/vue'

const confirm = useConfirm()
const result = ref('—')

const remove = async () => {
  const ok = await confirm({
    title: 'Delete this report?',
    message: 'Its charts and comments are deleted too. This cannot be undone.',
    confirmLabel: 'Delete',
    danger: true,
  })
  result.value = ok ? 'Deleted' : 'Not deleted'
}
</script>

<template>
  <div class="stack row">
    <Button danger soft :icon-left="Trash2" @click="remove">Delete</Button>
  </div>
  <p class="text muted">Last answer: {{ result }}</p>
</template>
