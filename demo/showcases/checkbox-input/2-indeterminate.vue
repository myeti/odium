<script lang="ts">
export const meta = {
  title: 'Indeterminate',
  description: 'A "select all" box shows a dash while only some of its items are checked. Checking it checks them all.',
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { CheckboxInput, Field } from '@odium-ui/vue'

const reports = ref([
  { label: 'Daily', checked: true },
  { label: 'Weekly', checked: false },
  { label: 'Monthly', checked: true },
])
const all = computed({
  get: () => reports.value.every((r) => r.checked),
  set: (checked) => reports.value.forEach((r) => (r.checked = checked)),
})
const some = computed(() => reports.value.some((r) => r.checked) && !all.value)
</script>

<template>
  <Field>
    <CheckboxInput v-model="all" label="All reports" :indeterminate="some" />
  </Field>
  <!-- One control per Field: these ones stand alone. -->
  <div class="stack small">
    <CheckboxInput v-for="report in reports" :key="report.label" v-model="report.checked" :label="report.label" />
  </div>
</template>
