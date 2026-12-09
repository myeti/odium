<script lang="ts">
export const meta = {
  title: 'In practice',
  description:
    'Hover the buttons: their color changes with duration-fast. Open the disclosure: its height animates with duration-base and the standard easing.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Disclosure } from '@odium-ui/vue'

const open = ref(false)
</script>

<template>
  <div class="stack row">
    <Button soft @click="open = !open">{{ open ? 'Close' : 'Open' }} the disclosure</Button>
    <Button main plain>Hover me</Button>
  </div>
  <Disclosure v-model:open="open" title="Release notes">
    Exports now include the filters applied to the table, and run in the background.
  </Disclosure>
</template>
