<script setup lang="ts">
// Wraps a trigger (hover / focus), or attaches to a `target` element and is
// controlled with `open` (e.g. chart data points). WCAG 1.4.13: hoverable,
// dismissible with Escape, shown on keyboard focus.
import { computed, onUnmounted, ref, useId, watch } from 'vue'
import { anchor, type Align, type Placement } from '../../utils'

defineOptions({ name: 'OdTooltip' })

const props = withDefaults(
  defineProps<{
    text?: string
    placement?: Placement
    align?: Align
    // Controlled mode: the element to attach to, and whether it's shown.
    target?: HTMLElement | null
    open?: boolean
    // Delay before showing on hover, in ms.
    delay?: number
  }>(),
  { placement: 'top', align: 'center', target: undefined, open: false, delay: 200 },
)

const id = useId()
const trigger = ref<HTMLElement>()
const popup = ref<HTMLElement>()
const hovered = ref(false)
const controlled = computed(() => props.target !== undefined)
// The described element: the target, or the trigger's first element.
const anchorEl = computed(() =>
  controlled.value ? props.target : ((trigger.value?.firstElementChild as HTMLElement | null) ?? trigger.value ?? null),
)
const shown = computed(() => (controlled.value ? props.open : hovered.value) && !!anchorEl.value)

let timer: ReturnType<typeof setTimeout> | undefined
const show = (delay = props.delay) => {
  clearTimeout(timer)
  timer = setTimeout(() => (hovered.value = true), delay)
}
const hide = () => {
  clearTimeout(timer)
  timer = setTimeout(() => (hovered.value = false), 100)
}
const keep = () => clearTimeout(timer)
const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    clearTimeout(timer)
    hovered.value = false
  }
}

const removeDescribedBy = (node: HTMLElement | null | undefined) => {
  if (!node) return
  const tokens = (node.getAttribute('aria-describedby') ?? '').split(' ').filter((t) => t && t !== id)
  if (tokens.length) node.setAttribute('aria-describedby', tokens.join(' '))
  else node.removeAttribute('aria-describedby')
}

// aria-describedby on the described element, added to any existing value.
watch(
  anchorEl,
  (el, previous) => {
    removeDescribedBy(previous)
    if (el && !controlled.value) {
      const tokens = (el.getAttribute('aria-describedby') ?? '').split(' ').filter((t) => t && t !== id)
      el.setAttribute('aria-describedby', [...tokens, id].join(' '))
    }
  },
  { flush: 'post', immediate: true },
)

let release: (() => void) | undefined
watch(
  [shown, anchorEl, () => props.placement, () => props.align],
  ([isShown, el]) => {
    release?.()
    release = undefined
    const node = popup.value
    if (!node) return
    if (isShown && el) {
      if (!node.matches(':popover-open')) node.showPopover()
      release = anchor(node, el, { placement: props.placement, align: props.align, gap: 6 })
      if (!controlled.value) document.addEventListener('keydown', onKeydown)
    } else {
      if (node.matches(':popover-open')) node.hidePopover()
      document.removeEventListener('keydown', onKeydown)
    }
  },
  { flush: 'post', immediate: true },
)

onUnmounted(() => {
  clearTimeout(timer)
  release?.()
  removeDescribedBy(anchorEl.value)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <span
    v-if="!controlled"
    ref="trigger"
    class="tooltip_trigger"
    @pointerenter="show()"
    @pointerleave="hide"
    @focusin="show(0)"
    @focusout="hide"
  >
    <slot />
  </span>
  <div :id="id" ref="popup" popover="manual" role="tooltip" class="tooltip" @pointerenter="keep" @pointerleave="hide">
    <slot name="content">{{ text }}</slot>
  </div>
</template>
