<script setup lang="ts">
// Page navigation: first / previous / pages with ellipses / next / last, as
// Buttons. The page list comes from utils/pagination (shared with React).
// Unavailable buttons are `aria-disabled` rather than disabled, so the focus
// stays on them (e.g. on "Next" after reaching the last page).
import { computed } from 'vue'
import { paginationItems } from '../../utils/pagination'
import Icon from '../_internal/Icon.vue'
import Button from '../button/Button.vue'

defineOptions({ name: 'OdPagination' })

const props = withDefaults(
  defineProps<{
    // Total number of pages.
    pages: number
    // Pages shown on each side of the current one.
    siblings?: number
    // Pages always shown at the start and at the end.
    boundaries?: number
    small?: boolean
    // Accessible names.
    label?: string
    firstLabel?: string
    previousLabel?: string
    nextLabel?: string
    lastLabel?: string
    pageLabel?: (page: number) => string
  }>(),
  {
    siblings: 1,
    boundaries: 1,
    label: 'Pagination',
    firstLabel: 'First page',
    previousLabel: 'Previous page',
    nextLabel: 'Next page',
    lastLabel: 'Last page',
    pageLabel: (page: number) => `Page ${page}`,
  },
)

// Current page, from 1.
const page = defineModel<number>('page', { default: 1 })

const count = computed(() => Math.max(Math.floor(props.pages), 0))
const current = computed(() => Math.min(Math.max(page.value, 1), Math.max(count.value, 1)))
const items = computed(() =>
  paginationItems({ page: current.value, pages: count.value, siblings: props.siblings, boundaries: props.boundaries }),
)
const atStart = computed(() => current.value <= 1)
const atEnd = computed(() => current.value >= count.value)

function go(target: number) {
  if (target >= 1 && target <= count.value && target !== current.value) page.value = target
}
</script>

<template>
  <nav class="pagination" :class="{ small }" :aria-label="label">
    <ul class="pagination_list">
      <li>
        <Button
          class="pagination_button"
          soft
          :small="small"
          :aria-label="firstLabel"
          :aria-disabled="atStart || undefined"
          @click="go(1)"
        >
          <template #left
            ><span class="pagination_chevron"><Icon name="chevronsLeft" /></span
          ></template>
        </Button>
      </li>
      <li>
        <Button
          class="pagination_button"
          soft
          :small="small"
          :aria-label="previousLabel"
          :aria-disabled="atStart || undefined"
          @click="go(current - 1)"
        >
          <template #left
            ><span class="pagination_chevron"><Icon name="chevronLeft" /></span
          ></template>
        </Button>
      </li>
      <li v-for="item in items" :key="item">
        <span v-if="typeof item === 'string'" class="pagination_ellipsis">…</span>
        <Button
          v-else
          class="pagination_button"
          :main="item === current"
          :plain="item === current"
          :soft="item !== current"
          :small="small"
          :aria-label="pageLabel(item)"
          :aria-current="item === current ? 'page' : undefined"
          @click="go(item)"
          >{{ item }}</Button
        >
      </li>
      <li>
        <Button
          class="pagination_button"
          soft
          :small="small"
          :aria-label="nextLabel"
          :aria-disabled="atEnd || undefined"
          @click="go(current + 1)"
        >
          <template #left
            ><span class="pagination_chevron"><Icon name="chevronRight" /></span
          ></template>
        </Button>
      </li>
      <li>
        <Button
          class="pagination_button"
          soft
          :small="small"
          :aria-label="lastLabel"
          :aria-disabled="atEnd || undefined"
          @click="go(count)"
        >
          <template #left
            ><span class="pagination_chevron"><Icon name="chevronsRight" /></span
          ></template>
        </Button>
      </li>
    </ul>
  </nav>
</template>
