<script lang="ts">
export const meta = {
  title: 'Suggestions',
  description: 'Known values suggested while typing: picking one adds it as a tag. Other values can still be typed.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Suggestions, TagsInput } from '@odium-ui/vue'

const skills = ref(['Vue', 'TypeScript'])

const languages = ['Vue', 'React', 'Svelte', 'Angular', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'Python', 'Kotlin']
</script>

<template>
  <Field label="Skills" hint="Type or pick">
    <TagsInput v-model="skills" name="skills" placeholder="Add a skill…" />
    <Suggestions :items="languages" />
  </Field>
</template>
