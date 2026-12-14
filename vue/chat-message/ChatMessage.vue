<script setup lang="ts">
// One message of a Chat: a bubble, with its author's avatar and name, its
// time and a status. Yours (`own`) sit on the other side. `typing` shows
// the author writing.
import { computed, inject } from 'vue'
import Avatar from '../avatar/Avatar.vue'
import { chatKey } from '../chat/context'

defineOptions({ name: 'OdChatMessage' })

const props = withDefaults(
  defineProps<{
    author?: string
    // Image URL; initials of the author otherwise. False: no avatar.
    avatar?: string | false
    // Shown as is ("10:42", "Yesterday"); `datetime` for machines.
    time?: string
    datetime?: string
    own?: boolean
    // The next message of the same author: no name, no avatar.
    continued?: boolean
    // Under the bubble: "Read", "Sending…", "Not sent — retry".
    status?: string
    error?: boolean
    typing?: boolean
    // Read instead of the dots; `{author}` is replaced.
    typingLabel?: string
  }>(),
  { avatar: undefined, typingLabel: '{author} is typing…' },
)

// In a feed, yours show their author too, on the same side as the others.
const chat = inject(chatKey, null)
const named = computed(() => !!props.author && (!props.own || !!chat?.feed.value))
const showAvatar = computed(() => named.value && props.avatar !== false)
const showMeta = computed(() => !props.continued && (named.value || !!props.time))
const typingText = computed(() =>
  props.typingLabel
    .replace('{author}', props.author ?? '')
    .replace(/\s+/g, ' ')
    .trim(),
)
</script>

<template>
  <div class="chat-message" :class="{ own, continued, error }">
    <span v-if="showAvatar" class="chat-message_avatar" aria-hidden="true">
      <Avatar :name="author!" :src="avatar || undefined" size="small" />
    </span>
    <div class="chat-message_content">
      <p v-if="showMeta" class="chat-message_meta">
        <span v-if="named" class="chat-message_author">{{ author }}</span>
        <time v-if="time" class="chat-message_time" :datetime="datetime">{{ time }}</time>
      </p>
      <div class="chat-message_bubble">
        <span v-if="typing" class="chat-message_typing">
          <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
          <span class="chat-message_typing-label">{{ typingText }}</span>
        </span>
        <slot v-else />
      </div>
      <p v-if="status" class="chat-message_status">{{ status }}</p>
    </div>
  </div>
</template>
