<script lang="ts">
export const meta = {
  title: 'Checkable items',
  description:
    "type checkbox or radio makes items you check: they keep the menu open to toggle several. They don't change checked themselves: update it in select.",
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Dropdown, DropdownItem, DropdownLabel, DropdownSeparator } from '@odium-ui/vue'

const columns = ref({ Name: true, Email: true, Role: false })
const density = ref('Comfortable')
</script>

<template>
  <div class="stack row">
    <Dropdown label="View options">
      <DropdownLabel>Columns</DropdownLabel>
      <DropdownItem
        v-for="(shown, column) in columns"
        :key="column"
        type="checkbox"
        :checked="shown"
        @select="columns[column] = !shown"
      >
        {{ column }}
      </DropdownItem>
      <DropdownSeparator />
      <DropdownLabel>Density</DropdownLabel>
      <DropdownItem
        v-for="option in ['Compact', 'Comfortable']"
        :key="option"
        type="radio"
        :checked="density === option"
        @select="density = option"
      >
        {{ option }}
      </DropdownItem>
    </Dropdown>
  </div>
</template>
