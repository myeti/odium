<script setup lang="ts">
// A native <dialog> opened with showModal(): top layer, inert background
// (focus trap) and focus restored on close by the browser. Closes on Escape,
// on the close button and on a backdrop click (unless `persistent`) — or only
// through its own buttons when not `dismissible`.
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import Button from '../button/Button.vue'
import Heading from '../heading/Heading.vue'
import Icon from '../_internal/Icon.vue'

defineOptions({ name: 'OdModal' })

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    size?: 'default' | 'wide' | 'full'
    // `top`: offset from the top (default); `center`: vertically centered.
    placement?: 'top' | 'center'
    // Not closed by a backdrop click (Escape and the close button still work).
    persistent?: boolean
    // False: no close button, backdrop click or Escape; only the modal's own
    // buttons close it (e.g. Confirm).
    dismissible?: boolean
    closeLabel?: string
  }>(),
  { size: 'default', placement: 'top', dismissible: true, closeLabel: 'Close' },
)

const open = defineModel<boolean>('open', { default: false })

const titleId = useId()
const dialog = ref<HTMLDialogElement>()
let previousFocus: HTMLElement | null = null
let pressedOutside = false

const sync = (value: boolean) => {
  const el = dialog.value
  if (!el) return
  if (value && !el.open) {
    previousFocus = document.activeElement as HTMLElement | null
    el.showModal()
    // React can't render `autofocus`: both implementations honor `data-autofocus`.
    el.querySelector<HTMLElement>('[data-autofocus]')?.focus()
  } else if (!value && el.open) {
    el.close()
  }
}

watch(open, sync, { flush: 'post' })
onMounted(() => sync(open.value))
// Closing (rather than just removing) restores the focus.
onBeforeUnmount(() => dialog.value?.open && dialog.value.close())

defineExpose({ open: () => (open.value = true), close: () => (open.value = false) })

// Escape: closed through the model, so a controlled `open` stays in charge.
const onCancel = (event: Event) => {
  event.preventDefault()
  if (props.dismissible) open.value = false
}

const onClose = () => {
  if (open.value) open.value = false
  // The browser restores the focus; this covers a focus lost in the meantime.
  if ((!document.activeElement || document.activeElement === document.body) && previousFocus?.isConnected)
    previousFocus.focus()
  previousFocus = null
}

// A click on the ::backdrop targets the dialog, outside its box. Both ends of
// the click must be outside, so selecting text past the edge doesn't close it.
const outside = (event: MouseEvent) => {
  const el = dialog.value
  if (!el || event.target !== el) return false
  const r = el.getBoundingClientRect()
  return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom
}
const onPointerdown = (event: PointerEvent) => (pressedOutside = outside(event))
const onClick = (event: MouseEvent) => {
  if (props.dismissible && !props.persistent && pressedOutside && outside(event)) open.value = false
  pressedOutside = false
}
</script>

<template>
  <dialog
    ref="dialog"
    class="modal"
    :class="[size !== 'default' && size, placement === 'center' && 'center']"
    :aria-labelledby="title ? titleId : undefined"
    @cancel="onCancel"
    @close="onClose"
    @pointerdown="onPointerdown"
    @click="onClick"
  >
    <Heading class="modal_header" :level="2" :title="title" :subtitle="subtitle" :title-id="titleId">
      <template v-if="$slots.icon" #left><slot name="icon" /></template>
      <template v-if="$slots.header || dismissible" #right>
        <slot name="header" />
        <Button v-if="dismissible" class="modal_close" small soft :aria-label="closeLabel" @click="open = false">
          <template #left><Icon name="close" /></template>
        </Button>
      </template>
    </Heading>
    <div v-if="$slots.default" class="modal_body">
      <slot />
    </div>
    <footer v-if="$slots.footer" class="modal_footer">
      <slot name="footer" />
    </footer>
  </dialog>
</template>
