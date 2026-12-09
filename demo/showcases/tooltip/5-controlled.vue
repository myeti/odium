<script lang="ts">
export const meta = {
  title: 'Controlled',
  description:
    'With target and open, the tooltip attaches to any element and is shown by the parent: for elements that can’t be wrapped, like chart data points.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Button, Tag, Tooltip } from '@odium-ui/vue'

const target = ref<HTMLElement | null>(null)
const open = ref(false)
</script>

<template>
  <div class="stack row">
    <span ref="target"><Tag label="Target element" /></span>
    <Button soft @click="open = !open">{{ open ? 'Hide' : 'Show' }} the tooltip</Button>
  </div>
  <Tooltip :target="target" :open="open" placement="bottom" text="Controlled tooltip" />
</template>
