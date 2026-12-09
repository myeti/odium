<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'Shown, not changeable, not submitted. A single option can be disabled too (see Basic).',
}
</script>

<script setup lang="ts">
import { Field, SelectInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Plan" hint="Managed by your organization">
    <SelectInput model-value="Pro" :options="['Free', 'Pro', 'Enterprise']" disabled />
  </Field>
</template>
