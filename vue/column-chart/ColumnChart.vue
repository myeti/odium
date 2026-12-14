<script lang="ts">
export type ColumnChartSeries = {
  name: string
  // One value per label; null: no data.
  values: (number | null)[]
  color?: string
  tone?: 'main' | 'danger' | 'warn' | 'success' | 'invert'
}
</script>

<script setup lang="ts">
// Vertical columns, grouped side by side or stacked. Geometry is computed in
// px from the plot's measured size (utils/charts), text is HTML. One tab stop:
// arrows move between columns, each showing a Tooltip; a hidden table holds
// all the values for screen readers.
import { computed, onMounted, onUnmounted, ref, shallowRef, useId, watch } from 'vue'
import Tooltip from '../tooltip/Tooltip.vue'
import {
  chartColor,
  columnAt,
  columnModel,
  formatCompact,
  formatFull,
  isRtl,
  observeSize,
  pointerIn,
  stepIndex,
  type Size,
} from '../../utils/charts'

defineOptions({ name: 'OdColumnChart' })

const props = withDefaults(
  defineProps<{
    labels: string[]
    series: ColumnChartSeries[]
    stacked?: boolean
    format?: (value: number) => string
    // Plot + category axis, any CSS length.
    height?: string
    // Default: shown with more than one series.
    legend?: boolean
    grid?: boolean
    min?: number
    max?: number
    // Accessible name of the chart and caption of its data table.
    title?: string
    description?: string
  }>(),
  { legend: undefined, grid: true, title: 'Column chart' },
)

const uid = useId().replace(/[^\w-]/g, '')
const plot = ref<HTMLElement>()
const anchor = ref<HTMLElement | null>(null)
const size = ref<Size>()
const active = ref<{ label: number; series: number } | null>(null)
const keyboard = ref(false)
const highlight = ref<number | null>(null)

let release: (() => void) | undefined
onMounted(() => (release = observeSize(plot.value!, (s) => (size.value = s))))
onUnmounted(() => release?.())

const model = computed(() =>
  size.value?.width
    ? columnModel({
        labels: props.labels,
        series: props.series,
        stacked: props.stacked,
        min: props.min,
        max: props.max,
        size: size.value,
      })
    : undefined,
)
const colors = computed(() => props.series.map((s, i) => chartColor(i, s.color, s.tone)))
const showLegend = computed(() => props.legend ?? props.series.length > 1)
const axisFormat = (v: number) => (props.format ?? formatCompact)(v)
const valueFormat = (v: number | null) => (v == null ? '—' : (props.format ?? formatFull)(v))
const pct = (v: number, of: number) => `${(v / of) * 100}%`
const atBottom = (y: number) => !!size.value && Math.abs(y - size.value.height) < 0.5

const mark = computed(
  () =>
    active.value &&
    model.value?.columns.find((c) => c.label === active.value!.label && c.series === active.value!.series),
)
// Kept while the tooltip fades out.
const tip = shallowRef(mark.value)
watch(mark, (m) => m && (tip.value = m))
const dimmed = (label: number, series: number) =>
  (!!mark.value && (mark.value.label !== label || mark.value.series !== series)) ||
  (highlight.value !== null && highlight.value !== series)

// The tooltip sits beside the label's band, at the column's value end, so it
// never covers the pointer.
const anchorStyle = computed(() => {
  const m = model.value
  const c = mark.value
  if (!m || !c || !size.value) return undefined
  return {
    insetInlineStart: pct(c.label * m.band, size.value.width),
    insetBlockStart: pct(c.top, size.value.height),
    inlineSize: pct(m.band, size.value.width),
    blockSize: '0',
  }
})

const status = computed(() => {
  const c = mark.value
  if (!keyboard.value || !c) return ''
  return `${props.labels[c.label]}, ${props.series[c.series]?.name}: ${valueFormat(c.value)}`
})

const columnsByLabel = computed(() => {
  const groups = props.labels.map(() => [] as NonNullable<typeof model.value>['columns'])
  if (model.value) {
    for (const column of model.value.columns) groups[column.label]?.push(column)
  }
  return groups
})

watch(
  () => [props.labels.length, props.series.length] as const,
  ([labelCount, seriesCount]) => {
    if (active.value && (active.value.label >= labelCount || active.value.series >= seriesCount)) {
      active.value = null
    }
    if (highlight.value !== null && highlight.value >= seriesCount) highlight.value = null
  },
)

const onFocus = () => {
  if (!plot.value?.matches(':focus-visible') || !props.labels.length || !props.series.length) return
  keyboard.value = true
  active.value ??= { label: 0, series: 0 }
}
const onBlur = () => {
  keyboard.value = false
  active.value = null
  highlight.value = null
}
const onPointer = (event: PointerEvent) => {
  if (!model.value || !plot.value) return
  keyboard.value = false
  const c = columnAt(model.value, pointerIn(plot.value, event), props.stacked)
  const next = c ? { label: c.label, series: c.series } : null
  if (active.value?.label === next?.label && active.value?.series === next?.series) return
  active.value = next
}
const onLeave = () => {
  if (!keyboard.value) active.value = null
}
const onKeydown = (event: KeyboardEvent) => {
  if (!model.value || !props.labels.length || !props.series.length) return
  if (event.key === 'Escape') {
    if (active.value) event.preventDefault()
    active.value = null
    return
  }
  const current = active.value ?? { label: 0, series: 0 }
  let { label, series } = current
  if (event.key === 'ArrowUp') series = Math.min(series + 1, props.series.length - 1)
  else if (event.key === 'ArrowDown') series = Math.max(series - 1, 0)
  else {
    const next = stepIndex(event.key, label, props.labels.length, isRtl(plot.value!))
    if (next === undefined) return
    label = next
  }
  event.preventDefault()
  keyboard.value = true
  active.value = { label, series }
}
</script>

