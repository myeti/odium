<script setup lang="ts">
// Renders the dialogs queued by useConfirm() and useAlert(), one at a time.
// Mount it once, e.g. in the app's root component.
import { onMounted, onUnmounted, ref, shallowRef } from 'vue'
import { closeDialog, getDialogs, subscribe, type DialogEntry } from '../../utils/dialogs'
import AlertDialog from '../alert-dialog/AlertDialog.vue'
import Confirm from './Confirm.vue'

defineOptions({ name: 'OdConfirmHost' })

type Entry<K> = Extract<DialogEntry, { kind: K }>

// The last entry of each kind stays rendered after it's answered, so the
// dialog keeps its content while it animates out.
const confirmEntry = shallowRef<Entry<'confirm'>>()
const alertEntry = shallowRef<Entry<'alert'>>()
const activeId = ref<number | null>(null)

let frame = 0
const update = (queue: readonly DialogEntry[]) => {
  const head = queue[0]
  if (head?.id === activeId.value) return
  activeId.value = null
  cancelAnimationFrame(frame)
  if (!head) return
  // A frame later, so a dialog closing for the next one of the same kind goes
  // through close() (and restores the focus) before reopening.
  frame = requestAnimationFrame(() => {
    if (head.kind === 'confirm') confirmEntry.value = head
    else alertEntry.value = head
    activeId.value = head.id
  })
}

let off: (() => void) | undefined
onMounted(() => {
  off = subscribe(update)
  update(getDialogs())
})
onUnmounted(() => {
  off?.()
  cancelAnimationFrame(frame)
})
</script>

<template>
  <Confirm
    v-if="confirmEntry"
    :open="activeId === confirmEntry.id"
    :title="confirmEntry.title"
    :message="confirmEntry.message"
    :confirm-label="confirmEntry.confirmLabel"
    :cancel-label="confirmEntry.cancelLabel"
    :danger="confirmEntry.danger"
    @confirm="closeDialog(confirmEntry.id, true)"
    @cancel="closeDialog(confirmEntry.id, false)"
  />
  <AlertDialog
    v-if="alertEntry"
    :open="activeId === alertEntry.id"
    :title="alertEntry.title"
    :message="alertEntry.message"
    :ok-label="alertEntry.okLabel"
    :main="alertEntry.tone === 'main' || alertEntry.tone === 'info'"
    :danger="alertEntry.tone === 'danger'"
    :warn="alertEntry.tone === 'warn'"
    :success="alertEntry.tone === 'success'"
    @close="closeDialog(alertEntry.id, true)"
  />
</template>
