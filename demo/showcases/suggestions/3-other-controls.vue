<script lang="ts">
export const meta = {
  title: 'Other controls',
  description:
    'Suggestions also work with a NumberInput, where picking sets the number, and a TagsInput, where picking adds a tag.',
}
</script>

<script setup lang="ts">
import { ref } from 'vue'
import { Field, Grid, GridItem, NumberInput, Suggestions, TagsInput } from '@odium-ui/vue'

const discount = ref<number | null>(null)
const skills = ref(['Vue'])

const languages = ['Vue', 'React', 'Svelte', 'Angular', 'TypeScript', 'JavaScript', 'Rust', 'Go', 'Python', 'Kotlin']
</script>

<template>
  <Grid :cols="2">
    <GridItem>
      <Field label="Discount">
        <NumberInput v-model="discount" name="discount" :min="0" :max="100" :step="5">
          <template #right>%</template>
        </NumberInput>
        <Suggestions :items="['5', '10', '15', '20', '25', '50']" />
      </Field>
    </GridItem>
    <GridItem>
      <Field label="Skills">
        <TagsInput v-model="skills" name="skills" placeholder="Add a skill…" />
        <Suggestions :items="languages" />
      </Field>
    </GridItem>
  </Grid>
</template>