<template>
  <div class="column-chart" :class="{ stacked }">
    <div class="column-chart_chart" :style="height ? { '--od-column-chart-height': height } : undefined">
      <div class="column-chart_ticks" aria-hidden="true">
        <template v-if="model && size">
          <span
            v-for="tick in model.ticks"
            :key="tick.value"
            class="column-chart_tick"
            :style="{ insetBlockStart: pct(tick.y, size.height) }"
          >
            {{ axisFormat(tick.value) }}
          </span>
        </template>
      </div>
      <div
        ref="plot"
        class="column-chart_plot"
        tabindex="0"
        role="img"
        :aria-label="title"
        :aria-describedby="description ? `${uid}-description` : undefined"
        @focus="onFocus"
        @blur="onBlur"
        @keydown="onKeydown"
        @pointermove="onPointer"
        @pointerdown="onPointer"
        @pointerleave="onLeave"
      >
        <svg
          v-if="model && size"
          class="column-chart_svg"
          :viewBox="`0 0 ${size.width} ${size.height}`"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient v-for="(color, i) in colors" :id="`${uid}-${i}`" :key="i" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" :style="{ stopColor: color }" />
              <stop offset="1" :style="{ stopColor: color, stopOpacity: 0.55 }" />
            </linearGradient>
          </defs>
          <rect
            class="column-chart_band"
            :class="{ active: !!mark }"
            :x="(mark?.label ?? 0) * model.band"
            y="0"
            :width="model.band"
            :height="size.height"
            :rx="size.rem * 0.375"
          />
          <template v-for="tick in model.ticks" :key="tick.value">
            <!-- No line along the plot's bottom edge: the columns stand on it. -->
            <line
              v-if="(grid || tick.y === model.baseline) && !atBottom(tick.y)"
              class="column-chart_gridline"
              :class="{ zero: tick.y === model.baseline }"
              x1="0"
              :x2="size.width"
              :y1="tick.y"
              :y2="tick.y"
            />
          </template>
          <g
            v-for="(_, i) in labels"
            :key="i"
            class="column-chart_group"
            :style="{ '--od-column-chart-index': i, transformOrigin: `0 ${model.baseline}px` }"
          >
            <template v-for="column in columnsByLabel[i]" :key="column.series">
              <path
                v-if="column.d"
                class="column-chart_column"
                :class="{ dimmed: dimmed(column.label, column.series) }"
                :d="column.d"
                :fill="`url(#${uid}-${column.series})`"
                :style="{ '--od-column-chart-color': colors[column.series] }"
              />
            </template>
          </g>
        </svg>
        <span
          v-if="anchorStyle"
          :key="`${mark?.label}-${mark?.series}`"
          ref="anchor"
          class="column-chart_anchor"
          :style="anchorStyle"
        />
      </div>
      <div class="column-chart_labels" aria-hidden="true">
        <template v-if="model && size">
          <template v-for="(label, i) in labels" :key="i">
            <span
              v-if="i % model.labelStep === 0"
              class="column-chart_label"
              :style="{ insetInlineStart: pct((i + 0.5) * model.band, size.width) }"
            >
              {{ label }}
            </span>
          </template>
        </template>
      </div>
    </div>

    <ul v-if="showLegend" class="column-chart_legend">
      <li
        v-for="(s, i) in series"
        :key="i"
        class="column-chart_legend-item"
        :class="{ dimmed: highlight !== null && highlight !== i }"
        :style="{ '--od-column-chart-color': colors[i] }"
        @pointerenter="highlight = i"
        @pointerleave="highlight = null"
      >
        <span class="column-chart_swatch" />
        {{ s.name }}
      </li>
    </ul>

    <p v-if="description" :id="`${uid}-description`" class="column-chart_description">{{ description }}</p>
    <table class="column-chart_table">
      <caption>
        {{
          title
        }}
      </caption>
      <thead>
        <tr>
          <td />
          <th v-for="(s, i) in series" :key="i" scope="col">{{ s.name }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(label, i) in labels" :key="i">
          <th scope="row">{{ label }}</th>
          <td v-for="(s, j) in series" :key="j">{{ valueFormat(s.values[i] ?? null) }}</td>
        </tr>
      </tbody>
    </table>
    <div class="column-chart_status" aria-live="polite">{{ status }}</div>

    <Tooltip :target="anchor" :open="!!mark" placement="end">
      <template v-if="tip" #content>
        <div class="tooltip_title">{{ labels[tip.label] }}</div>
        <div class="tooltip_item">
          <span class="tooltip_swatch" :style="{ '--od-tooltip-swatch': colors[tip.series] }" />
          <span class="tooltip_label">{{ series[tip.series]?.name }}</span>
          <span class="tooltip_value">{{ valueFormat(tip.value) }}</span>
        </div>
      </template>
    </Tooltip>
  </div>
</template>
