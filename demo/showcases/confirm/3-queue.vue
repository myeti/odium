<script lang="ts">
export const meta = {
  title: 'Queue',
  description: 'Questions asked together are queued: the second one shows when the first is answered.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, useConfirm } from '@odium-ui/vue'

const confirm = useConfirm()
const result = ref('—')

const ask = async () => {
  const [publish, notify] = await Promise.all([confirm('Publish the dashboard?'), confirm('Notify the team too?')])
  result.value = `publish: ${publish}, notify: ${notify}`
}
</script>

<template>
  <div class="stack row">
    <Button soft @click="ask">Ask two questions</Button>
  </div>
  <p class="text muted">Answers: {{ result }}</p>
</template>
