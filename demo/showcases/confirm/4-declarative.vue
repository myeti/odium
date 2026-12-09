<script lang="ts">
export const meta = {
  title: 'Declarative',
  description:
    'The Confirm component, opened with v-model:open, answers with the confirm and cancel events. Labels name the outcomes better than Confirm / Cancel.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Confirm } from '@odium-ui/vue'

const open = ref(false)
const result = ref('—')
</script>

<template>
  <div class="stack row">
    <Button main plain @click="open = true">Leave page</Button>
  </div>
  <p class="text muted">Last answer: {{ result }}</p>
  <Confirm
    v-model:open="open"
    title="Leave this page?"
    message="Your unsaved changes will be lost."
    confirm-label="Leave"
    cancel-label="Stay"
    @confirm="result = 'Left'"
    @cancel="result = 'Stayed'"
  />
</template>
