<script lang="ts">
export const meta = {
  title: 'Separators',
  description:
    'separators lists the keys that add the tag (Enter and comma by default). Adding space suits values without spaces, like email addresses.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, TagsInput } from '@odium-ui/vue'

const recipients = ref<string[]>([])
</script>

<template>
  <Field label="Recipients" hint="Space, comma or Enter to add">
    <TagsInput v-model="recipients" name="recipients" :separators="['Enter', ' ', ',']" placeholder="ada@acme.dev" />
  </Field>
</template>
