<script lang="ts">
export const meta = {
  title: 'Bounds and step',
  description:
    'min, max and step set the range and the increment of the arrow keys; the value stays within the bounds.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, SliderInput } from '@odium-ui/vue'

const opacity = ref(0.8)
const zoom = ref(100)
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Opacity" hint="0 to 1, step 0.05">
        <SliderInput v-model="opacity" name="opacity" :min="0" :max="1" :step="0.05" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Zoom" hint="50 to 200, step 25">
        <SliderInput v-model="zoom" name="zoom" :min="50" :max="200" :step="25" />
      </Field>
    </GridItem>
  </Grid>
</template>
