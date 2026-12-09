<script lang="ts">
export const meta = {
  title: 'Lines and text',
  description:
    'border for decorative separators; border-strong for control boundaries, which need 3:1 against their background. text-muted still meets AA.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const colors = [
  { name: 'border', use: 'Separators, outlines' },
  { name: 'border-strong', use: 'Control borders' },
  { name: 'text', use: 'Content' },
  { name: 'text-muted', use: 'Secondary text: captions, hints, labels' },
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
</template>
