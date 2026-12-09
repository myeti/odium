<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'Several choices among a few options, all visible. Options are plain values (their own label) or objects with a label, a value, a hint and disabled. The value is the list of checked values.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Checkboxes, Field } from '@odium-ui/vue'

const channels = ref<string[]>(['email'])

const options = [
  { label: 'Email', value: 'email', hint: 'Daily digest' },
  { label: 'SMS', value: 'sms', hint: 'Critical alerts only' },
  { label: 'Push', value: 'push' },
  { label: 'Slack', value: 'slack', hint: 'Requires the Slack integration', disabled: true },
]
</script>

<template>
  <Field label="Notify me by" :hint="channels.join(', ') || 'None'">
    <Checkboxes v-model="channels" name="channels" :options="options" />
  </Field>
</template>
