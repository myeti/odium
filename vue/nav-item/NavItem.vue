<script setup lang="ts">
// A menu entry. With nested NavItems (default slot) it becomes a toggle for
// its sub-items, opening when one of them becomes the current page (at load,
// once the router has marked it, or after a navigation).
import { computed, inject, onMounted, onUnmounted, ref, useId, useSlots, watch, type Component } from 'vue'
import Icon from '../_internal/Icon.vue'
import Link from '../_internal/Link.vue'
import Media from '../_internal/Media.vue'
import { mainMenuKey } from '../main-menu/context'

defineOptions({ name: 'OdNavItem' })

const props = defineProps<{
  title: string
  subtitle?: string
  icon?: string | Component
  to?: string | object
  tag?: string
  active?: boolean
}>()

// Sub-items shown.
const open = defineModel<boolean>('open', { default: false })

const menu = inject(mainMenuKey, null)
const slots = useSlots()
const parent = computed(() => !!slots.default)
const childrenId = useId()
const root = ref<HTMLElement>()

const current = '.nav-item_children :is(.active, [aria-current="page"])'
watch(
  () => props.active,
  (active) => {
    if (parent.value && active) open.value = true
  },
  { immediate: true },
)
let observer: MutationObserver | undefined
onMounted(() => {
  if (!parent.value || !root.value) return
  // Opens when a sub-item becomes current, not while one stays current: a
  // parent closed by hand stays closed.
  let had = false
  const check = () => {
    const has = !!root.value?.querySelector(current)
    if (has && !had) open.value = true
    had = has
  }
  check()
  observer = new MutationObserver(check)
  observer.observe(root.value, { subtree: true, attributes: true, attributeFilter: ['class', 'aria-current'] })
})
onUnmounted(() => observer?.disconnect())

function toggle() {
  // In a retracted menu, the sub-items need the expanded menu.
  if (menu?.retracted.value) {
    menu.expand()
    open.value = true
  } else {
    open.value = !open.value
  }
}
</script>

<template>
  <li ref="root" class="nav-item" :class="{ open: parent && open }">
    <button
      v-if="parent"
      class="nav-item_link"
      :class="{ active: props.active }"
      type="button"
      :aria-expanded="open"
      :aria-controls="childrenId"
      :aria-current="props.active ? 'page' : undefined"
      :title="menu?.retracted.value ? title : undefined"
      @click="toggle"
    >
      <span v-if="icon || $slots.icon" class="nav-item_icon">
        <slot name="icon"><Media v-if="icon" :src="icon" /></slot>
      </span>
      <span class="nav-item_text">
        <span class="nav-item_title">{{ title }}</span>
        <span v-if="subtitle" class="nav-item_subtitle">{{ subtitle }}</span>
      </span>
      <span v-if="tag" class="nav-item_tag">{{ tag }}</span>
      <span class="nav-item_chevron"><Icon name="chevronDown" /></span>
    </button>
    <Link
      v-else
      :to="to"
      fallback="button"
      class="nav-item_link"
      :class="{ active: props.active }"
      :title="menu?.retracted.value ? title : undefined"
      v-bind="props.active ? { 'aria-current': 'page' } : {}"
    >
      <span v-if="icon || $slots.icon" class="nav-item_icon">
        <slot name="icon"><Media v-if="icon" :src="icon" /></slot>
      </span>
      <span class="nav-item_text">
        <span class="nav-item_title">{{ title }}</span>
        <span v-if="subtitle" class="nav-item_subtitle">{{ subtitle }}</span>
      </span>
      <span v-if="tag" class="nav-item_tag">{{ tag }}</span>
    </Link>
    <ul v-if="parent" :id="childrenId" class="nav-item_children" :hidden="!open">
      <slot />
    </ul>
  </li>
</template>
