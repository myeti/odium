<script lang="ts">
export const meta = {
  title: 'Autosize',
  description:
    'Several lines of text: a textarea that grows with its content, from 3 rows by default. For comments, descriptions and messages.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, TextInput } from '@odium-ui/vue'
import { MessageSquare } from '@lucide/vue'

const comment = ref('')
</script>

<template>
  <Field label="Comment">
    <TextInput v-model="comment" name="comment" :icon="MessageSquare" placeholder="Write a comment…" />
  </Field>
</template>
