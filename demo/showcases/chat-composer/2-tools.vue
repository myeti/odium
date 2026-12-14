<script lang="ts">
export const meta = {
  title: 'Tools and states',
  description:
    'tools: your buttons before the field (attach, emoji). disabled while the conversation is closed; translate the texts with placeholder, label and send-label.',
}
</script>

<script setup lang="ts">
import { Paperclip, Smile } from '@lucide/vue'
import { Button, ChatComposer } from '@odium-ui/vue'
</script>

<template>
  <div class="stack">
    <ChatComposer>
      <template #tools>
        <Button small soft aria-label="Attach a file" :icon-left="Paperclip" />
        <Button small soft aria-label="Add an emoji" :icon-left="Smile" />
      </template>
    </ChatComposer>
    <ChatComposer disabled placeholder="This conversation is closed" />
    <ChatComposer placeholder="Écrire un message…" label="Message" send-label="Envoyer" />
  </div>
</template>
