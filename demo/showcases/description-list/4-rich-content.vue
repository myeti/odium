<script lang="ts">
export const meta = {
  title: 'Rich labels and values',
  description:
    'The default slot replaces value with any content: a Badge, an Avatar, code. The label slot does the same for the label.',
}
</script>

<script setup lang="ts">
import { Avatar, Badge, DescriptionItem, DescriptionList } from '@odium-ui/vue'
</script>

<template>
  <DescriptionList inline>
    <DescriptionItem label="Status"><Badge success dot label="Paid" /></DescriptionItem>
    <DescriptionItem label="Owner">
      <span class="stack row small"><Avatar name="Ada Lovelace" size="small" decorative /> Ada Lovelace</span>
    </DescriptionItem>
    <DescriptionItem label="Last deploy"><code>a1f9c2e</code>, 2 hours ago</DescriptionItem>
    <DescriptionItem>
      <template #label><code>--od-space-m</code></template>
      1rem
    </DescriptionItem>
  </DescriptionList>
</template>
