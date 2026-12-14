<script lang="ts">
export const meta = {
  title: 'Picture in picture',
  description:
    'pip: a window docked at the corner of the screen, above the page, opened by a round .chat-launcher button and closed from its header. Full screen on phones.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { MessageCircle, Minus } from '@lucide/vue'
import { Button, Chat, ChatComposer, ChatMessage } from '@odium-ui/vue'

const open = ref(false)
</script>

<template>
  <Button
    v-if="!open"
    class="chat-launcher"
    main
    plain
    round
    aria-label="Open the chat"
    :icon-left="MessageCircle"
    @click="open = true"
  />
  <Chat v-else pip title="Support" subtitle="We reply in a few minutes">
    <template #actions>
      <Button small soft aria-label="Minimize" :icon-left="Minus" @click="open = false" />
    </template>
    <ChatMessage author="Grace" time="09:12">Hi! How can we help you today?</ChatMessage>
    <template #composer>
      <ChatComposer />
    </template>
  </Chat>
  <!-- demo -->
  <p class="text muted small">The launcher is at the bottom corner of the screen.</p>
  <!-- /demo -->
</template>
