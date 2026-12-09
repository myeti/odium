<script lang="ts">
export const meta = {
  title: 'Disabled',
  description: 'Neither editable nor revealable, and not submitted with the form.',
}
</script>

<script setup lang="ts">
import { Field, SecretInput } from '@odium-ui/vue'
</script>

<template>
  <Field label="Current password" hint="Managed by your organization">
    <SecretInput model-value="hunter2hunter2" disabled />
  </Field>
</template>
