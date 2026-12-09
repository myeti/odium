<script setup lang="ts">
// Overlapping avatars; beyond `max`, a "+N" counter naming how many more.
import { computed } from 'vue'
import Avatar from '../avatar/Avatar.vue'

defineOptions({ name: 'OdAvatarGroup' })

const props = withDefaults(
  defineProps<{
    items: readonly { name: string; src?: string }[]
    // Avatars shown, the counter included.
    max?: number
    size?: 'small' | 'medium' | 'large'
    // Accessible name of the list.
    label?: string
    // Accessible name of the counter, `{count}` being replaced.
    moreLabel?: string
  }>(),
  { max: 5, size: 'medium', moreLabel: '{count} more' },
)

const shown = computed(() =>
  props.items.length > props.max ? props.items.slice(0, Math.max(props.max - 1, 0)) : props.items,
)
const more = computed(() => props.items.length - shown.value.length)
</script>

<template>
  <ul class="avatar-group" :class="size !== 'medium' && size" :aria-label="label">
    <li v-for="(item, i) in shown" :key="i">
      <Avatar :name="item.name" :src="item.src" />
    </li>
    <li v-if="more">
      <span class="avatar avatar-group_more" role="img" :aria-label="moreLabel.replace('{count}', String(more))">
        <span class="avatar_initials" aria-hidden="true">+{{ more }}</span>
      </span>
    </li>
  </ul>
</template>
