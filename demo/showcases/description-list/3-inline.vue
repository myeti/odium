<script lang="ts">
export const meta = {
  title: 'Inline and divided',
  description:
    'inline puts each label beside its value (12rem wide, --od-description-list-term-width), stacked again in containers under 28rem. divided adds a rule under each pair.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem label="Invoice" value="#2088" />
    <DescriptionItem label="Issued" value="December 9, 2026" />
    <DescriptionItem label="Amount" value="€1,250.00" />
    <DescriptionItem label="Reference" value="INV-2026-12-2088" />
  </DescriptionList>
</template>
