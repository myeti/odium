<script setup lang="ts">
// A panel anchored to its trigger: notifications, filters, a small form…
// A top-layer `popover="auto"`: a click outside or Escape closes it (and
// another auto popover opening), the trigger's `popovertarget` toggles it
// and puts it next in the Tab order. Kept next to the trigger by
// utils/anchor, flipped and shifted to stay in view. A non-modal dialog,
// named by its title.
import { computed, onMounted, onUnmounted, ref, useId, watch } from 'vue'
import { anchor } from '../../utils'
import Button from '../button/Button.vue'
import Heading from '../heading/Heading.vue'

defineOptions({ name: 'OdPopover', inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    title?: string
    subtitle?: string
    // Text of the default trigger (a Button), when there's no `trigger` slot;
    // also the panel's name without a title.
    label?: string
    placement?: 'top' | 'bottom' | 'start' | 'end'
    align?: 'start' | 'center' | 'end'
  }>(),
  { placement: 'bottom', align: 'start' },
)

const open = defineModel<boolean>('open', { default: false })

const id = useId()
const titleId = useId()
const wrapper = ref<HTMLElement>()
const panel = ref<HTMLElement>()
// The trigger is the slot's first element (the default Button otherwise).
const trigger = () => (wrapper.value?.firstElementChild as HTMLElement | null) ?? null

const triggerProps = computed(() => ({
  popovertarget: id,
  'aria-haspopup': 'dialog' as const,
  'aria-controls': id,
  'aria-expanded': open.value,
}))

let release: (() => void) | undefined

function place() {
  release?.()
  release = undefined
  const target = trigger()
  if (open.value && panel.value && target) {
    release = anchor(panel.value, target, { placement: props.placement, align: props.align, gap: 4 })
  }
}

// Opened or closed by the browser (trigger, light dismiss, Escape).
function onToggle(event: Event) {
  open.value = (event as ToggleEvent).newState === 'open'
  place()
}

function syncOpen(value: boolean) {
  const node = panel.value
  if (!node || value === node.matches(':popover-open')) return
  if (value) node.showPopover({ source: trigger() ?? undefined })
  else node.hidePopover()
}

// Opened or closed by the model.
watch(open, syncOpen, { flush: 'post' })
watch(() => [props.placement, props.align], place)

onMounted(() => {
  if (open.value) syncOpen(true)
})
onUnmounted(() => release?.())

defineExpose({ open: () => (open.value = true), close: () => (open.value = false) })
</script>

<template>
  <span ref="wrapper" class="popover_trigger">
    <slot name="trigger" :props="triggerProps" :open="open">
      <Button v-bind="triggerProps">{{ label }}</Button>
    </slot>
  </span>
  <div
    :id="id"
    ref="panel"
    v-bind="$attrs"
    popover="auto"
    class="popover"
    role="dialog"
    :aria-labelledby="title ? titleId : undefined"
    :aria-label="title ? undefined : label"
    @toggle="onToggle"
  >
    <Heading
      v-if="title || $slots.actions"
      class="popover_header"
      :level="3"
      :title="title"
      :subtitle="subtitle"
      :title-id="titleId"
    >
      <template v-if="$slots.actions" #right><slot name="actions" /></template>
    </Heading>
    <div class="popover_body"><slot /></div>
    <div v-if="$slots.footer" class="popover_footer"><slot name="footer" /></div>
  </div>
</template>
