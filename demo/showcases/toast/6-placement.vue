<script lang="ts">
export const meta = {
  title: 'Placement',
  description:
    'The Toaster’s placement prop: a corner or the center, top or bottom; end follows the reading direction. The newest toast is next to the edge. Here it changes the app’s Toaster.',
}
</script>

<script setup lang="ts">
import { Button, Field, ToggleInput, useToast } from '@odium-ui/vue'
import { settings } from '../../settings'

const toast = useToast()
const placements = ['top-end', 'bottom-end', 'top-center', 'bottom-center'].map((value) => ({ label: value, value }))
</script>

<template>
  <Field label="Placement">
    <ToggleInput v-model="settings.toastPlacement" :options="placements" />
  </Field>
  <div class="stack row">
    <Button soft @click="toast(`Shown at ${settings.toastPlacement}.`)">Show a toast</Button>
  </div>
</template>
