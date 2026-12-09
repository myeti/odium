<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'A number picked on a track, 0 to 100 by default, its value shown on the side. For settings where an approximate value is fine: volume, opacity, zoom.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, SliderInput } from '@odium-ui/vue'
import { Volume2 } from '@lucide/vue'

const volume = ref(60)
</script>

<template>
  <Field label="Volume">
    <SliderInput v-model="volume" name="volume" :icon="Volume2" />
  </Field>
</template>
