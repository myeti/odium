<script lang="ts">
export const meta = {
  title: 'A feed, for many',
  description:
    'feed: a conversation between many, as in Slack or Teams. Every message is a row on the start side — avatar, author and time, then the text — yours too; no bubbles; runs of the same author drop the name.',
}
</script>

<script setup lang="ts">
import { Avatar, Chat, ChatComposer, ChatMessage } from '@odium-ui/vue'
</script>

<template>
  <Chat feed title="#product" subtitle="Roadmap, specs and releases" height="26rem">
    <template #left>
      <Avatar name="product" square />
    </template>
    <p class="divider">Today</p>
    <ChatMessage author="Ada Lovelace" time="14:20">Draft roadmap for Q1 is in the shared folder.</ChatMessage>
    <ChatMessage author="Ada Lovelace" continued>Three themes: charts, form validation, theming.</ChatMessage>
    <ChatMessage author="Edsger Dijkstra" time="14:40">
      I’d move theming first: two customers asked for dark mode this week.
    </ChatMessage>
    <ChatMessage author="Magalon" own time="14:45">Agreed — the tokens are ready, it’s mostly docs.</ChatMessage>
    <template #composer>
      <ChatComposer placeholder="Message #product" />
    </template>
  </Chat>
</template>
