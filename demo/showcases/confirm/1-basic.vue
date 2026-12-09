<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'useConfirm() asks a yes / no question from code and resolves true or false. It is shown by the ConfirmHost mounted once in the app. Only Cancel or Confirm close it.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Archive } from '@lucide/vue'
import { Button, useConfirm } from '@odium-ui/vue'

const confirm = useConfirm()
const result = ref('—')

const archive = async () => {
  const ok = await confirm({
    title: 'Archive this report?',
    message: 'You can restore it from the archive at any time.',
  })
  result.value = ok ? 'Archived' : 'Kept'
}

// A string is the title.
const publish = async () => (result.value = (await confirm('Publish the dashboard?')) ? 'Published' : 'Not published')
</script>

<template>
  <div class="stack row">
    <Button soft :icon-left="Archive" @click="archive">Archive</Button>
    <Button soft @click="publish">Publish</Button>
  </div>
  <p class="text muted">Last answer: {{ result }}</p>
</template>
