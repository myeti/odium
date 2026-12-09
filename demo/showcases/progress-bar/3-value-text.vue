<script lang="ts">
export const meta = {
  title: 'Max and value text',
  description:
    'max sets the total (100 by default). value-text replaces the percentage, both shown and announced: for counts like 3 of 8.',
}
</script>

<script setup lang="ts">
import { ProgressBar } from '@odium-ui/vue'
</script>

<template>
  <ProgressBar :value="3" :max="8" label="Files processed" show-value value-text="3 of 8" />
  <ProgressBar :value="1.2" :max="5" label="Bandwidth this month" show-value value-text="1.2 of 5 TB" />
</template>
