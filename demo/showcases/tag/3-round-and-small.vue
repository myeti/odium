<script lang="ts">
export const meta = {
  title: 'Round and small',
  description: 'round for pills, small for dense places: table cells, card headers, versions.',
}
</script>

<script setup lang="ts">
import { Clock } from '@lucide/vue'
import { Tag } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Tag round>Round</Tag>
    <Tag main soft round>Beta</Tag>
    <Tag small>Small</Tag>
    <Tag warn soft small :icon="Clock">Pending</Tag>
    <Tag main soft round small>v2.4</Tag>
  </div>
</template>
