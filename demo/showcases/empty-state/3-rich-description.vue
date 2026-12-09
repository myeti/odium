<script lang="ts">
export const meta = {
  title: 'Rich description',
  description: 'The default slot replaces description, for text with markup: code, emphasis, a link.',
}
</script>

<script setup lang="ts">
import { KeyRound } from '@lucide/vue'
import { Button, EmptyState } from '@odium-ui/vue'
</script>

<template>
  <EmptyState :icon="KeyRound" title="No API keys">
    Create a key to call the API, then send it in the <code>Authorization</code> header of each request.
    <template #actions>
      <Button main plain>Create a key</Button>
    </template>
  </EmptyState>
</template>
