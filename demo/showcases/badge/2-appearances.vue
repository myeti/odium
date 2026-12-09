<script lang="ts">
export const meta = {
  title: 'Appearances',
  description:
    'Default: a tint, no border. outline adds a border, plain is solid for the loudest badges (a count to act on).',
}
</script>

<script setup lang="ts">
import { Badge, DescriptionItem, DescriptionList } from '@odium-ui/vue'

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
        <Badge v-bind="style.props" label="Default" />
        <Badge v-bind="style.props" outline label="Outline" />
        <Badge v-bind="style.props" plain label="Plain" />
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
