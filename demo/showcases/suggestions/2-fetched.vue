<script lang="ts">
export const meta = {
  title: 'Fetched while typing',
  description:
    'on-input fetches the options for the current text, after a debounce (150 ms by default) and from min-chars characters. Options can carry a hint.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, StringInput, Suggestions } from '@odium-ui/vue'

const country = ref('')

const countries = [
  { name: 'France', code: 'FR' },
  { name: 'Germany', code: 'DE' },
  { name: 'Spain', code: 'ES' },
  { name: 'Italy', code: 'IT' },
  { name: 'Portugal', code: 'PT' },
  { name: 'Belgium', code: 'BE' },
  { name: 'Netherlands', code: 'NL' },
  { name: 'Switzerland', code: 'CH' },
]

// Stands for an API call.
async function searchCountries(query: string) {
  await new Promise((resolve) => setTimeout(resolve, 200))
  return countries
    .filter((c) => c.name.toLowerCase().startsWith(query.toLowerCase()))
    .map((c) => ({ label: c.name, value: c.name, hint: c.code }))
}
</script>

<template>
  <Field label="Country" hint="From the first letter">
    <StringInput v-model="country" name="country" />
    <Suggestions :on-input="searchCountries" :min-chars="1" :debounce="250" />
  </Field>
</template>
