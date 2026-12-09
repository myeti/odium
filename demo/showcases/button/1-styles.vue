<script lang="ts">
export const meta = {
  title: 'Styles and appearances',
  description:
    'The style says what the action means (main, danger…), the appearance how loud it is: default (border and tint), soft (tint only), plain (solid). One plain button per area at most.',
}
</script>

<script setup lang="ts">
import { Button, DescriptionItem, DescriptionList } from '@odium-ui/vue'

const styles = [
  { name: 'Default', props: {} },
  { name: 'Main', props: { main: true } },
  { name: 'Danger', props: { danger: true } },
  { name: 'Warn', props: { warn: true } },
  { name: 'Success', props: { success: true } },
  { name: 'Invert', props: { invert: true } },
]
</script>

<template>
  <DescriptionList inline>
    <DescriptionItem v-for="style in styles" :key="style.name" :label="style.name">
      <div class="stack row">
        <Button v-bind="style.props">Default</Button>
        <Button v-bind="style.props" soft>Soft</Button>
        <Button v-bind="style.props" plain>Plain</Button>
      </div>
    </DescriptionItem>
  </DescriptionList>
</template>
