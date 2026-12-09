<script setup lang="ts">
// A small Modal with a single acknowledgement button (role="alertdialog").
// Every way of closing it (OK, Escape, close button, backdrop) emits `close`.
import { computed, useId } from 'vue'
import type { IconName } from '../../utils'
import Button from '../button/Button.vue'
import Modal from '../modal/Modal.vue'
import Icon from '../_internal/Icon.vue'

defineOptions({ name: 'OdAlertDialog' })

const props = withDefaults(
  defineProps<{
    title?: string
    message?: string
    okLabel?: string
    closeLabel?: string
    // Tone (`main` by default).
    main?: boolean
    danger?: boolean
    warn?: boolean
    success?: boolean
  }>(),
  { okLabel: 'OK', closeLabel: 'Close' },
)

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ close: [] }>()

const messageId = useId()
const icon = computed<IconName>(() =>
  props.danger ? 'danger' : props.warn ? 'warning' : props.success ? 'success' : 'info',
)

const close = () => {
  emit('close')
  open.value = false
}

// The Modal closed itself (Escape, close button, backdrop).
const onModalOpen = (value: boolean) => {
  if (!value && open.value) close()
}
</script>

<template>
  <Modal
    class="alert-dialog"
    :class="{ main, danger, warn, success }"
    placement="center"
    role="alertdialog"
    :aria-describedby="message ? messageId : undefined"
    :open="open"
    :title="title"
    :close-label="closeLabel"
    @update:open="onModalOpen"
  >
    <template #icon>
      <span class="alert-dialog_icon"><Icon :name="icon" /></span>
    </template>
    <p v-if="message" :id="messageId" class="alert-dialog_message">{{ message }}</p>
    <slot />
    <template #footer>
      <Button
        plain
        :main="!danger && !warn && !success"
        :danger="danger"
        :warn="warn"
        :success="success"
        data-autofocus
        @click="close"
      >
        {{ okLabel }}
      </Button>
    </template>
  </Modal>
</template>
