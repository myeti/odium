<script setup lang="ts">
// A centered Modal asking a yes / no question. Not dismissible: only its two
// buttons close it (no close button, backdrop click or Escape).
import { useId } from 'vue'
import Button from '../button/Button.vue'
import Modal from '../modal/Modal.vue'

defineOptions({ name: 'OdConfirm' })

withDefaults(
  defineProps<{
    title?: string
    message?: string
    confirmLabel?: string
    cancelLabel?: string
    // A destructive action: red Confirm button, initial focus on Cancel.
    danger?: boolean
  }>(),
  { confirmLabel: 'Confirm', cancelLabel: 'Cancel' },
)

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirm: []; cancel: [] }>()

const messageId = useId()

const answer = (confirmed: boolean) => {
  if (confirmed) emit('confirm')
  else emit('cancel')
  open.value = false
}

// The Modal closed itself (Escape, close button, backdrop).
const onModalOpen = (value: boolean) => {
  if (!value && open.value) answer(false)
}
</script>

<template>
  <Modal
    class="confirm"
    placement="center"
    :dismissible="false"
    role="alertdialog"
    :aria-describedby="message ? messageId : undefined"
    :open="open"
    :title="title"
    @update:open="onModalOpen"
  >
    <p v-if="message" :id="messageId" class="confirm_message">{{ message }}</p>
    <slot />
    <template #footer>
      <Button soft :data-autofocus="danger ? '' : undefined" @click="answer(false)">{{ cancelLabel }}</Button>
      <Button plain :main="!danger" :danger="danger" :data-autofocus="danger ? undefined : ''" @click="answer(true)">
        {{ confirmLabel }}
      </Button>
    </template>
  </Modal>
</template>
