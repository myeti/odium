<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'A choice made elsewhere, shown but not changeable.',
}
</script>

<script setup lang="ts">
import { CheckboxInput, Field } from '@odium-ui/vue'
</script>

<template>
  <Field hint="Enforced by your admin">
    <CheckboxInput :model-value="true" label="Two-factor authentication" disabled />
  </Field>
  <Field>
    <CheckboxInput :model-value="false" label="Single sign-on (Enterprise plan)" disabled />
  </Field>
</template>
