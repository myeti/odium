<script lang="ts">
export const meta = {
  title: 'Inline',
  description:
    'The label in a column beside the control, from tablet width: for settings pages and long forms. On narrow screens the label goes back on top.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, SelectInput, StringInput, SwitchInput } from '@odium-ui/vue'

const name = ref('Ada Lovelace')
const language = ref<string | null>('en')
const mentions = ref(true)
</script>

<template>
  <Field label="Display name" inline>
    <StringInput v-model="name" name="display-name" />
  </Field>
  <Field label="Language" hint="Used in emails" inline>
    <SelectInput
      v-model="language"
      name="language"
      :options="[
        { label: 'English', value: 'en' },
        { label: 'French', value: 'fr' },
      ]"
    />
  </Field>
  <Field label="Notifications" inline>
    <SwitchInput v-model="mentions" name="mentions" label="Email me about mentions" />
  </Field>
  <!-- demo -->
  <p class="text muted small">The label column is <code>--od-field-label-width</code> wide (12rem).</p>
  <!-- /demo -->
</template>
