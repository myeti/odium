<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'One yes / no choice, its label beside the box: the label prop, or the default slot for rich content like a link. For a setting applied at once, prefer a SwitchInput.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { CheckboxInput, Field } from '@odium-ui/vue'

const newsletter = ref(true)
const terms = ref(false)
</script>

<template>
  <Field>
    <CheckboxInput v-model="newsletter" name="newsletter" label="Send me the monthly newsletter" />
  </Field>
  <Field>
    <CheckboxInput v-model="terms" name="terms">I accept the <a href="#terms">terms of service</a></CheckboxInput>
  </Field>
</template>
