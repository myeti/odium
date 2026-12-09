<script setup lang="ts">
import { computed, type Component } from 'vue'
import { clamp, toneClasses, type ToneProps } from '../../utils'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdMetricCard' })

const props = defineProps<
  ToneProps & {
    label: string
    value: string | number
    // Shown muted after the value: "/ 11", "/ 7.6 GB".
    total?: string | number
    caption?: string
    icon?: string | Component
    // 0–100: a thin progress bar.
    progress?: number | null
    // Technical look: small label, large monospaced value, short accent bar.
    display?: boolean
  }
>()

const share = computed(() => (props.progress == null ? null : clamp(props.progress, 0, 100)))
</script>

<template>
  <div class="metric-card" :class="[...toneClasses(props), { display }]">
    <div class="metric-card_header">
      <span v-if="icon" class="metric-card_icon"><Media :src="icon" /></span>
      <span class="metric-card_label">{{ label }}</span>
    </div>
    <div class="metric-card_value">
      <span class="metric-card_number">{{ value }}</span>
      <span v-if="total != null" class="metric-card_total">/ {{ total }}</span>
    </div>
    <div
      v-if="share != null"
      class="metric-card_bar"
      role="progressbar"
      :aria-label="label"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-valuenow="share"
      :style="{ '--od-metric-card-progress': `${share}%` }"
    >
      <span class="metric-card_fill" />
    </div>
    <p v-if="caption" class="metric-card_caption">{{ caption }}</p>
  </div>
</template>
