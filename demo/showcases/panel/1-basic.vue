<script lang="ts">
export const meta = {
  title: 'Title and body',
  description:
    'The surface for a block of content: a title (an h3, under the h2 headings dividing the page), an optional subtitle, then the body.',
  bare: true,
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList, Panel } from '@odium-ui/vue'
</script>

<template>
  <Panel title="Workspace" subtitle="Created in March 2024">
    <DescriptionList :columns="3">
      <DescriptionItem label="Owner" value="Ada Lovelace" />
      <DescriptionItem label="Members" value="12" />
      <DescriptionItem label="Plan" value="Pro" />
    </DescriptionList>
  </Panel>
</template>
