<script lang="ts">
export const meta = {
  title: 'Status on the side',
  description: 'The right slot shows the current state in words, for settings whose effect is not visible.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, SwitchInput } from '@odium-ui/vue'

const autoSave = ref(true)
</script>

<template>
  <Field>
    <SwitchInput v-model="autoSave" name="auto-save" label="Auto-save drafts">
      <template #right>{{ autoSave ? 'On' : 'Off' }}</template>
    </SwitchInput>
  </Field>
</template>
