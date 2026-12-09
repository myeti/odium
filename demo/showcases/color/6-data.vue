<script lang="ts">
export const meta = {
  title: 'Data palette',
  description:
    'Six categorical colors for chart series, validated for color-vision deficiencies and 3:1 contrast. Assign them in order, and never cycle past six.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList, DonutChart } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const colors = [
  { name: 'chart-1', use: 'Blue' },
  { name: 'chart-2', use: 'Orange' },
  { name: 'chart-3', use: 'Aqua' },
  { name: 'chart-4', use: 'Yellow' },
  { name: 'chart-5', use: 'Magenta' },
  { name: 'chart-6', use: 'Green' },
]
// Chart slices and series take the palette in order.
const traffic = [
  { label: 'Search', value: 4200 },
  { label: 'Direct', value: 3100 },
  { label: 'Social', value: 1800 },
  { label: 'Email', value: 1200 },
  { label: 'Referral', value: 900 },
  { label: 'Ads', value: 600 },
]
// The current theme's values (switch it from Settings).
const values = useTokens(colors.map((color) => `color-${color.name}`))
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="color in colors" :key="color.name">
      <template #label>
        <span class="stack row small nowrap">
          <!-- A swatch: an avatar painted with the token. -->
          <span
            class="avatar square"
            :style="{ '--od-avatar-bg': `var(--od-color-${color.name})` }"
            aria-hidden="true"
          />
          <code>{{ color.name }}</code>
        </span>
      </template>
      <div class="stack row">
        <span>{{ color.use }}</span>
        <span class="text muted small">{{ values[`color-${color.name}`] }}</span>
      </div>
    </DescriptionItem>
  </DescriptionList>
  <DonutChart :items="traffic" title="Visits by source" total-label="Visits" />
</template>
