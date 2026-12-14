<script lang="ts">
export type PieChartItem = {
  label: string
  value: number
  color?: string
}
</script>

<script setup lang="ts">
// Part-to-whole at a glance (≤ 6 slices reads best). One tab stop: arrows move
// between slices, each showing a Tooltip; the legend lists values and shares,
// a hidden table holds them for screen readers.
import { computed, ref, shallowRef, useId, watch } from 'vue'
import Tooltip from '../tooltip/Tooltip.vue'
import { chartColor, formatFull, formatPercent, isRtl, pieModel, sliceOffset, stepIndex } from '../../utils/charts'

defineOptions({ name: 'OdPieChart' })

const props = withDefaults(
  defineProps<{
    items: PieChartItem[]
    format?: (value: number) => string
    legend?: boolean
    // Diameter, any CSS length (shrinks to fit).
    size?: string
    // Accessible name of the chart and caption of its data table.
    title?: string
    description?: string
    // Data table headers.
    valueLabel?: string
    shareLabel?: string
  }>(),
  { legend: true, title: 'Pie chart', valueLabel: 'Value', shareLabel: 'Share' },
)

const uid = useId().replace(/[^\w-]/g, '')
const figure = ref<HTMLElement>()
const anchor = ref<HTMLElement | null>(null)
const active = ref<number | null>(null)
const keyboard = ref(false)

const model = computed(() => pieModel(props.items))
const colors = computed(() => props.items.map((item, i) => chartColor(i, item.color)))
const valueFormat = (v: number) => (props.format ?? formatFull)(v)
const slice = computed(() => (active.value === null ? undefined : model.value.slices[active.value]))

// Kept while the tooltip fades out.
const tip = shallowRef(slice.value)
watch(slice, (s) => s && (tip.value = s))
watch(
  () => props.items.length,
  (count) => {
    if (active.value !== null && active.value >= count) active.value = null
    if (tip.value && tip.value.index >= count) tip.value = undefined
  },
)

// Beside the figure, on the slice's side and at its height: the tooltip never
// covers the pie.
const anchorStyle = computed(() =>
  slice.value
    ? {
        insetInlineStart: `${slice.value.anchorX}%`,
        insetBlockStart: `${slice.value.anchorY}%`,
        inlineSize: '0',
        blockSize: '0',
      }
    : undefined,
)

const status = computed(() => {
  const s = slice.value
  if (!keyboard.value || !s) return ''
  return `${props.items[s.index]?.label}: ${valueFormat(s.value)} (${formatPercent(s.share)})`
})

const onFocus = () => {
  if (!figure.value?.matches(':focus-visible')) return
  keyboard.value = true
  active.value ??= 0
}
const onBlur = () => {
  keyboard.value = false
  active.value = null
}
const onEnter = (i: number) => {
  keyboard.value = false
  active.value = i
}
const onLeave = () => {
  if (!keyboard.value) active.value = null
}
const onKeydown = (event: KeyboardEvent) => {
  if (!props.items.length) return
  if (event.key === 'Escape') {
    if (active.value !== null) event.preventDefault()
    active.value = null
    return
  }
  const next = stepIndex(event.key, active.value ?? 0, props.items.length, isRtl(figure.value!), true)
  if (next === undefined) return
  event.preventDefault()
  keyboard.value = true
  active.value = next
}
</script>

<template>
  <div class="pie-chart">
    <div class="pie-chart_body">
      <div
        ref="figure"
        class="pie-chart_figure"
        tabindex="0"
        role="img"
        :aria-label="title"
        :aria-describedby="description ? `${uid}-description` : undefined"
        :style="size ? { '--od-pie-chart-size': size } : undefined"
        @focus="onFocus"
        @blur="onBlur"
        @keydown="onKeydown"
        @pointerleave="onLeave"
      >
        <svg class="pie-chart_svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
          <g class="pie-chart_slices">
            <template v-for="s in model.slices" :key="s.index">
              <path
                v-if="s.d"
                class="pie-chart_slice"
                :class="{ active: active === s.index, dimmed: active !== null && active !== s.index }"
                :d="s.d"
                :stroke-width="model.stroke"
                :style="{
                  '--od-pie-chart-color': colors[s.index],
                  translate: active === s.index ? `${s.dx * sliceOffset}px ${s.dy * sliceOffset}px` : undefined,
                }"
                @pointerenter="onEnter(s.index)"
              />
            </template>
          </g>
        </svg>
        <span
          v-if="anchorStyle"
          :key="active ?? undefined"
          ref="anchor"
          class="pie-chart_anchor"
          :style="anchorStyle"
        />
      </div>

      <ul v-if="legend" class="pie-chart_legend" @pointerleave="onLeave">
        <li
          v-for="(item, i) in items"
          :key="i"
          class="pie-chart_legend-item"
          :class="{ dimmed: active !== null && active !== i }"
          :style="{ '--od-pie-chart-color': colors[i] }"
          @pointerenter="onEnter(i)"
        >
          <span class="pie-chart_swatch" />
          <span class="pie-chart_legend-label">{{ item.label }}</span>
          <span class="pie-chart_legend-value">{{ valueFormat(item.value) }}</span>
          <span class="pie-chart_legend-share">{{ formatPercent(model.slices[i]?.share ?? 0) }}</span>
        </li>
      </ul>
    </div>

    <p v-if="description" :id="`${uid}-description`" class="pie-chart_description">{{ description }}</p>
    <table class="pie-chart_table">
      <caption>
        {{
          title
        }}
      </caption>
      <thead>
        <tr>
          <td />
          <th scope="col">{{ valueLabel }}</th>
          <th scope="col">{{ shareLabel }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, i) in items" :key="i">
          <th scope="row">{{ item.label }}</th>
          <td>{{ valueFormat(item.value) }}</td>
          <td>{{ formatPercent(model.slices[i]?.share ?? 0) }}</td>
        </tr>
      </tbody>
    </table>
    <div class="pie-chart_status" aria-live="polite">{{ status }}</div>

    <Tooltip :target="anchor" :open="!!slice" :placement="slice?.side ?? tip?.side ?? 'end'">
      <template v-if="tip" #content>
        <div class="tooltip_item">
          <span class="tooltip_swatch" :style="{ '--od-tooltip-swatch': colors[tip.index] }" />
          <span class="tooltip_label">{{ items[tip.index]?.label }}</span>
          <span class="tooltip_value">{{ valueFormat(tip.value) }} ({{ formatPercent(tip.share) }})</span>
        </div>
      </template>
    </Tooltip>
  </div>
</template>
