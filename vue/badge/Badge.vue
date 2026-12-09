<script setup lang="ts">
// A status ("Paid") or a count (3, "99+"). `hiddenText` completes it for
// assistive technology only (a count on an icon button: "unread
// notifications").
import { computed } from 'vue'
import { toneClasses, type ToneProps } from '../../utils'

defineOptions({ name: 'OdBadge' })

const props = withDefaults(
  defineProps<
    ToneProps & {
      // The text (or the default slot).
      label?: string
      // A number, shown as `{max}+` beyond `max`.
      count?: number
      max?: number
      hiddenText?: string
      // Appearance: a border (the default has none).
      outline?: boolean
      dot?: boolean
      // On the top end corner of the positioned parent.
      floating?: boolean
    }
  >(),
  { max: 99 },
)

const text = computed(() =>
  props.count === undefined ? props.label : props.count > props.max ? `${props.max}+` : String(props.count),
)
</script>

<template>
  <span class="badge" :class="[...toneClasses(props), { outline, dot, floating }]">
    <slot>{{ text }}</slot>
    <span v-if="hiddenText" class="badge_hidden">{{ ' ' + hiddenText }}</span>
  </span>
</template>
