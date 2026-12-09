<script setup lang="ts">
// An important message. A status (polite live region), or an alert with
// `urgent`. Dismissing only emits `dismiss`: the parent removes it.
import { computed, type Component } from 'vue'
import type { IconName } from '../../utils'
import Icon from '../_internal/Icon.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdAnnouncement' })

const props = withDefaults(
  defineProps<{
    title?: string
    // Replaces the tone's icon; `false` hides it.
    icon?: string | Component | false
    urgent?: boolean
    dismissible?: boolean
    dismissLabel?: string
    // Style.
    main?: boolean
    danger?: boolean
    warn?: boolean
    success?: boolean
    invert?: boolean
    // Appearance.
    plain?: boolean
    soft?: boolean
  }>(),
  { icon: undefined, dismissLabel: 'Dismiss' },
)

defineEmits<{ dismiss: [] }>()

const toneIcon = computed<IconName>(() =>
  props.danger ? 'danger' : props.warn ? 'warning' : props.success ? 'success' : 'info',
)
</script>

<template>
  <div
    class="announcement"
    :class="{ main, danger, warn, success, invert, plain, soft }"
    :role="urgent ? 'alert' : 'status'"
  >
    <span v-if="icon !== false" class="announcement_icon">
      <Media v-if="icon" :src="icon" />
      <Icon v-else :name="toneIcon" />
    </span>
    <div class="announcement_text">
      <p v-if="title" class="announcement_title">{{ title }}</p>
      <div v-if="$slots.default" class="announcement_message"><slot /></div>
    </div>
    <div v-if="$slots.actions" class="announcement_actions">
      <slot name="actions" />
    </div>
    <button
      v-if="dismissible"
      type="button"
      class="announcement_dismiss"
      :aria-label="dismissLabel"
      @click="$emit('dismiss')"
    >
      <Icon name="close" />
    </button>
  </div>
</template>
