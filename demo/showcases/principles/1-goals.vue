<script lang="ts">
export const meta = {
  title: 'Goals',
  description: 'What Odium UI is for: dense dashboards used all day, built without CSS of their own.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'

const goals = [
  {
    label: 'Dashboards, nothing else',
    value: 'Dense, data-heavy screens used all day: menus, tables, forms, charts, feedback. Not marketing pages.',
  },
  {
    label: 'Self-sufficient',
    value:
      'An app built with Odium UI needs no CSS of its own for layout, spacing or typography. This demo is the proof: it has no stylesheet besides the library.',
  },
  {
    label: 'One look, three ways to use it',
    value:
      'SCSS is the source of truth; Vue and React render the same markup, and plain HTML with the classes works for everything that needs no script.',
  },
]
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="goal in goals" :key="goal.label" :label="goal.label" :value="goal.value" />
  </DescriptionList>
</template>
