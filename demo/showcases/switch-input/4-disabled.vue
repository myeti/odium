<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'A setting managed elsewhere: shown, not changeable.',
}
</script>

<script setup lang="ts">
import { Field, SwitchInput } from '@odium-ui/vue'
</script>

<template>
  <Field hint="Managed by your admin">
    <SwitchInput :model-value="true" label="Audit log" disabled />
  </Field>
</template>
