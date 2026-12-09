<script lang="ts">
export const meta = {
  title: 'Custom trigger and footer',
  description:
    'The trigger slot renders any button: spread its props on it and add aria-expanded from open. v-model:open lets the footer’s buttons close it. For a small form, like these filters.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { SlidersHorizontal } from '@lucide/vue'
import { Button, Checkboxes, Field, Popover, ToggleInput } from '@odium-ui/vue'

const open = ref(false)
const plans = ref(['Team'])
const period = ref('30d')
</script>

<template>
  <div class="stack row">
    <Popover v-model:open="open" title="Filters" subtitle="Applied to the table">
      <template #trigger="{ props }">
        <Button v-bind="props" :aria-expanded="open" soft :icon-left="SlidersHorizontal">Filters</Button>
      </template>
      <div class="stack">
        <Field label="Plans">
          <Checkboxes v-model="plans" :options="['Starter', 'Team', 'Enterprise']" />
        </Field>
        <Field label="Period">
          <ToggleInput
            v-model="period"
            :options="[
              { label: '7 days', value: '7d' },
              { label: '30 days', value: '30d' },
            ]"
          />
        </Field>
      </div>
      <template #footer>
        <div class="stack row end">
          <Button small soft @click="plans = []">Reset</Button>
          <Button small main plain @click="open = false">Apply</Button>
        </div>
      </template>
    </Popover>
  </div>
  <p class="text muted">Plans: {{ plans.join(', ') || 'none' }} · period: {{ period }}</p>
</template>
