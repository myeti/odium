<script lang="ts">
export const meta = {
  title: 'Embedded',
  description:
    'In its place on the page: a header, the log, the composer. The log follows the newest message, unless you scrolled up to read; new messages are announced politely. Try it: the assistant answers.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Chat, ChatComposer, ChatMessage } from '@odium-ui/vue'

type Message = { id: number; author: string; own?: boolean; text: string; time: string }

const messages = ref<Message[]>([
  { id: 1, author: 'Assistant', text: 'Hello! Ask me anything about your dashboard.', time: '10:40' },
  { id: 2, author: 'You', own: true, text: 'How did revenue do this month?', time: '10:41' },
  {
    id: 3,
    author: 'Assistant',
    text: 'Revenue is €184,210, up 12.4% on last month — Online grew the most.',
    time: '10:41',
  },
])
const typing = ref(false)

function send(text: string) {
  messages.value.push({ id: Date.now(), author: 'You', own: true, text, time: 'Now' })
  // demo
  typing.value = true
  setTimeout(() => {
    typing.value = false
    messages.value.push({ id: Date.now(), author: 'Assistant', text: 'Noted. I’ll look into it.', time: 'Now' })
  }, 1200)
  // /demo
}
</script>

<template>
  <Chat title="Assistant" subtitle="Online" height="28rem">
    <p class="divider">Today</p>
    <ChatMessage
      v-for="message in messages"
      :key="message.id"
      :author="message.author"
      :own="message.own"
      :time="message.time"
    >
      {{ message.text }}
    </ChatMessage>
    <ChatMessage v-if="typing" author="Assistant" typing />
    <template #composer>
      <ChatComposer @send="send" />
    </template>
  </Chat>
</template>
