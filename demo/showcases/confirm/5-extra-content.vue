<script lang="ts">
export const meta = {
  title: 'Extra content',
  description: 'The default slot adds content after the message, like an option that goes with the answer.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, CheckboxInput, Confirm } from '@odium-ui/vue'

const open = ref(false)
const comments = ref(true)
const result = ref('—')

const onConfirm = () => (result.value = comments.value ? 'Report and comments deleted' : 'Report deleted')
</script>

<template>
  <div class="stack row">
    <Button danger soft @click="open = true">Delete report</Button>
  </div>
  <p class="text muted">Last answer: {{ result }}</p>
  <Confirm
    v-model:open="open"
    title="Delete this report?"
    message="This cannot be undone."
    confirm-label="Delete"
    danger
    @confirm="onConfirm"
    @cancel="result = 'Kept'"
  >
    <CheckboxInput v-model="comments" label="Also delete its 12 comments" />
  </Confirm>
</template>
