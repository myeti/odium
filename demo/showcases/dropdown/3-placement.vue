<script lang="ts">
export const meta = {
  title: 'Placement and alignment',
  description:
    'The menu opens below its trigger, aligned to its start. placement puts it above or on a side, align at the center or the end; it flips and shifts to stay in the viewport, and never gets clipped (top layer).',
}
</script>

<script setup lang="ts">
import { Dropdown, DropdownItem } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row">
    <Dropdown label="Above" placement="top">
      <DropdownItem>One</DropdownItem>
      <DropdownItem>Two</DropdownItem>
    </Dropdown>
    <Dropdown label="Centered" align="center">
      <DropdownItem>One</DropdownItem>
      <DropdownItem>Two</DropdownItem>
    </Dropdown>
    <Dropdown label="At the end" align="end">
      <DropdownItem>One</DropdownItem>
      <DropdownItem>Two</DropdownItem>
    </Dropdown>
    <Dropdown label="Beside" placement="end">
      <DropdownItem>One</DropdownItem>
      <DropdownItem>Two</DropdownItem>
    </Dropdown>
  </div>
</template>
