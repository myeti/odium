<script lang="ts">
export const meta = {
  title: 'Basic',
  description:
    'Free-form values typed one by one: Enter or a comma adds the text as a tag, Backspace in the empty input removes the last one. Tags are trimmed and unique.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, TagsInput } from '@odium-ui/vue'
import { Hash } from '@lucide/vue'

const keywords = ref(['dashboard', 'charts'])
</script>

<template>
  <Field label="Keywords" :hint="`${keywords.length} tags`">
    <TagsInput v-model="keywords" name="keywords" :icon="Hash" placeholder="Add a keyword…" />
  </Field>
  <!-- demo -->
  <p class="text muted small">For values picked from a fixed list, use a Combobox with <code>multiple</code>.</p>
  <!-- /demo -->
</template>
