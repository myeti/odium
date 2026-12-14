<script lang="ts">
export const meta = {
  title: 'Static list',
  description:
    "Values suggested under a text control, in the same Field: the list is filtered by what's typed, and any other value can still be entered. limit caps the options shown (8 by default).",
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, StringInput, Suggestions } from '@odium-ui/vue'
import { MapPin } from '@lucide/vue'

const city = ref('')

const cities = ['Paris', 'Lyon', 'Marseille', 'Toulouse', 'Nice', 'Nantes', 'Bordeaux', 'Lille', 'Rennes', 'Reims']
</script>

<template>
  <Field label="City" hint="5 suggestions at most">
    <StringInput v-model="city" name="city" :icon="MapPin" />
    <Suggestions :items="cities" :limit="5" />
  </Field>
  <!-- demo -->
  <p class="text muted small">
    Unlike a Combobox, the value is free text: Suggestions only help typing it. ↓ / ↑ move in the list, Enter picks,
    Escape closes it.
  </p>
  <!-- /demo -->
</template>
