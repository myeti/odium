<script setup lang="ts">
// One notification, as rendered by <Toaster />. A live region of its own:
// `status` (polite), or `alert` for danger.
import { computed, ref, watch } from 'vue'
import type { IconName } from '../../utils'
import Button from '../button/Button.vue'
import Icon from '../_internal/Icon.vue'

defineOptions({ name: 'OdToast' })

const props = withDefaults(
  defineProps<{
    title?: string
    message?: string
    // Tone (neutral by default).
    main?: boolean
    danger?: boolean
    warn?: boolean
    success?: boolean
    // A spinner instead of the tone's icon.
    loading?: boolean
    // Plays the exit animation, then emits `after-leave`.
    leaving?: boolean
    closeLabel?: string
  }>(),
  { closeLabel: 'Close' },
)

const emit = defineEmits<{ close: []; afterLeave: [] }>()

const root = ref<HTMLElement>()
const icon = computed<IconName | undefined>(() =>
  props.loading
    ? 'spinner'
    : props.danger
      ? 'danger'
      : props.warn
        ? 'warning'
        : props.success
          ? 'success'
          : props.main
            ? 'info'
            : undefined,
)

// getAnimations() flushes the styles, so it sees the transitions `.leaving`
// just started; with reduced motion there are none and it resolves at once.
watch(
  () => props.leaving,
  async (leaving) => {
    if (!leaving || !root.value) return
    const animations = root.value.getAnimations?.() ?? []
    await Promise.allSettled(animations.map((animation) => animation.finished))
    emit('afterLeave')
  },
  { flush: 'post', immediate: true },
)
</script>

<template>
  <div
    ref="root"
    class="toast"
    :class="{ main, danger, warn, success, loading, leaving }"
    :role="danger ? 'alert' : 'status'"
    aria-atomic="true"
  >
    <span v-if="icon" class="toast_icon"><Icon :name="icon" /></span>
    <div class="toast_content">
      <p v-if="title" class="toast_title">{{ title }}</p>
      <p v-if="message" class="toast_message">{{ message }}</p>
      <slot />
    </div>
    <slot name="action" />
    <Button class="toast_close" small soft :aria-label="closeLabel" @click="emit('close')">
      <template #left><Icon name="close" /></template>
    </Button>
  </div>
</template>
