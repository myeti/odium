<script lang="ts">
import type { Component } from 'vue'

export type BreadcrumbItem = {
  label: string
  to?: string | object
  // Image URL or component (e.g. an icon).
  icon?: string | Component
}
</script>

<script setup lang="ts">
// The trail to the current page: links in an ordered list, the last item
// being the current page. Separators are drawn in CSS, out of the accessible
// text. Beyond `max` items, the middle ones collapse into a "…" button that
// reveals them.
import { computed, nextTick, ref, watch } from 'vue'
import Link from '../_internal/Link.vue'
import Media from '../_internal/Media.vue'

defineOptions({ name: 'OdBreadcrumb' })

const props = withDefaults(
  defineProps<{
    items: readonly BreadcrumbItem[]
    // Items shown before collapsing: the first one and the last `max - 1`.
    max?: number
    // Accessible name of the navigation landmark.
    label?: string
    // Accessible name of the "…" button.
    moreLabel?: string
  }>(),
  { max: 4, label: 'Breadcrumb', moreLabel: 'Show all items' },
)

const list = ref<HTMLElement>()
const expanded = ref(false)

// Collapsed again on navigation.
watch(
  () => props.items,
  () => (expanded.value = false),
)

type Entry = { item: BreadcrumbItem; index: number } | 'more'

const entries = computed<Entry[]>(() => {
  const all = props.items.map((item, index) => ({ item, index }))
  const max = Math.max(props.max, 2)
  if (expanded.value || all.length <= max) return all
  return [all[0], 'more', ...all.slice(-(max - 1))]
})

async function expand() {
  expanded.value = true
  await nextTick()
  // The focus goes to the first revealed link, not back to the page.
  list.value?.querySelector<HTMLElement>('.breadcrumb_item:not(:first-child) a')?.focus()
}
</script>

<template>
  <nav class="breadcrumb" :aria-label="label">
    <ol ref="list" class="breadcrumb_list">
      <li v-for="entry in entries" :key="entry === 'more' ? 'more' : entry.index" class="breadcrumb_item">
        <button v-if="entry === 'more'" type="button" class="breadcrumb_more" :aria-label="moreLabel" @click="expand">
          …
        </button>
        <Link
          v-else
          :to="entry.item.to"
          fallback="span"
          class="breadcrumb_link"
          :aria-current="entry.index === items.length - 1 ? 'page' : undefined"
        >
          <span v-if="entry.item.icon" class="breadcrumb_icon"><Media :src="entry.item.icon" /></span>
          <span class="breadcrumb_label">{{ entry.item.label }}</span>
        </Link>
      </li>
    </ol>
  </nav>
</template>
