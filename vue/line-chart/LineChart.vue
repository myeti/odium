<script lang="ts">
export type LineChartSeries = {
  name: string
  // One value per label; null: no data (breaks the line).
  values: (number | null)[]
  color?: string
  tone?: 'main' | 'danger' | 'warn' | 'success' | 'invert'
}
</script>

<script setup lang="ts">
// One or several lines over categories (dates…). Geometry is computed in px
// from the plot's measured size (utils/charts), text is HTML. One tab stop:
// ←/→ move a crosshair between labels, the Tooltip lists every series; ↑/↓
// highlight a series. A hidden table holds all the values for screen readers.
import { computed, onMounted, onUnmounted, ref, shallowRef, useId, watch } from 'vue'
import Tooltip from '../tooltip/Tooltip.vue'
import {
  chartColor,
  formatCompact,
  formatFull,
  isRtl,
  lineModel,
  nearestIndex,
  observeSize,
  pointerIn,
  stepIndex,
  type Size,
} from '../../utils/charts'

defineOptions({ name: 'OdLineChart' })

const props = withDefaults(
  defineProps<{
    labels: string[]
    series: LineChartSeries[]
    curve?: 'smooth' | 'linear'
    // Fill under each line, fading out.
    area?: boolean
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
  { curve: 'smooth', legend: undefined, grid: true, title: 'Line chart' },
)

const uid = useId().replace(/[^\w-]/g, '')
const plot = ref<HTMLElement>()
const anchor = ref<HTMLElement | null>(null)
const size = ref<Size>()
const active = ref<number | null>(null)
const keyboard = ref(false)
const highlight = ref<number | null>(null)

let release: (() => void) | undefined
onMounted(() => (release = observeSize(plot.value!, (s) => (size.value = s))))
onUnmounted(() => release?.())

const model = computed(() =>
  size.value?.width
    ? lineModel({
        labels: props.labels,
        series: props.series,
        smooth: props.curve === 'smooth',
        area: props.area,
        min: props.min,
        max: props.max,
        size: size.value,
      })
    : undefined,
)
const colors = computed(() => props.series.map((s, i) => chartColor(i, s.color, s.tone)))
const showLegend = computed(() => props.legend ?? props.series.length > 1)
const axisFormat = (v: number) => (props.format ?? formatCompact)(v)
const valueFormat = (v: number | null | undefined) => (v == null ? '—' : (props.format ?? formatFull)(v))
const pct = (v: number, of: number) => `${(v / of) * 100}%`
const dimmed = (i: number) => highlight.value !== null && highlight.value !== i

// Kept while the tooltip fades out.
const tip = shallowRef(active.value)
watch(active, (i) => i !== null && (tip.value = i))

// The tooltip sits beside the label's band (between its neighbors), level
// with its points, so it never covers the pointer.
const anchorStyle = computed(() => {
  const m = model.value
  const i = active.value
  if (!m || i === null || !size.value) return undefined
  const ys = m.lines.map((l) => l.points[i]?.y).filter((y): y is number => y !== undefined)
  const top = ys.length ? Math.min(...ys) : 0
  const bottom = ys.length ? Math.max(...ys) : size.value.height
  return {
    insetInlineStart: pct(m.xs[i] - m.step / 2, size.value.width),
    insetBlockStart: pct(top, size.value.height),
    inlineSize: pct(m.step, size.value.width),
    blockSize: pct(bottom - top, size.value.height),
  }
})

const status = computed(() => {
  if (!keyboard.value || active.value === null) return ''
  const i = active.value
  const only = highlight.value
  const rows = props.series.flatMap((s, j) =>
    only === null || only === j ? [`${s.name}: ${valueFormat(s.values[i])}`] : [],
  )
  return `${props.labels[i]}, ${rows.join(', ')}`
})

watch(
  () => [props.labels.length, props.series.length] as const,
  ([labelCount, seriesCount]) => {
    if (active.value !== null && active.value >= labelCount) active.value = null
    if (tip.value !== null && tip.value >= labelCount) tip.value = null
    if (highlight.value !== null && highlight.value >= seriesCount) highlight.value = null
  },
)

const onFocus = () => {
  if (!plot.value?.matches(':focus-visible') || !props.labels.length) return
  keyboard.value = true
  active.value ??= 0
}
const onBlur = () => {
  keyboard.value = false
  active.value = null
  highlight.value = null
}
const onPointer = (event: PointerEvent) => {
  if (!model.value || !plot.value || !props.labels.length) return
  keyboard.value = false
  const next = nearestIndex(model.value.xs, pointerIn(plot.value, event).x)
  active.value = next >= 0 ? next : null
}
const onLeave = () => {
  if (!keyboard.value) active.value = null
}
const onKeydown = (event: KeyboardEvent) => {
  if (!model.value || !props.labels.length) return
  if (event.key === 'Escape') {
    if (active.value !== null) event.preventDefault()
    active.value = null
    return
  }
  const index = active.value ?? 0
  const count = props.series.length
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    if (!count) return
    const h = highlight.value
    highlight.value =
      event.key === 'ArrowUp'
        ? h === null
          ? 0
          : Math.min(h + 1, count - 1)
        : h === null
          ? count - 1
          : Math.max(h - 1, 0)
    active.value = index
  } else {
    const next = stepIndex(event.key, index, props.labels.length, isRtl(plot.value!))
    if (next === undefined) return
    active.value = next
  }
  event.preventDefault()
  keyboard.value = true
}
</script>

