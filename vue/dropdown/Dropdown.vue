<script setup lang="ts">
// Menu button (APG): a trigger toggling a `role="menu"` popup of
// DropdownItems. The popup is a top-layer popover (never clipped) kept next
// to the trigger by utils/anchor, flipped and shifted to stay in view.
// Keyboard: ↓/↑ on the trigger open on the first / last item; in the menu
// ↓/↑ (wrapping), Home/End, type-ahead; Escape closes and returns the focus,
// Tab closes and moves on. A click outside closes it.
import { computed, onMounted, onUnmounted, provide, ref, useId, watch } from 'vue'
import { anchor } from '../../utils'
import Icon from '../_internal/Icon.vue'
import Button from '../button/Button.vue'
import { dropdownKey } from './context'

defineOptions({ name: 'OdDropdown', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    // Text of the default trigger (a Button with a chevron), when there's no
    // `trigger` slot.
    label?: string
    placement?: 'top' | 'bottom' | 'start' | 'end'
    align?: 'start' | 'center' | 'end'
    // Accessible name of the menu; defaults to the trigger's.
    menuLabel?: string
  }>(),
  { placement: 'bottom', align: 'start' },
)

const open = defineModel<boolean>('open', { default: false })

const triggerId = useId()
const menuId = useId()
const wrapper = ref<HTMLElement>()
const menu = ref<HTMLElement>()
// The trigger is the slot's first element (the default Button otherwise).
const trigger = () => (wrapper.value?.firstElementChild as HTMLElement | null) ?? null
const items = () => [...(menu.value?.querySelectorAll<HTMLElement>('[role^="menuitem"]') ?? [])]

// Where the focus goes once open: the menu itself after a pointer click (no
// item highlighted), an item when opened with the keyboard.
let focusOnOpen: 'menu' | 'first' | 'last' = 'menu'

function focus(target: 'menu' | 'first' | 'last') {
  const list = items()
  const item = target === 'first' ? list[0] : target === 'last' ? list.at(-1) : undefined
  ;(item ?? menu.value)?.focus()
}

function show(target: 'menu' | 'first' | 'last') {
  if (open.value) return focus(target)
  focusOnOpen = target
  open.value = true
}

function close(returnFocus = true) {
  if (!open.value) return
  // Synchronously, so Tab then moves on from the trigger.
  if (returnFocus) trigger()?.focus()
  open.value = false
}

provide(dropdownKey, { close })

function onTriggerClick(event: MouseEvent) {
  if (open.value) return close()
  // `detail` is 0 for a click from the keyboard (Enter, Space).
  show(event.detail === 0 ? 'first' : 'menu')
}

function onTriggerKeydown(event: KeyboardEvent) {
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
  event.preventDefault()
  show(event.key === 'ArrowDown' ? 'first' : 'last')
}

const triggerProps = computed(() => ({
  id: triggerId,
  'aria-haspopup': 'menu' as const,
  'aria-expanded': open.value,
  'aria-controls': menuId,
  onClick: onTriggerClick,
  onKeydown: onTriggerKeydown,
}))

// Type-ahead: focuses the next item starting with the typed characters.
let typed = ''
let typedTimer: ReturnType<typeof setTimeout> | undefined
const text = (item: HTMLElement) =>
  (item.querySelector('.dropdown_text')?.textContent ?? item.textContent ?? '').trim().toLowerCase()

function typeahead(char: string, list: HTMLElement[], i: number) {
  clearTimeout(typedTimer)
  typedTimer = setTimeout(() => (typed = ''), 500)
  typed += char.toLowerCase()
  // A new search starts after the current item; a longer one includes it.
  const from = typed.length === 1 ? i + 1 : Math.max(i, 0)
  const ordered = [...list.slice(from), ...list.slice(0, from)]
  ordered.find((item) => text(item).startsWith(typed))?.focus()
}

function onMenuKeydown(event: KeyboardEvent) {
  const list = items()
  const i = list.indexOf(document.activeElement as HTMLElement)
  const go = (index: number) => {
    event.preventDefault()
    list[(index + list.length) % list.length]?.focus()
  }
  switch (event.key) {
    case 'ArrowDown':
      return go(i + 1)
    case 'ArrowUp':
      return go(i === -1 ? -1 : i - 1)
    case 'Home':
      return go(0)
    case 'End':
      return go(-1)
    case 'Escape':
      event.preventDefault()
      return close()
    case 'Tab':
      return close()
    case ' ':
      // Links don't activate with Space.
      if ((event.target as HTMLElement).tagName === 'A') {
        event.preventDefault()
        ;(event.target as HTMLElement).click()
      }
      return
    default:
      if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) typeahead(event.key, list, i)
  }
}

// The pointer moves the focus, so the keyboard continues from there.
function onPointermove(event: PointerEvent) {
  const item = (event.target as Element).closest<HTMLElement>('[role^="menuitem"]')
  if (item && item !== document.activeElement) item.focus({ preventScroll: true })
}

function onFocusout(event: FocusEvent) {
  const to = event.relatedTarget as Node | null
  if (to && !menu.value?.contains(to) && !wrapper.value?.contains(to)) close(false)
}

function onOutside(event: PointerEvent) {
  const target = event.target as Node
  if (!menu.value?.contains(target) && !wrapper.value?.contains(target)) close(false)
}

let release: (() => void) | undefined

function sync() {
  release?.()
  release = undefined
  const node = menu.value
  const target = trigger()
  if (!node) return
  if (open.value && target) {
    const opening = !node.matches(':popover-open')
    if (opening) node.showPopover()
    release = anchor(node, target, { placement: props.placement, align: props.align, gap: 4 })
    document.addEventListener('pointerdown', onOutside, true)
    if (opening) focus(focusOnOpen)
    focusOnOpen = 'menu'
  } else {
    if (node.matches(':popover-open')) node.hidePopover()
    document.removeEventListener('pointerdown', onOutside, true)
  }
}

watch([open, () => props.placement, () => props.align], sync, { flush: 'post' })
onMounted(() => open.value && sync())

onUnmounted(() => {
  release?.()
  clearTimeout(typedTimer)
  document.removeEventListener('pointerdown', onOutside, true)
})
</script>

<template>
  <span ref="wrapper" class="dropdown_trigger">
    <slot name="trigger" :props="triggerProps" :open="open">
      <Button v-bind="triggerProps">
        <template v-if="label" #default>{{ label }}</template>
        <template #right>
          <span class="dropdown_chevron"><Icon name="chevronDown" /></span>
        </template>
      </Button>
    </slot>
  </span>
  <div
    :id="menuId"
    ref="menu"
    v-bind="$attrs"
    popover="manual"
    class="dropdown"
    role="menu"
    tabindex="-1"
    :aria-label="menuLabel"
    :aria-labelledby="menuLabel ? undefined : triggerId"
    @keydown="onMenuKeydown"
    @pointermove="onPointermove"
    @focusout="onFocusout"
  >
    <slot />
  </div>
</template>
