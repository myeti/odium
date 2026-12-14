<script lang="ts">
export const meta = {
  title: 'Header',
  description: 'Before the title, an avatar or an icon (left); after it, your buttons (actions).',
}
</script>

<script setup lang="ts">
import { EllipsisVertical, Phone } from '@lucide/vue'
import { Avatar, Button, Chat, ChatComposer, ChatMessage } from '@odium-ui/vue'
</script>

<template>
  <Chat title="Ada Lovelace" subtitle="Active now" height="20rem">
    <template #left>
      <Avatar name="Ada Lovelace" status="online" />
    </template>
    <template #actions>
      <Button small soft aria-label="Call" :icon-left="Phone" />
      <Button small soft aria-label="More" :icon-left="EllipsisVertical" />
    </template>
    <ChatMessage author="Ada Lovelace" time="14:02">The analytical engine draft is ready.</ChatMessage>
    <ChatMessage own time="14:03" status="Read">Great, send it over!</ChatMessage>
    <template #composer>
      <ChatComposer />
    </template>
  </Chat>
</template>
