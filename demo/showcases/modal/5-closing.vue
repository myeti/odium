<script lang="ts">
export const meta = {
  title: 'Persistent and not dismissible',
  description:
    'persistent ignores backdrop clicks, so a half-filled form isn’t lost; Escape and the close button still work. With dismissible false, only the modal’s own buttons close it: no close button, no Escape.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Modal } from '@odium-ui/vue'

const persistent = ref(false)
const locked = ref(false)
</script>

<template>
  <div class="stack row">
    <Button soft @click="persistent = true">Persistent</Button>
    <Button soft @click="locked = true">Not dismissible</Button>
  </div>
  <Modal v-model:open="persistent" persistent title="Persistent">
    <p>A backdrop click doesn’t close this one; Escape and the close button still do.</p>
  </Modal>
  <Modal v-model:open="locked" :dismissible="false" title="Accept the new terms">
    <p>Only the buttons below close this one.</p>
    <template #footer>
      <Button soft @click="locked = false">Later</Button>
      <Button main plain @click="locked = false">Accept</Button>
    </template>
  </Modal>
</template>
