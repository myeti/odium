<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'useAlert() shows a message that must be acknowledged and resolves once it is: OK, Escape, the close button or the backdrop. It is shown by the ConfirmHost mounted once in the app, in the same queue as the confirms.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, useAlert } from '@odium-ui/vue'

const alert = useAlert()
const acknowledged = ref(0)

const show = async () => {
  await alert({ title: 'New version available', message: 'Reload the page to get the latest features.' })
  acknowledged.value++
}

// A string is the title.
const short = async () => {
  await alert('Export ready')
  acknowledged.value++
}
</script>

<template>
  <div class="stack row">
    <Button soft @click="show">With a message</Button>
    <Button soft @click="short">Title only</Button>
  </div>
  <p class="text muted">Acknowledged: {{ acknowledged }}</p>
</template>
