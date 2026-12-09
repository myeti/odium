<script lang="ts">
export const meta = {
  title: 'In an inline Field',
  description:
    'On a settings page: the Field label names the setting in the label column, the switch label says what it does.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, SwitchInput } from '@odium-ui/vue'

const darkMode = ref(false)
const compact = ref(true)
</script>

<template>
  <Field label="Appearance" inline>
    <SwitchInput v-model="darkMode" name="dark" label="Dark mode" />
  </Field>
  <Field label="Tables" inline>
    <SwitchInput v-model="compact" name="compact" label="Compact rows" />
  </Field>
</template>
