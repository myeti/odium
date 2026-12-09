<script lang="ts">
export const meta = {
  title: 'Action',
  description:
    'One action, typically Undo for an action already done. Clicking it runs the callback and closes the toast.',
}
</script>

<script setup lang="ts">
import { Archive } from '@lucide/vue'
import { Button, useToast } from '@odium-ui/vue'

const toast = useToast()

const archive = () =>
  toast({
    message: 'Report moved to the archive.',
    action: { label: 'Undo', onClick: () => toast.info('Report restored.') },
  })
</script>

<template>
  <div class="stack row">
    <Button soft :icon-left="Archive" @click="archive">Archive report</Button>
  </div>
</template>
