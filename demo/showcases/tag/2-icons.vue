<script lang="ts">
export const meta = {
  title: 'Icons',
  description: 'An icon before the text, to make a status quicker to scan. The text still carries the meaning.',
}
</script>

<script setup lang="ts">
import { CircleCheck, CircleX, Clock, Flame } from '@lucide/vue'
import { Tag } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Tag success soft :icon="CircleCheck">Paid</Tag>
    <Tag warn soft :icon="Clock">Pending</Tag>
    <Tag danger soft :icon="CircleX">Refused</Tag>
    <Tag danger plain :icon="Flame">Hot</Tag>
  </div>
</template>
