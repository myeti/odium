<script lang="ts">
export const meta = {
  title: 'Accent',
  description:
    'One accent color, for links, current items, main buttons and the focus ring. primary derives from brand; primary-soft and focus follow primary.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const colors = [
  { name: 'brand', use: 'The source: $brand, or set at runtime' },
  { name: 'primary', use: 'Links, current items, main buttons' },
  { name: 'primary-soft', use: 'Tinted backgrounds: selected items, avatars' },
  { name: 'focus', use: 'The focus ring' },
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
