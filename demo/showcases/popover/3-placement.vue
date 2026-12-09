<script lang="ts">
export const meta = {
  title: 'Placement and alignment',
  description:
    'placement picks the side (bottom by default; start and end follow the reading direction), align the edge it lines up with (start by default). It flips and shifts to stay in view.',
}
</script>

<script setup lang="ts">
import { Popover } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Popover label="Top" placement="top"><p class="text">Above the trigger.</p></Popover>
    <Popover label="Bottom"><p class="text">Below the trigger (default).</p></Popover>
    <Popover label="Start" placement="start"><p class="text">Before the trigger.</p></Popover>
    <Popover label="End" placement="end"><p class="text">After the trigger.</p></Popover>
  </div>
  <div class="stack row">
    <Popover label="Align start"><p class="text">Lined up with the trigger’s start edge (default).</p></Popover>
    <Popover label="Align center" align="center"><p class="text">Centered on the trigger.</p></Popover>
    <Popover label="Align end" align="end"><p class="text">Lined up with the trigger’s end edge.</p></Popover>
  </div>
</template>
