<script setup lang="ts">
// A circular progressbar, named with `aria-label` / `aria-labelledby`.
// Indeterminate without a value. The default slot replaces the value text.
import { computed } from 'vue'
import { clamp } from '../../utils'
import { formatPercent, progress } from '../../utils/progress'

defineOptions({ name: 'OdProgressCircle' })

const props = withDefaults(
  defineProps<{
    // From 0 to `max`; null (or none) for indeterminate.
    value?: number | null
    max?: number
    // Replaces the percentage, shown and announced.
    valueText?: string
    size?: 'small' | 'medium' | 'large'
    // Style.
    main?: boolean
    success?: boolean
    warn?: boolean
    danger?: boolean
  }>(),
  { value: null, max: 100, size: 'medium' },
)

const share = computed(() => progress(props.value, props.max))
const text = computed(() => props.valueText ?? (share.value == null ? undefined : formatPercent(share.value)))
</script>

<template>
  <div
    class="progress-circle"
    :class="{
      main,
      success,
      warn,
      danger,
      small: size === 'small',
      large: size === 'large',
      indeterminate: share == null,
    }"
    role="progressbar"
    aria-valuemin="0"
    :aria-valuemax="max"
    :aria-valuenow="share == null ? undefined : clamp(value!, 0, max)"
    :aria-valuetext="text"
  >
    <svg class="progress-circle_svg" viewBox="0 0 36 36" aria-hidden="true" focusable="false">
      <circle class="progress-circle_track" cx="18" cy="18" r="16" />
      <circle
        class="progress-circle_arc"
        cx="18"
        cy="18"
        r="16"
        pathLength="100"
        :style="share == null ? undefined : { strokeDashoffset: 100 - share }"
      />
    </svg>
    <span v-if="$slots.default || text" class="progress-circle_value">
      <slot>{{ text }}</slot>
    </span>
  </div>
</template>
