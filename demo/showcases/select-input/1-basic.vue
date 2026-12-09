<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    "One choice among a short list, with the native select (and the phone's own picker). The placeholder shows while the value is null. For long lists or search, use a Combobox.",
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, SelectInput } from '@odium-ui/vue'
import { Globe } from '@lucide/vue'

const role = ref<string | null>(null)
const country = ref<string | null>('fr')

const countries = [
  { label: 'France', value: 'fr' },
  { label: 'Germany', value: 'de' },
  { label: 'Spain', value: 'es' },
  { label: 'Italy', value: 'it' },
  { label: 'Belgium (coming soon)', value: 'be', disabled: true },
]
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Role" hint="Plain string options">
        <SelectInput v-model="role" name="role" :options="['Viewer', 'Editor', 'Admin']" placeholder="Select…" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Country" hint="Labels, values, a disabled option">
        <SelectInput v-model="country" name="country" :options="countries" :icon="Globe" />
      </Field>
    </GridItem>
  </Grid>
</template>
