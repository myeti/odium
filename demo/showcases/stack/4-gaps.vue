<script lang="ts">
export const meta = {
  title: 'Small and large',
  description:
    'One step of the spacing scale down or up: a column is s, m or l apart, a row xs, s or m. small for tight groups (a title and its details), large between sections.',
}
</script>

<script setup lang="ts">
import { Badge, DescriptionItem, DescriptionList } from '@odium-ui/vue'

const gaps = [
  { name: 'Small', modifier: 'small', column: 'space-s', row: 'space-xs' },
  { name: 'Default', modifier: '', column: 'space-m', row: 'space-s' },
  { name: 'Large', modifier: 'large', column: 'space-l', row: 'space-m' },
]
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="gap in gaps" :key="gap.name" :label="gap.name">
      <div class="stack row large">
        <div class="stack" :class="gap.modifier">
          <Badge :label="`Column: ${gap.column}`" />
          <Badge :label="`Column: ${gap.column}`" />
        </div>
        <div class="stack row" :class="gap.modifier">
          <Badge main :label="`Row: ${gap.row}`" />
          <Badge main :label="`Row: ${gap.row}`" />
        </div>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
