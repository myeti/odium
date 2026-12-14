<script lang="ts">
export const meta = {
  title: 'Sizes',
  description:
    'A compact type scale around the text size, m (1rem: 14px compact, 16px comfortable). Titles use l to xxl, secondary text s and xs, and xxs only tiny labels.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

// Each size, and the Text modifier that sets it (the base size: none).
const sizes = [
  { name: 'xxl', text: 'xxlarge', use: 'Page titles (h1), key figures' },
  { name: 'xl', text: 'xlarge', use: 'Section titles (h2)' },
  { name: 'l', text: 'large', use: 'Sub-section titles (h3), quotes' },
  { name: 'm', text: '', use: 'Text, controls, panel titles' },
  { name: 's', text: 'small', use: 'Secondary text, subtitles, small controls' },
  { name: 'xs', text: 'xsmall', use: 'Captions, details' },
  { name: 'xxs', text: 'xxsmall', use: 'Floating counts, code languages' },
]
const values = useTokens(sizes.map((size) => `font-size-${size.name}`))
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="size in sizes" :key="size.name">
      <template #label>
        <code>font-size-{{ size.name }}</code>
      </template>
      <div class="stack row">
        <span class="text" :class="size.text">Revenue grew 12%</span>
        <span class="text muted small">{{ size.use }} — {{ values[`font-size-${size.name}`] }}</span>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
