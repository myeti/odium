<script lang="ts">
export type { QuickMenuItem } from '../../utils'
</script>

<script setup lang="ts">
// "On this page": links to the page's headings, the one being read marked as
// the current location. Headings are collected from the Page body (or
// `target`) and kept up to date, unless `items` are given. Clicking scrolls
// below the sticky page header and moves the focus to the heading, without
// changing the URL (hash routers keep working).
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId, watch } from 'vue'
import {
  createQuickMenu,
  observeHeadings,
  resolveRoot,
  type QuickMenuController,
  type QuickMenuItem,
} from '../../utils'

defineOptions({ name: 'OdQuickMenu' })

const props = withDefaults(
  defineProps<{
    // Explicit items, instead of collecting headings.
    items?: readonly QuickMenuItem[]
    // Where headings are collected: element or selector. Default: the Page body.
    target?: string | HTMLElement
    // Which elements are collected.
    selector?: string
    // Visible title, also the navigation landmark's name.
    title?: string
  }>(),
  { selector: 'h2, h3', title: 'On this page' },
)

const emit = defineEmits<{ navigate: [id: string] }>()

const nav = ref<HTMLElement>()
const collected = shallowRef<readonly QuickMenuItem[]>([])
const active = ref<string | null>(null)
const titleId = useId()

const list = computed(() => props.items ?? collected.value)
const top = computed(() => Math.min(...list.value.map((item) => item.level ?? 2)))

let menu: QuickMenuController | undefined
let stopObserving: (() => void) | undefined

function observe() {
  stopObserving?.()
  stopObserving = undefined
  if (props.items || !nav.value) return
  stopObserving = observeHeadings(
    resolveRoot(nav.value, props.target),
    props.selector,
    (items) => (collected.value = items),
    nav.value,
  )
}

onMounted(() => {
  menu = createQuickMenu(nav.value!, { items: () => list.value, onActive: (id) => (active.value = id) })
  observe()
})

onBeforeUnmount(() => {
  stopObserving?.()
  menu?.destroy()
})

watch([() => !props.items, () => props.target, () => props.selector], observe)
watch(list, () => menu?.refresh(), { flush: 'post' })

function go(event: MouseEvent, id: string) {
  // New tab, new window…: left to the browser.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  menu?.go(id)
  emit('navigate', id)
}
</script>

<template>
  <nav ref="nav" class="quick-menu" :aria-labelledby="titleId" :hidden="!list.length">
    <div :id="titleId" class="quick-menu_title">{{ title }}</div>
    <ul class="quick-menu_list">
      <li
        v-for="item in list"
        :key="item.id"
        class="quick-menu_item"
        :style="(item.level ?? 2) > top ? { '--od-quick-menu-depth': (item.level ?? 2) - top } : undefined"
      >
        <a
          class="quick-menu_link"
          :class="{ active: item.id === active }"
          :href="`#${item.id}`"
          :aria-current="item.id === active ? 'location' : undefined"
          @click="go($event, item.id)"
          >{{ item.label }}</a
        >
      </li>
    </ul>
  </nav>
</template>
