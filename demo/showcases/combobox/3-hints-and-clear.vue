<script lang="ts">
export const meta = {
  title: 'Hints, disabled options and clear',
  description:
    'An option can have a hint on its right and be disabled (it is skipped by the keyboard). clearable adds a button that empties the value.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Combobox, Field, Grid, GridItem } from '@odium-ui/vue'

const timezone = ref<string | null>('Europe/Paris')
const plan = ref<string | null>(null)

const timezones = [
  { label: 'Paris', value: 'Europe/Paris', hint: 'UTC+1' },
  { label: 'London', value: 'Europe/London', hint: 'UTC' },
  { label: 'New York', value: 'America/New_York', hint: 'UTC−5' },
  { label: 'Tokyo', value: 'Asia/Tokyo', hint: 'UTC+9' },
]
const plans = [
  { label: 'Free', value: 'free' },
  { label: 'Pro', value: 'pro' },
  { label: 'Enterprise', value: 'enterprise', hint: 'Contact sales', disabled: true },
]
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Timezone" hint="Clearable">
        <Combobox v-model="timezone" name="timezone" :options="timezones" clearable placeholder="Choose a timezone" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Plan" hint="A disabled option">
        <Combobox v-model="plan" name="plan" :options="plans" placeholder="Choose a plan" empty-label="No such plan" />
      </Field>
    </GridItem>
  </Grid>
</template>
