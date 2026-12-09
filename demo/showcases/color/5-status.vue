<script lang="ts">
export const meta = {
  title: 'Status',
  description: 'For states only, and never alone: always with an icon or a label, as in the badges below.',
}
</script>

<script setup lang="ts">
import { Badge, DescriptionItem, DescriptionList } from '@odium-ui/vue'
import { useTokens } from '../../tokens'

const colors = [
  { name: 'success', use: 'Done, paid, online' },
  { name: 'warning', use: 'Pending, at risk' },
  { name: 'danger', use: 'Errors, destructive actions' },
  { name: 'danger-soft', use: 'Tinted backgrounds of errors' },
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
  <div class="stack row">
    <Badge success dot label="Paid" />
    <Badge warn dot label="Pending" />
    <Badge danger dot label="Failed" />
  </div>
</template>
