<script lang="ts">
export const meta = {
  title: 'Columns',
  description: 'columns lays the pairs out in a grid; one column again in containers under 36rem.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
</script>

<template>
  <DescriptionList :columns="3">
    <DescriptionItem label="Customer" value="Acme Corp" />
    <DescriptionItem label="Plan" value="Enterprise" />
    <DescriptionItem label="MRR" value="€4,320" />
    <DescriptionItem label="Seats" :value="240" />
    <DescriptionItem label="Renewal" value="March 1, 2027" />
    <DescriptionItem label="Region" value="eu-west-3 (Paris)" />
  </DescriptionList>
</template>
