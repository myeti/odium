<script lang="ts">
export const meta = {
  title: 'Duration',
  description:
    'A toast closes after 5 seconds; hovering the toasts or focusing one pauses every timer. duration sets another time in ms, and 0 keeps it until closed: use it for anything that must be read.',
}
</script>

<script setup lang="ts">
import { Button, useToast } from '@odium-ui/vue'

const toast = useToast()
</script>

<template>
  <div class="stack row">
    <Button soft @click="toast('Closes after 5 seconds.')">Default</Button>
    <Button soft @click="toast({ message: 'Closes after 2 seconds.', duration: 2000 })">Short</Button>
    <Button soft @click="toast({ title: 'Sticky', message: 'Stays until closed.', duration: 0 })">Sticky</Button>
    <Button soft @click="toast.dismiss()">Dismiss all</Button>
  </div>
</template>
