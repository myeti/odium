<script lang="ts">
export const meta = {
  title: 'Weights',
  description: 'Regular for text, medium for buttons and labels, semibold for titles and strong text; bold is rare.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const weights = [
  { name: 'regular', use: 'Text' },
  { name: 'medium', use: 'Buttons, labels' },
  { name: 'semibold', use: 'Titles, .text.strong' },
  { name: 'bold', use: 'Floating counts, prices' },
]
const values = useTokens(weights.map((weight) => `font-weight-${weight.name}`))
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="weight in weights" :key="weight.name">
      <template #label>
        <code>font-weight-{{ weight.name }}</code>
      </template>
      <div class="stack row">
        <!-- A token sample. -->
        <span :style="{ fontWeight: `var(--od-font-weight-${weight.name})` }">Active customers</span>
        <span class="text muted small">{{ weight.use }} — {{ values[`font-weight-${weight.name}`] }}</span>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
