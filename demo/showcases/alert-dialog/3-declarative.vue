<script lang="ts">
export const meta = {
  title: 'Declarative',
  description:
    'The AlertDialog component, opened with v-model:open; close is emitted once it is acknowledged. ok-label names the button.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { AlertDialog, Button } from '@odium-ui/vue'

const open = ref(false)
const acknowledged = ref(0)
</script>

<template>
  <div class="stack row">
    <Button soft @click="open = true">Session expired</Button>
  </div>
  <p class="text muted">Acknowledged: {{ acknowledged }}</p>
  <AlertDialog
    v-model:open="open"
    warn
    title="Session expired"
    message="Sign in again to keep working."
    ok-label="Got it"
    @close="acknowledged++"
  />
</template>
