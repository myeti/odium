<script lang="ts">
export type TableSort = { key: string; direction: 'asc' | 'desc' }

export type TableColumn<T = any> = {
  // Property of the row shown in the column (and slot name: `cell-<key>`).
  key: string
  label: string
  align?: 'start' | 'end' | 'center'
  // Numbers: aligned to the end unless `align` says otherwise.
  numeric?: boolean
  sortable?: boolean
  // Any CSS length, e.g. '8rem' or '20%'.
  width?: string
  format?: (value: any, row: T) => string
}
</script>

<script setup lang="ts" generic="T extends Record<string, any>, K = unknown">
// A native <table>: sortable headers, row selection, sticky header, empty and
// loading states. Cells are customized with `cell-<key>` scoped slots.
import { computed, onBeforeUnmount, onMounted, ref, useId } from 'vue'
import Icon from '../_internal/Icon.vue'
import { ariaSort, cellText, cellValue, keyOf, nextSort, sortRows, toggleKeys } from '../../utils/table'

defineOptions({ name: 'OdTable' })

const props = withDefaults(
  defineProps<{
    columns: TableColumn<T>[]
    rows: T[]
    // Property holding a unique key, or a function returning it.
    rowKey?: string | ((row: T) => K)
    caption?: string
    // Keeps the caption for assistive technology only.
    hideCaption?: boolean
    selectable?: boolean
    striped?: boolean
    compact?: boolean
    // Takes the remaining height of a column (a filled Panel, a screen page)
    // and scrolls inside it, its header sticky.
    fill?: boolean
    // Header stays visible while the table scrolls (see --od-table-max-height).
    sticky?: boolean
    loading?: boolean
    // Rows are already sorted (e.g. by the server): only the headers reflect `sort`.
    manualSort?: boolean
    emptyLabel?: string
    loadingLabel?: string
    selectAllLabel?: string
    // Prefix of each row checkbox's label, followed by the first column's text.
    selectRowLabel?: string
    // Name of the scroll area when there's no caption.
    scrollLabel?: string
  }>(),
  {
    rowKey: 'id',
    emptyLabel: 'No data',
    loadingLabel: 'Loading…',
    selectAllLabel: 'Select all rows',
    selectRowLabel: 'Select',
    scrollLabel: 'Table',
  },
)

const sort = defineModel<TableSort | null>('sort', { default: null })
const selected = defineModel<K[]>('selected', { default: () => [] })

defineSlots<
  { [slot: `cell-${string}`]: (props: { row: T; value: any }) => any } & {
    empty?: () => any
  }
>()

const id = useId()
const captionId = `${id}-caption`

const shownRows = computed(() => (props.manualSort ? props.rows : sortRows(props.rows, sort.value)))
const key = (row: T) => keyOf(row, props.rowKey) as K
const keys = computed(() => props.rows.map(key))
const selectedSet = computed(() => new Set(selected.value))
const count = computed(() => keys.value.filter((k) => selectedSet.value.has(k)).length)
const all = computed(() => count.value > 0 && count.value === keys.value.length)
const some = computed(() => count.value > 0 && !all.value)
const colspan = computed(() => props.columns.length + (props.selectable ? 1 : 0))

const toggleAll = (checked: boolean) => (selected.value = toggleKeys(selected.value, keys.value, checked))
const toggle = (row: T, checked: boolean) => (selected.value = toggleKeys(selected.value, [key(row)], checked))
const rowLabel = (row: T) => `${props.selectRowLabel} ${props.columns[0] ? cellText(row, props.columns[0]) : ''}`.trim()

function sortIcon(column: TableColumn<T>) {
  if (sort.value?.key !== column.key) return 'sort'
  return sort.value.direction === 'asc' ? 'sortUp' : 'sortDown'
}

// The scroll area is a focusable, named region only when it actually
// scrolls: keyboard users can then scroll it, without an extra tab stop
// (and landmark) for every table.
const scroll = ref<HTMLElement>()
const scrollable = ref(false)
let observer: ResizeObserver | undefined

onMounted(() => {
  const el = scroll.value!
  const update = () => (scrollable.value = el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
  observer = new ResizeObserver(update)
  observer.observe(el)
  if (el.firstElementChild) observer.observe(el.firstElementChild)
})

onBeforeUnmount(() => observer?.disconnect())

const regionAttrs = computed(() =>
  scrollable.value
    ? {
        role: 'region',
        tabindex: 0,
        'aria-labelledby': props.caption ? captionId : undefined,
        'aria-label': props.caption ? undefined : props.scrollLabel,
      }
    : {},
)
</script>

<template>
  <div class="table" :class="{ striped, compact, sticky, fill, loading }">
    <div ref="scroll" class="table_scroll" v-bind="regionAttrs">
      <table class="table_table" :aria-busy="loading || undefined">
        <caption v-if="caption" :id="captionId" class="table_caption" :class="{ hidden: hideCaption }">
          {{
            caption
          }}
        </caption>
        <thead>
          <tr>
            <th v-if="selectable" class="table_header check" scope="col">
              <input
                class="table_checkbox"
                type="checkbox"
                :checked="all"
                :indeterminate="some"
                :disabled="!rows.length"
                :aria-label="selectAllLabel"
                @change="toggleAll(($event.target as HTMLInputElement).checked)"
              />
            </th>
            <th
              v-for="column in columns"
              :key="column.key"
              class="table_header"
              :class="[column.align, { numeric: column.numeric }]"
              scope="col"
              :style="column.width ? { inlineSize: column.width } : undefined"
              :aria-sort="column.sortable ? ariaSort(sort, column.key) : undefined"
            >
              <button
                v-if="column.sortable"
                class="table_sort"
                type="button"
                @click="sort = nextSort(sort, column.key)"
              >
                {{ column.label }}
                <span class="table_sort-icon"><Icon :name="sortIcon(column)" /></span>
              </button>
              <template v-else>{{ column.label }}</template>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in shownRows"
            :key="String(key(row))"
            class="table_row"
            :class="{ selected: selectable && selectedSet.has(key(row)) }"
          >
            <td v-if="selectable" class="table_cell check">
              <input
                class="table_checkbox"
                type="checkbox"
                :checked="selectedSet.has(key(row))"
                :aria-label="rowLabel(row)"
                @change="toggle(row, ($event.target as HTMLInputElement).checked)"
              />
            </td>
            <td
              v-for="column in columns"
              :key="column.key"
              class="table_cell"
              :class="[column.align, { numeric: column.numeric }]"
            >
              <slot :name="`cell-${column.key}`" :row="row" :value="cellValue(row, column)">{{
                cellText(row, column)
              }}</slot>
            </td>
          </tr>
          <tr v-if="!rows.length">
            <td class="table_empty" :colspan="colspan">
              <!-- While loading, the empty row only gives the spinner some room. -->
              <slot v-if="!loading" name="empty">{{ emptyLabel }}</slot>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="loading" class="table_overlay"><Icon name="spinner" /></div>
    <span class="table_status" role="status">{{ loading ? loadingLabel : '' }}</span>
  </div>
</template>
