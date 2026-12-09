<script lang="ts">
export const meta = {
  title: 'Placement and alignment',
  description:
    'placement picks the side (top by default; start and end follow the reading direction), align the position along it. It flips when there’s no room, and stays in the viewport.',
}
</script>

<script setup lang="ts">
import { Button, Tooltip } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Tooltip text="Above" placement="top"><Button soft>Top</Button></Tooltip>
    <Tooltip text="Below" placement="bottom"><Button soft>Bottom</Button></Tooltip>
    <Tooltip text="Before" placement="start"><Button soft>Start</Button></Tooltip>
    <Tooltip text="After" placement="end"><Button soft>End</Button></Tooltip>
  </div>
  <div class="stack row">
    <Tooltip text="Aligned to the start edge" align="start"><Button soft>Align start</Button></Tooltip>
    <Tooltip text="Centered (default)"><Button soft>Align center</Button></Tooltip>
    <Tooltip text="Aligned to the end edge" align="end"><Button soft>Align end</Button></Tooltip>
  </div>
</template>
