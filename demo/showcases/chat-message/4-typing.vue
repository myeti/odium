<script lang="ts">
export const meta = {
  title: 'Typing',
  description:
    'typing: three dots while the author writes — still under reduced motion; screen readers hear “Assistant is typing…” (typing-label).',
}
</script>

<script setup lang="ts">
import { ChatMessage } from '@odium-ui/vue'
</script>

<template>
  <div class="stack small">
    <ChatMessage own time="11:30">Summarize last week’s incidents.</ChatMessage>
    <ChatMessage author="Assistant" typing />
  </div>
</template>
