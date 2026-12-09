<script lang="ts">
export const meta = {
  title: 'Icons and step',
  description:
    'A leading icon, with the icon prop or the left slot. The native step attribute sets the increment, in seconds for a time: 900 for quarter hours.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, DateInput } from '@odium-ui/vue'
import { CalendarDays, Clock } from '@lucide/vue'

const start = ref('')
const opening = ref('09:30')
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Start date">
        <DateInput v-model="start" name="start" :icon="CalendarDays" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Opening time" hint="15-minute steps">
        <DateInput v-model="opening" name="opening" type="time" step="900">
          <template #left><Clock :size="16" /></template>
        </DateInput>
      </Field>
    </GridItem>
  </Grid>
</template>
