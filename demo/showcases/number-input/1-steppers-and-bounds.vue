<script lang="ts">
export const meta = {
  title: 'Steppers and bounds',
  description:
    'A number with − and + buttons, arrow keys too. min and max bound it, step sets the increment. The value is a number, or null when empty.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, NumberInput } from '@odium-ui/vue'
import { Users } from '@lucide/vue'

const seats = ref<number | null>(5)
const interval = ref<number | null>(15)
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Seats" :hint="`1 to 50 · value: ${seats}`">
        <NumberInput v-model="seats" name="seats" :icon="Users" :min="1" :max="50" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Refresh interval" hint="Step 5">
        <NumberInput v-model="interval" name="interval" :min="5" :max="60" :step="5">
          <template #right>min</template>
        </NumberInput>
      </Field>
    </GridItem>
  </Grid>
</template>
