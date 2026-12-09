<script lang="ts">
export const meta = {
  title: 'Delay',
  description:
    'delay is the wait before showing on hover, 200 ms by default, so tooltips don’t flash while the pointer passes by. Keyboard focus shows them at once.',
}
</script>

<script setup lang="ts">
import { Button, Tooltip } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Tooltip text="Shown at once" :delay="0"><Button soft>No delay</Button></Tooltip>
    <Tooltip text="Shown after 200 ms"><Button soft>Default</Button></Tooltip>
    <Tooltip text="Shown after 800 ms" :delay="800"><Button soft>800 ms</Button></Tooltip>
  </div>
</template>
