<script setup lang="ts">
// ARIA tabs (APG): roving tabindex, ←/→ following the reading direction,
// Home/End, automatic activation. Each <Tab> registers itself and renders its
// own panel; the tab list is rendered here, in the panels' document order.
import { computed, onUnmounted, provide, ref, shallowReactive, toRef, watch } from 'vue'
import Media from '../_internal/Media.vue'
import { tabsKey, type TabEntry } from './context'

defineOptions({ name: 'OdTabs' })

const props = defineProps<{
  // Accessible name of the tab list.
  label?: string
  // Segmented look, like ToggleInput.
  pills?: boolean
  // Tabs share the full width.
  stretch?: boolean
  // Keeps inactive panels' content mounted (hidden).
  keepMounted?: boolean
}>()

// The active tab's `name`; defaults to the first enabled tab.
const model = defineModel<string>()

const entries = shallowReactive<TabEntry[]>([])
const list = ref<HTMLElement>()

// Registration follows setup order: sort by the panels' position so a tab
// added later (v-if) still lands in place.
const following = typeof Node === 'undefined' ? 4 : Node.DOCUMENT_POSITION_FOLLOWING
const tabs = computed(() =>
  [...entries].sort((a, b) =>
    a.el && b.el && a.el !== b.el ? (a.el.compareDocumentPosition(b.el) & following ? -1 : 1) : 0,
  ),
)
const active = computed(() =>
  tabs.value.some((t) => t.name === model.value && !t.disabled)
    ? model.value
    : tabs.value.find((t) => !t.disabled)?.name,
)

provide(tabsKey, {
  active,
  keepMounted: toRef(props, 'keepMounted'),
  register(entry) {
    entries.push(entry)
    return () => {
      const i = entries.indexOf(entry)
      if (i >= 0) entries.splice(i, 1)
    }
  },
})

function select(name: string) {
  model.value = name
}

function onKeydown(event: KeyboardEvent) {
  if (!list.value || event.altKey || event.ctrlKey || event.metaKey) return
  const buttons = [...list.value.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)')]
  const i = buttons.indexOf(event.target as HTMLElement)
  if (i === -1) return
  const rtl = getComputedStyle(list.value).direction === 'rtl'
  const step = event.key === 'ArrowRight' ? (rtl ? -1 : 1) : event.key === 'ArrowLeft' ? (rtl ? 1 : -1) : 0
  const next = step
    ? buttons[(i + step + buttons.length) % buttons.length]
    : event.key === 'Home'
      ? buttons[0]
      : event.key === 'End'
        ? buttons.at(-1)
        : undefined
  if (!next) return
  event.preventDefault()
  next.focus()
  // Automatic activation.
  next.click()
}

// The indicator slides to the active tab. It's absolutely positioned in the
// scrolling list, so it scrolls with the tabs; the first placement isn't
// animated.
const indicator = ref({ left: 0, width: 0, animate: false })
let resize: ResizeObserver | undefined
let observed: HTMLElement | undefined

function measure() {
  const tab = list.value?.querySelector<HTMLElement>('[aria-selected="true"]') ?? undefined
  // Re-measured when the list or the active tab resizes (fonts, labels…).
  if (tab !== observed && list.value) {
    resize ??= new ResizeObserver(() => measure())
    resize.disconnect()
    resize.observe(list.value)
    if (tab) resize.observe(tab)
    observed = tab
  }
  if (!tab) {
    if (indicator.value.width !== 0 || indicator.value.left !== 0) {
      indicator.value = { left: 0, width: 0, animate: false }
    }
    return
  }
  const left = tab.offsetLeft
  const width = tab.offsetWidth
  if (left === indicator.value.left && width === indicator.value.width) return
  indicator.value = { left, width, animate: indicator.value.width > 0 }
}

watch([active, tabs, () => props.pills, () => props.stretch], measure, { flush: 'post' })

onUnmounted(() => resize?.disconnect())
</script>

<template>
  <div class="tabs" :class="{ pills, stretch }">
    <div class="tabs_header">
      <div ref="list" class="tabs_list" role="tablist" :aria-label="label" @keydown="onKeydown">
        <button
          v-for="tab in tabs"
          :id="tab.tabId"
          :key="tab.tabId"
          class="tabs_tab"
          :class="{ active: tab.name === active }"
          type="button"
          role="tab"
          :aria-selected="tab.name === active"
          :aria-controls="tab.panelId"
          :tabindex="tab.name === active ? 0 : -1"
          :disabled="tab.disabled"
          @click="select(tab.name)"
        >
          <span v-if="tab.icon" class="tabs_icon"><Media :src="tab.icon" /></span>
          <span class="tabs_label">{{ tab.title }}</span>
          <span v-if="tab.tag" class="tabs_tag">{{ tab.tag }}</span>
        </button>
        <span
          class="tabs_indicator"
          aria-hidden="true"
          :style="{
            left: `${indicator.left}px`,
            width: `${indicator.width}px`,
            transition: indicator.animate ? undefined : 'none',
          }"
        />
      </div>
      <div v-if="$slots.right" class="tabs_right">
        <slot name="right" />
      </div>
    </div>
    <slot />
  </div>
</template>
