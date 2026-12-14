<script setup lang="ts">
// Host of the toasts sent with useToast(): a top-layer region in a corner of
// the viewport. Mount it once, e.g. in the app's root component. Timers pause
// while the pointer is over the toasts or the focus is in them (WCAG 2.2.1).
import { onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import { getToasts, pauseToasts, removeToast, resumeToasts, subscribe, toast, type ToastEntry } from '../../utils/toast'
import Button from '../button/Button.vue'
import Toast from './Toast.vue'

defineOptions({ name: 'OdToaster' })

withDefaults(
  defineProps<{
    // `end` follows the reading direction.
    placement?: 'top-end' | 'bottom-end' | 'top-center' | 'bottom-center'
    label?: string
    closeLabel?: string
  }>(),
  { placement: 'top-end', label: 'Notifications', closeLabel: 'Close' },
)

const region = ref<HTMLElement>()
// Start empty during SSR so module state never leaks across requests.
const toasts = shallowRef<readonly ToastEntry[]>([])
const hovered = ref(false)
const focused = ref(false)

const update = (list: readonly ToastEntry[]) => {
  const added = list.some((item) => !toasts.value.some((t) => t.id === item.id))
  toasts.value = list
  // A modal dialog opened since sits above: show the region again to come
  // back on top of the top layer.
  const el = region.value
  if (added && el && document.querySelector(':modal')) {
    if (el.matches(':popover-open')) el.hidePopover()
    el.showPopover()
  }
  // A focused toast that was removed doesn't always fire focusout.
  if (focused.value && el && !el.contains(document.activeElement)) focused.value = false
}

let off: (() => void) | undefined
onMounted(() => {
  if (region.value && !region.value.matches(':popover-open')) region.value.showPopover()
  off = subscribe(update)
  update(getToasts())
})
onUnmounted(() => {
  off?.()
  resumeToasts()
})

watch([hovered, focused], ([h, f]) => (h || f ? pauseToasts() : resumeToasts()))

const leaves = (event: FocusEvent | PointerEvent) => !region.value?.contains(event.relatedTarget as Node | null)
const act = (item: ToastEntry) => {
  item.action?.onClick()
  toast.dismiss(item.id)
}
</script>

<template>
  <div
    ref="region"
    popover="manual"
    role="region"
    :aria-label="label"
    class="toaster"
    :class="placement"
    @pointerover="hovered = true"
    @pointerout="hovered = !leaves($event)"
    @focusin="focused = true"
    @focusout="focused = !leaves($event)"
  >
    <Toast
      v-for="item in toasts"
      :key="item.id"
      :title="item.title"
      :message="item.message"
      :main="item.tone === 'main'"
      :danger="item.tone === 'danger'"
      :warn="item.tone === 'warn'"
      :success="item.tone === 'success'"
      :loading="item.loading"
      :leaving="item.leaving"
      :close-label="closeLabel"
      @close="toast.dismiss(item.id)"
      @after-leave="removeToast(item.id)"
    >
      <template v-if="item.action" #action>
        <Button
          class="toast_action"
          small
          :main="item.tone === 'main'"
          :danger="item.tone === 'danger'"
          :warn="item.tone === 'warn'"
          :success="item.tone === 'success'"
          @click="act(item)"
        >
          {{ item.action.label }}
        </Button>
      </template>
    </Toast>
  </div>
</template>
