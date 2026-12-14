<script lang="ts">
export const meta = {
  title: 'Rules',
  description: 'The rules every component follows. Try the direction, the theme and the density from Settings.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList } from '@odium-ui/vue'

const rules = [
  {
    label: 'Accessible',
    value:
      'WCAG 2.2 AA in both themes: semantic HTML first, ARIA patterns from the APG, full keyboard use, visible focus, never color alone, 1.5rem targets, reduced motion respected.',
  },
  {
    label: 'RTL-able',
    value:
      'Logical properties only (inline / block), never left / right; directional icons mirror; the arrow keys follow the reading direction.',
  },
  {
    label: 'Responsive',
    value:
      'Mobile first, three breakpoints (mobile, tablet 48rem, desktop 64rem), and container queries: a component adapts to its box, not only to the screen.',
  },
  {
    label: 'Platform first',
    value:
      'Native elements and APIs before script: <dialog>, popover, <details>, form validation, CSS anchor positioning, @starting-style, cascade layers. No polyfills: latest browsers.',
  },
  {
    label: 'HTML, not wrappers',
    value:
      'A component exists when it brings structure or behavior. A native element that only needs a look gets styles: <code>, <form class="form">, .text, .stack.',
  },
  {
    label: 'Tokens only',
    value: 'Every value is a custom property (--od-*): spacing, radius, colors, shadows, type, motion.',
  },
  { label: 'rem only', value: 'Everything scales with the root font size (the density): the whole UI zooms as one.' },
  {
    label: 'Overridable',
    value: 'All CSS lives in the odium cascade layer: any unlayered CSS of the app wins, whatever its specificity.',
  },
  {
    label: 'Plain class names',
    value:
      'Revisited BEM, .block_element and separate modifiers (.active, .small), without a prefix. Only custom properties are prefixed (--od-).',
  },
  {
    label: 'Dependency-free',
    value: 'No runtime dependency beyond Vue or React; charts are drawn by Odium UI.',
  },
]
</script>

<template>
  <DescriptionList inline divided>
    <DescriptionItem v-for="rule in rules" :key="rule.label" :label="rule.label" :value="rule.value" />
  </DescriptionList>
</template>
