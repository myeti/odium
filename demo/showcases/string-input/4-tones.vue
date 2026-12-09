<script lang="ts">
export const meta = {
  title: 'Tones and appearances',
  description:
    'As on Button: a tone colors the border and the focus ring, soft tints the box without a border, plain fills it. For a highlighted search, or a control on a colored surface; keep the default elsewhere.',
}
</script>

<script setup lang="ts">
import { DescriptionItem, DescriptionList, Grid, GridItem, StringInput } from '@odium-ui/vue'

const tones = [
  { name: 'Default', props: {} },
  { name: 'Main', props: { main: true } },
  { name: 'Danger', props: { danger: true } },
  { name: 'Warn', props: { warn: true } },
  { name: 'Success', props: { success: true } },
  { name: 'Invert', props: { invert: true } },
]
const appearances = [
  { name: 'Default', props: {} },
  { name: 'Soft', props: { soft: true } },
  { name: 'Plain', props: { plain: true } },
]
</script>

<template>
  <DescriptionList inline>
    <DescriptionItem v-for="tone in tones" :key="tone.name" :label="tone.name">
      <Grid :cols="3">
        <GridItem v-for="appearance in appearances" :key="appearance.name">
          <StringInput
            v-bind="{ ...tone.props, ...appearance.props }"
            :aria-label="`${tone.name}, ${appearance.name}`"
            :placeholder="appearance.name"
          />
        </GridItem>
      </Grid>
    </DescriptionItem>
  </DescriptionList>
</template>
