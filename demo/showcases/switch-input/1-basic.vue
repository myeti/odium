<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A setting turned on or off and applied at once, without a save button. In a form submitted later, use a CheckboxInput.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, SwitchInput } from '@odium-ui/vue'

const notifications = ref(true)
const digest = ref(false)
</script>

<template>
  <Field>
    <SwitchInput v-model="notifications" name="notifications" label="Email notifications" />
  </Field>
  <Field hint="Every Monday">
    <SwitchInput v-model="digest" name="digest" label="Weekly digest" />
  </Field>
</template>
