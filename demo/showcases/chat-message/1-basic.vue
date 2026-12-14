<script lang="ts">
export const meta = {
  title: 'Theirs and yours',
  description:
    'A message from someone has their avatar (an image, or their initials) and name; yours (own) sit on the other side, in a tint of the accent. The time is text; datetime gives machines the exact one.',
}
</script>

<script setup lang="ts">
import { ChatMessage } from '@odium-ui/vue'
</script>

<template>
  <div class="stack small">
    <ChatMessage author="Grace Hopper" time="09:12" datetime="2026-12-14T09:12">Did the deploy go through?</ChatMessage>
    <ChatMessage own time="09:13">Yes, 3 minutes ago. All checks are green.</ChatMessage>
  </div>
</template>
