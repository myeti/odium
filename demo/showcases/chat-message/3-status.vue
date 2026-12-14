<script lang="ts">
export const meta = {
  title: 'Status',
  description: 'Under the bubble: sending, delivered, read — or not sent (error), with what to do about it.',
}
</script>

<script setup lang="ts">
import { ChatMessage } from '@odium-ui/vue'
</script>

<template>
  <div class="stack small">
    <ChatMessage own time="10:01" status="Read">The invoice is attached.</ChatMessage>
    <ChatMessage own time="10:02" status="Sending…">And the receipt.</ChatMessage>
    <ChatMessage own time="10:02" status="Not sent — check your connection" error>Can you confirm?</ChatMessage>
  </div>
</template>
