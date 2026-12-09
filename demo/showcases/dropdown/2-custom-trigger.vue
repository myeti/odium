<script lang="ts">
export const meta = {
  title: 'Custom trigger',
  description:
    'The trigger slot takes any button: spread its props on it (id, aria attributes, handlers); open tells whether the menu is shown. An icon-only trigger needs an aria-label, menu-label names the menu.',
}
</script>

<script setup lang="ts">
import { ChevronDown, ChevronUp, Download, Ellipsis } from '@lucide/vue'
import { Button, Dropdown, DropdownItem, DropdownLabel } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Dropdown align="end" menu-label="Row actions">
      <template #trigger="{ props }">
        <Button v-bind="props" soft aria-label="More actions" :icon-left="Ellipsis" />
      </template>
      <DropdownLabel>Export</DropdownLabel>
      <DropdownItem :icon="Download">CSV</DropdownItem>
      <DropdownItem :icon="Download">Excel</DropdownItem>
      <DropdownItem :icon="Download">PDF</DropdownItem>
    </Dropdown>

    <Dropdown>
      <template #trigger="{ props, open }">
        <Button v-bind="props" main plain :icon-right="open ? ChevronUp : ChevronDown">New</Button>
      </template>
      <DropdownItem>Dashboard</DropdownItem>
      <DropdownItem>Report</DropdownItem>
      <DropdownItem>Alert</DropdownItem>
    </Dropdown>
  </div>
</template>
