<script lang="ts">
export const meta = {
  title: 'Max, value text and content',
  description:
    'max sets the total and value-text replaces the percentage, shown and announced. The default slot replaces the text, with an icon for instance: it is presentational, so the value text is still what is read.',
}
</script>

<script setup lang="ts">
import { Check } from '@lucide/vue'
import { ProgressCircle } from '@odium-ui/vue'
</script>

<template>
  <div class="stack row large">
    <ProgressCircle :value="5" :max="8" size="large" value-text="5/8" aria-label="Tasks done" />
    <ProgressCircle :value="100" success size="large" aria-label="Setup">
      <Check aria-hidden="true" />
    </ProgressCircle>
  </div>
</template>
