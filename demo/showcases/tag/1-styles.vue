<script lang="ts">
export const meta = {
  title: 'Styles and appearances',
  description:
    'A small label for a status, a category or a keyword. Styles and appearances as on Button: default (border and tint), soft (tint only), plain (solid).',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList, Tag } from '@odium-ui/vue'

const styles = [
  { name: 'Default', props: {} },
  { name: 'Main', props: { main: true } },
  { name: 'Success', props: { success: true } },
  { name: 'Warn', props: { warn: true } },
  { name: 'Danger', props: { danger: true } },
  { name: 'Invert', props: { invert: true } },
]
</script>

<template>
  <DescriptionList inline>
    <DescriptionItem v-for="style in styles" :key="style.name" :label="style.name">
      <div class="stack row">
        <Tag v-bind="style.props">Default</Tag>
        <Tag v-bind="style.props" soft>Soft</Tag>
        <Tag v-bind="style.props" plain>Plain</Tag>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
