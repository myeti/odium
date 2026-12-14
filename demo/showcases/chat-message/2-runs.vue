<script lang="ts">
export const meta = {
  title: 'Runs of messages',
  description: 'continued: the next message of the same author, closer, without the name and the avatar.',
}
</script>

<script setup lang="ts">
import { ChatMessage } from '@odium-ui/vue'
</script>

<template>
  <div class="stack small">
    <ChatMessage author="Alan Turing" time="16:20">I’ve reviewed the report.</ChatMessage>
    <ChatMessage author="Alan Turing" continued>Two charts need a legend.</ChatMessage>
    <ChatMessage author="Alan Turing" continued>Otherwise, ship it.</ChatMessage>
    <ChatMessage own time="16:22">Thanks, fixing the legends now.</ChatMessage>
  </div>
</template>
