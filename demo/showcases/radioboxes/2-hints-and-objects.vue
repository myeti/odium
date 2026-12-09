<script lang="ts">
export const meta = {
  title: 'Hints and object values',
  description:
    'Options with a hint under their label, one disabled. Values can be objects: the form submits their index, the model gets the object back.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Radioboxes } from '@odium-ui/vue'

type Plan = { id: string; seats: number }

const plans: { label: string; value: Plan; hint: string; disabled?: boolean }[] = [
  { label: 'Starter', value: { id: 'starter', seats: 3 }, hint: 'Up to 3 seats — free' },
  { label: 'Team', value: { id: 'team', seats: 20 }, hint: 'Up to 20 seats — €12 / seat' },
  { label: 'Enterprise', value: { id: 'enterprise', seats: 0 }, hint: 'Contact sales', disabled: true },
]

const plan = ref<Plan | null>(plans[0].value)
</script>

<template>
  <Field label="Plan" :hint="`Value: ${JSON.stringify(plan)}`">
    <Radioboxes v-model="plan" name="plan" :options="plans" />
  </Field>
</template>
