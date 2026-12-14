<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A field growing with its text and a send button. Enter sends, Shift+Enter is a new line; the text is trimmed, sent with send, then cleared — empty, nothing is sent.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { ChatComposer } from '@odium-ui/vue'

const last = ref('')
</script>

<template>
  <ChatComposer placeholder="Ask the assistant…" @send="last = $event" />
  <!-- demo -->
  <p class="text muted small">Sent: {{ last || 'nothing yet' }}</p>
  <!-- /demo -->
</template>
