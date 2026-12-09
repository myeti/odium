<script setup lang="ts">
// A progressbar, named by its visible label (or an `aria-label`).
// Indeterminate without a value.
import { computed, useId } from 'vue'
import { clamp } from '../../utils'
import { formatPercent, progress } from '../../utils/progress'

defineOptions({ name: 'OdProgressBar' })

const props = withDefaults(
  defineProps<{
    // From 0 to `max`; null (or none) for indeterminate.
    value?: number | null
    max?: number
    label?: string
    // Shows the value, as a percentage (or `valueText`).
    showValue?: boolean
    // Replaces the percentage, shown and announced (e.g. "3 of 8 files").
    valueText?: string
    // Style.
    main?: boolean
    success?: boolean
    warn?: boolean
    danger?: boolean
    // Size.
    small?: boolean
  }>(),
  { value: null, max: 100 },
)

const id = useId()
const share = computed(() => progress(props.value, props.max))
const text = computed(() => props.valueText ?? (share.value == null ? undefined : formatPercent(share.value)))
</script>

<template>
  <div
    class="progress-bar"
    :class="{ main, success, warn, danger, small, indeterminate: share == null }"
    role="progressbar"
    aria-valuemin="0"
    :aria-valuemax="max"
    :aria-valuenow="share == null ? undefined : clamp(value!, 0, max)"
    :aria-valuetext="text"
    :aria-labelledby="label ? id : undefined"
  >
    <div v-if="label || (showValue && text)" class="progress-bar_header">
      <span v-if="label" :id="id" class="progress-bar_label">{{ label }}</span>
      <span v-if="showValue && text" class="progress-bar_value">{{ text }}</span>
    </div>
    <div class="progress-bar_track">
      <div class="progress-bar_fill" :style="share == null ? undefined : { inlineSize: `${share}%` }" />
    </div>
  </div>
</template>
