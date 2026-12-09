<script lang="ts">
export const meta = {
  title: 'Multiple',
  description:
    'Several values, shown as tags in the order picked. The list stays open while picking; picking a selected option unselects it, Backspace in the empty input removes the last one.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Combobox, Field } from '@odium-ui/vue'

const languages = ref<string[]>(['Vue', 'TypeScript'])

const stack = ['Vue', 'React', 'Svelte', 'Angular', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'Python', 'Kotlin']
</script>

<template>
  <Field label="Stack" :hint="languages.join(', ') || 'None'">
    <Combobox v-model="languages" name="stack" :options="stack" multiple placeholder="Add a technology…" />
  </Field>
</template>