<template>
  <div class="line-chart" :class="{ area }">
    <div class="line-chart_chart" :style="height ? { '--od-line-chart-height': height } : undefined">
      <div class="line-chart_ticks" aria-hidden="true">
        <template v-if="model && size">
          <span
            v-for="tick in model.ticks"
            :key="tick.value"
            class="line-chart_tick"
            :style="{ insetBlockStart: pct(tick.y, size.height) }"
          >
            {{ axisFormat(tick.value) }}
          </span>
        </template>
      </div>
      <div
        ref="plot"
        class="line-chart_plot"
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
          class="line-chart_svg"
          :viewBox="`0 0 ${size.width} ${size.height}`"
          aria-hidden="true"
          focusable="false"
        >
          <defs v-if="area">
            <linearGradient v-for="(color, i) in colors" :id="`${uid}-${i}`" :key="i" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" :style="{ stopColor: color, stopOpacity: 0.28 }" />
              <stop offset="1" :style="{ stopColor: color, stopOpacity: 0 }" />
            </linearGradient>
          </defs>
          <template v-for="tick in model.ticks" :key="tick.value">
            <line
              v-if="grid || tick.y === model.baseline"
              class="line-chart_gridline"
              :class="{ zero: tick.y === model.baseline }"
              x1="0"
              :x2="size.width"
              :y1="tick.y"
              :y2="tick.y"
            />
          </template>
          <template v-if="area">
            <template v-for="(line, i) in model.lines" :key="i">
              <path
                v-if="line.area"
                class="line-chart_area"
                :class="{ dimmed: dimmed(i) }"
                :d="line.area"
                :fill="`url(#${uid}-${i})`"
              />
            </template>
          </template>
          <line
            v-if="active !== null"
            class="line-chart_crosshair"
            x1="0"
            x2="0"
            y1="0"
            :y2="size.height"
            :style="{ translate: `${model.xs[active]}px 0` }"
          />
          <g v-for="(line, i) in model.lines" :key="i" :style="{ '--od-line-chart-color': colors[i] }">
            <path v-if="line.d" class="line-chart_line" :class="{ dimmed: dimmed(i) }" :d="line.d" pathLength="1" />
            <circle
              v-for="(dot, j) in line.isolated"
              :key="j"
              class="line-chart_dot"
              :class="{ dimmed: dimmed(i) }"
              :cx="dot.x"
              :cy="dot.y"
              :r="size.rem * 0.3"
            />
          </g>
          <template v-if="active !== null">
            <template v-for="(line, i) in model.lines" :key="i">
              <circle
                v-if="line.points[active]"
                class="line-chart_point"
                :class="{ dimmed: dimmed(i), active: highlight === i }"
                :style="{
                  '--od-line-chart-color': colors[i],
                  translate: `${line.points[active]!.x}px ${line.points[active]!.y}px`,
                }"
                :r="size.rem * 0.3"
              />
            </template>
          </template>
        </svg>
        <span
          v-if="anchorStyle"
          :key="active ?? undefined"
          ref="anchor"
          class="line-chart_anchor"
          :style="anchorStyle"
        />
      </div>
      <div class="line-chart_labels" aria-hidden="true">
        <template v-if="model && size">
          <template v-for="(label, i) in labels" :key="i">
            <span
              v-if="i % model.labelStep === 0"
              class="line-chart_label"
              :class="{ start: labels.length > 1 && i === 0, end: labels.length > 1 && i === labels.length - 1 }"
              :style="{ insetInlineStart: pct(model.xs[i], size.width) }"
            >
              {{ label }}
            </span>
          </template>
        </template>
      </div>
    </div>

    <ul v-if="showLegend" class="line-chart_legend">
      <li
        v-for="(s, i) in series"
        :key="i"
        class="line-chart_legend-item"
        :class="{ dimmed: dimmed(i) }"
        :style="{ '--od-line-chart-color': colors[i] }"
        @pointerenter="highlight = i"
        @pointerleave="highlight = null"
      >
        <span class="line-chart_swatch" />
        {{ s.name }}
      </li>
    </ul>

    <p v-if="description" :id="`${uid}-description`" class="line-chart_description">{{ description }}</p>
    <table class="line-chart_table">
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
          <td v-for="(s, j) in series" :key="j">{{ valueFormat(s.values[i]) }}</td>
        </tr>
      </tbody>
    </table>
    <div class="line-chart_status" aria-live="polite">{{ keyboard ? status : '' }}</div>

    <Tooltip :target="anchor" :open="active !== null" placement="end">
      <template v-if="tip !== null" #content>
        <div class="tooltip_title">{{ labels[tip] }}</div>
        <div v-for="(s, i) in series" :key="i" class="tooltip_item">
          <span class="tooltip_swatch" :style="{ '--od-tooltip-swatch': colors[i] }" />
          <span class="tooltip_label">{{ s.name }}</span>
          <span class="tooltip_value">{{ valueFormat(s.values[tip]) }}</span>
        </div>
      </template>
    </Tooltip>
  </div>
</template>
