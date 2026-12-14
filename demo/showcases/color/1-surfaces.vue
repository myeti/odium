<script lang="ts">
export const meta = {
  title: 'Surfaces',
  description:
    'From the page to the popups, each layer slightly lighter in the dark theme. field is a translucent veil, so a control stands out from whatever it sits on.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const colors = [
  { name: 'bg', use: 'The page' },
  { name: 'surface', use: 'Panels, cards, the main menu' },
  { name: 'surface-raised', use: 'Popovers, dropdowns, dialogs, toasts' },
  { name: 'surface-hover', use: 'Hovered rows and items' },
  { name: 'field', use: 'Form controls' },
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
            :style="{
              '--od-avatar-bg': `var(--od-color-${color.name})`,
              boxShadow:
                'inset 0 0 0 var(--od-border-width-thin) color-mix(in srgb, var(--od-color-text) 22%, transparent)',
            }"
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
