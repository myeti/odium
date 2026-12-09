<script lang="ts">
export const meta = {
  title: 'Basic',
  description: 'Label / value pairs, the details of a record: each label stacked over its value.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
</script>

<template>
  <DescriptionList>
    <DescriptionItem label="Customer" value="Acme Corp" />
    <DescriptionItem label="Seats" :value="240" />
    <DescriptionItem label="Renewal" value="March 1, 2027" />
  </DescriptionList>
</template>
