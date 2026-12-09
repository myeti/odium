<script lang="ts">
export const meta = {
  title: 'Types',
  description:
    "The browser's own date and time pickers: date (default), time, datetime-local, month or week. The value is a string in the native format; the display follows the user's locale.",
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, DateInput } from '@odium-ui/vue'

const date = ref('2026-12-08')
const time = ref('14:30')
const meeting = ref('')
const month = ref('')
const week = ref('')
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Due date" :hint="`date · ${date || 'empty'}`">
        <DateInput v-model="date" name="due" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Reminder" :hint="`time · ${time || 'empty'}`">
        <DateInput v-model="time" name="reminder" type="time" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Meeting" :hint="`datetime-local · ${meeting || 'empty'}`">
        <DateInput v-model="meeting" name="meeting" type="datetime-local" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Billing month" :hint="`month · ${month || 'empty'}`">
        <DateInput v-model="month" name="billing" type="month" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Sprint" :hint="`week · ${week || 'empty'}`">
        <DateInput v-model="week" name="sprint" type="week" />
      </Field>
    </GridItem>
  </Grid>
</template>
