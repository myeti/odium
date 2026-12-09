<script lang="ts">
export const meta = {
  title: 'Scale',
  description:
    'A short scale, about doubling, for every gap and padding: s separates items in a row, m blocks in a column and paddings, l panels and the page padding, xl and xxl sections.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList, ProgressBar } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const spaces = [
  { name: 'xxs', use: 'Hairline gaps' },
  { name: 'xs', use: 'An icon and its text' },
  { name: 's', use: 'Items in a row' },
  { name: 'm', use: 'Blocks in a column, paddings' },
  { name: 'l', use: 'Panels, the page padding' },
  { name: 'xl', use: 'Groups' },
  { name: 'xxl', use: 'Sections' },
]
const values = useTokens(spaces.map((space) => `space-${space.name}`))
// Each bar at the token's share of xxl.
const share = (name: string) =>
  (parseFloat(values.value[`space-${name}`]) / parseFloat(values.value['space-xxl'])) * 100 || 0
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="space in spaces" :key="space.name">
      <template #label>
        <code>space-{{ space.name }}</code>
      </template>
      <ProgressBar :value="share(space.name)" :label="`${space.use} — ${values[`space-${space.name}`]}`" small />
    </DescriptionItem>
  </DescriptionList>
</template>
