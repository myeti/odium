<script setup lang="ts">
import { computed, type Component } from 'vue'
import { deltaText, sparkline, sparklineHeight, trendOf } from '../../utils/stat-card'
import Icon from '../_internal/Icon.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdStatCard' })

const props = defineProps<{
  label: string
  value: string | number
  // A number is a percentage (12.5 → "+12.5%"); a text is shown as is, its
  // leading sign giving the direction.
  delta?: number | string
  // Overrides the direction read from `delta`.
  direction?: 'up' | 'down' | 'flat'
  // Down is good (costs, churn, response time…).
  invertTrend?: boolean
  // Text after the delta, e.g. "vs last month".
  caption?: string
  // Sparkline values.
  trend?: number[]
  icon?: string | Component
  // Style.
  main?: boolean
  danger?: boolean
  warn?: boolean
  success?: boolean
  invert?: boolean
}>()

const direction = computed(() => props.direction ?? trendOf(props.delta))
const deltaTone = computed(() => {
  if (direction.value === 'flat' || !direction.value) return undefined
  return (direction.value === 'up') !== props.invertTrend ? 'success' : 'danger'
})
const arrow = computed(() => (direction.value === 'up' ? 'sortUp' : direction.value === 'down' ? 'sortDown' : 'minus'))
const points = computed(() => (props.trend ? sparkline(props.trend) : null))
</script>

<template>
  <div class="stat-card" :class="{ main, danger, warn, success, invert }">
    <div class="stat-card_header">
      <p class="stat-card_label">{{ label }}</p>
      <span v-if="icon || $slots.icon" class="stat-card_icon">
        <slot name="icon"><Media v-if="icon" :src="icon" /></slot>
      </span>
    </div>
    <div class="stat-card_body">
      <div class="stat-card_figures">
        <p class="stat-card_value">{{ value }}</p>
        <p v-if="delta !== undefined || caption" class="stat-card_footer">
          <span v-if="delta !== undefined" class="stat-card_delta" :class="deltaTone">
            <Icon :name="arrow" />{{ deltaText(delta) }}
          </span>
          <span v-if="caption" class="stat-card_caption">{{ caption }}</span>
        </p>
      </div>
      <svg
        v-if="points"
        class="stat-card_sparkline"
        :viewBox="`0 0 100 ${sparklineHeight}`"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <polygon class="stat-card_area" :points="points.area" />
        <polyline class="stat-card_line" :points="points.line" />
      </svg>
    </div>
    <slot />
  </div>
</template>
