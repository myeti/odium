<script lang="ts">
export const meta = {
  title: 'Search',
  description:
    'A select you can type in: the list keeps the options whose label contains the text, ignoring case and accents. For lists too long to scroll through.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Combobox, Field } from '@odium-ui/vue'
import { Globe } from '@lucide/vue'

const country = ref<string | null>('fr')

const countries = [
  { label: 'Belgium', value: 'be' },
  { label: 'Brazil', value: 'br' },
  { label: 'Canada', value: 'ca' },
  { label: "Côte d'Ivoire", value: 'ci' },
  { label: 'Curaçao', value: 'cw' },
  { label: 'France', value: 'fr' },
  { label: 'Germany', value: 'de' },
  { label: 'Italy', value: 'it' },
  { label: 'Japan', value: 'jp' },
  { label: 'Réunion', value: 're' },
  { label: 'São Tomé and Príncipe', value: 'st' },
  { label: 'Spain', value: 'es' },
  { label: 'Switzerland', value: 'ch' },
  { label: 'Türkiye', value: 'tr' },
  { label: 'United Kingdom', value: 'gb' },
  { label: 'United States', value: 'us' },
]
</script>

<template>
  <Field label="Country" :hint="`Try “cote” · value: ${country}`">
    <Combobox v-model="country" name="country" :options="countries" :icon="Globe" placeholder="Search a country" />
  </Field>
  <!-- demo -->
  <p class="text muted small">
    ↓ / ↑ open the list and move, Enter picks, Escape closes, then drops the typed text. Enter doesn't submit the form
    while the list is open.
  </p>
  <!-- /demo -->
</template>
